# 索取权桥接、Minsky 融资姿态与普通股所得

建立从企业价值经表内外索取权、金融子公司剥离、双口径 Minsky 融资姿态到净股数路径的完整桥接，界定重算边界与禁止重复扣减准则，并说明扣 CapEx 后处于投机或庞氏姿态的公司如何在每条路径显式配置融资节点与窗口分层。

Entry: zh-claims-bridge-minsky-posture | Node: NB-F04 | Language: zh | Editorial revision: 2026-11-28

## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
本篇为主线核心篇 NB-F04《索取权桥接、Minsky 融资姿态与普通股所得》，承接 NB-E04 合并与分部边界、NB-E05 债务与现金低谷、NB-E07 资本配置与每股结果及 NB-F03 企业价值分解，完成从企业级价值向普通股每股内在价值的精准桥接。全篇分四节：一、完整索取权清单（#nb-f04-claims-bridge）：将表内外项目划入（1）进净索取权桥（现金及有价债、债务面值、融资租赁与融资义务、税后退休金/OPEB、优先股与少数股东权益）、（2）金融子公司单独计价（如 CAT 将 Cat Financial 34,551 M 外部债与制造业 MP&E 775 M 外部净债务剥离）、（3）留在经营利润率与营运资本（如 AMZN 164,922 M 未起租租约与 AI 六家买方合计 1.34 万亿美元表外未起租租赁、AMZN 159,640 M 设备采购义务、CAT 8,706 M 合同负债与 1,794 M 质保）及（4）或有边界备忘（CAT 631 M、NVDA 1,085 亿美元、AVGO 约 430 亿美元、GOOGL 985 亿美元非重叠兜底，未触发不进基线净债务），配四抽屉桥接图。二、双口径 Minsky 融资姿态（#nb-f04-minsky-dual）：给出 OCF 与 OCF − CapEx 对 Interest + Principal_12M 的对冲/投机/庞氏三态定义及资本化利息备忘，以双视角切换图对比 6 家 AI 买方（MSFT 25.73x/7.87x、META 24.93x/5.37x、GOOGL 43.88x/4.83x、AMZN 14.40x/−4.01x 庞氏、ORCL 3.69x/−2.26x 庞氏、CRWV 0.89x/−1.75x）与卖方及 CAT 口径对照组（NVDA、AVGO、INTC 3.49x/0.75x、CAT 合并 1.58x/1.26x vs MP&E 28.64x/23.59x），并揭示 ORCL 160 亿客户存款与 CRWV 追索到期债务的口径坑。三、融资节点与窗口分层（#nb-f04-financing-window）：说明扣 CapEx 为投机或庞氏的公司在每条活着的路径必写 financing 节点（gap、channels、terms、window）且至少一条路径窗口收窄或关上（或写 window_residual），配 CRWV 三态融资窗口图并明确 ATM 锚现价与远期增发随路径定价的纪律。四、净股数路径与管理层一致性（#nb-f04-dilution-alignment）：明确回购、RSU 归属与增发的净股数“只计一次”纪律，并用 CAT 无价格上限 773 美元/股回购与 AMZN 223.3 M 未归属 RSU 校准管理层路径行为。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-red-sugar.github.io/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-f04-minsky-1992",
      "access": {
        "kind": "pdf_full_text",
        "uri": "https://www.levyinstitute.org/pubs/wp74.pdf"
      },
      "required_unit": {
        "locator": "The Financial Instability Hypothesis（pp. 6–8，Hedge / Speculative / Ponzi finance units 定义）。",
        "scope": "核对 Hyman P. Minsky 按现金流覆盖利息与到期本金的融资姿态三分法原定义。",
        "purpose": "为双口径 Minsky 姿态分类建立理论基准。"
      },
      "title": "Hyman P. Minsky（1992）：The Financial Instability Hypothesis（Working Paper No. 74）",
      "authors": [
        "Hyman P. Minsky"
      ],
      "version": "Working Paper No. 74（1992-05）"
    },
    {
      "source_id": "nb-m3-amzn-10q-26q3",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm"
      },
      "required_unit": {
        "locator": "Balance Sheets、Cash Flows、Debt / Leases / Commitments 附注与 Stockholders' Equity（RSU 未归属明细）。",
        "scope": "核对 AMZN 现金 114,226 M、债务面值 180,887 M、融资租赁 17,955 M、融资义务 11,565 M、未起租租约 164,922 M、设备采购义务 159,640 M、未归属 RSU 223.3 M 股及扣 CapEx 后 −4.01 倍覆盖姿态。",
        "purpose": "核对索取权进桥与留在经营利润率之间的划界，以及庞氏姿态实证。"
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
        "locator": "Supplemental Consolidating Data（MP&E vs Cat Financial）、Contract Liabilities 与 Guarantees 附注。",
        "scope": "核对 CAT 合并 12 个月到期债务 13,035 M 中 12,999 M 属 Cat Financial、MP&E 外部净债务 775 M、MP&E 姿态 28.64x / 23.59x，以及合同负债 8,706 M、质保 1,794 M 与担保 631 M 美元。",
        "purpose": "验证制造主体与金融子公司单独计价及 Minsky 口径分拆原则。"
      },
      "title": "Caterpillar Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Caterpillar Inc."
      ],
      "version": "2026-11-04 提交（截至 2026-09-30）；2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-m3-crwv-10q-26q2",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm"
      },
      "required_unit": {
        "locator": "Balance Sheets、Debt 附注（追索与非追索 12 个月到期拆分）、Deferred Revenue 与 Commitments（未起租租约）。",
        "scope": "核对 CRWV 现金 5,539 M、总债务 35,551 M、一年内到期债务 7,513 M（对比 XBRL 年报代理 6,180 M）、未起租租约 355 亿美元及双口径 0.89x / −1.75x 姿态。",
        "purpose": "验证投机／庞氏企业在路径内配置融资节点与三态窗口传动的边界。"
      },
      "title": "CoreWeave, Inc.：2026 年 Q2 Form 10-Q（截至 2026-06-30）",
      "authors": [
        "CoreWeave, Inc."
      ],
      "version": "2026-08-12 提交（截至 2026-06-30）；2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-m3-orcl-10q-q1fy27",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1341439/000119312526389274/orcl-20260831.htm"
      },
      "required_unit": {
        "locator": "Cash Flows Statements（客户存款与递延收入）与 Commitments（未起租数据中心租约）。",
        "scope": "核对 ORCL TTM 经营现金流 469.4 亿内含 160.0 亿美元客户存款流入、CapEx 756.6 亿、2,880 亿美元未起租租约及扣 CapEx −2.26 倍覆盖姿态。",
        "purpose": "核对客户存款垫高 OCF 时双口径姿态与备忘核对的必要性。"
      },
      "title": "Oracle Corporation：FY2027 Q1 Form 10-Q（截至 2026-08-31）",
      "authors": [
        "Oracle Corporation"
      ],
      "version": "2026-09-11 提交（截至 2026-08-31）；2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-f04-intc-10q-26q3",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/50863/000005086326000191/intc-20260926.htm"
      },
      "required_unit": {
        "locator": "Statements of Cash Flows、Debt 附注与 Property, Plant and Equipment（资本化利息披露）。",
        "scope": "核对 INTC OCF 174.7 亿、CapEx 137.0 亿、费用化利息 11.9 亿、资本化利息 10.4 亿与 12 个月到期债务 38.2 亿美元，及扣 CapEx 覆盖从 0.75 倍降至 0.62 倍。",
        "purpose": "验证硬件制造企业处于 OCF 对冲／扣 CapEx 投机的中间地带及资本化利息敏感性。"
      },
      "title": "Intel Corporation：2026 年第三季度 Form 10-Q（截至 2026-09-26）",
      "authors": [
        "Intel Corporation"
      ],
      "version": "2026-10-30 提交（截至 2026-09-26）"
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

两家经营侧企业价值（EV）完全相同的公司，落到普通股每股内在价值时，却可能差出几成。原因出在企业价值与普通股股东之间隔着一整张资产负债表与融资契约：债务本金、融资租赁、金融子公司负债、未起租的长期合约，以及在亏损或扩产期低价增发的股本，都会改写普通股最终分到的份额。

前文在[《分部、共同成本与合并》](/zh/notebook/segments-shared-costs-consolidation/)拆开了母子公司边界，在[《债务、融资与现金低谷》](/zh/notebook/debt-financing-cash-troughs/)读过到期墙，并在[《价值构成、分阶段折现率与倍数反推》](/zh/notebook/#topic-F)推出各路径经营企业价值；本篇把桥接链条走到底——清点表内外索取权、测出双口径 `Minsky` 融资脆弱度，并沿净股数路径算出普通股每股所得。

## 从企业价值到普通股：完整索取权清单 {#nb-f04-claims-bridge}

从 EV 桥接到普通股股权价值，最忌讳两件事：一是漏掉表面藏在附注里的硬索取权，二是把已经在未来利润表或现金流里扣过一次的支出，又在资产负债表桥里再扣一遍。按经济归属把全部表内外项目划入四个抽屉，就能同时堵住漏算与重算：

1. **进净索取权桥**：加回非受限现金及可随时变现的有价债务证券；扣除有息债务（按到期偿还面值或保守账面值）、融资租赁负债、融资义务、税后退休金与 OPEB 净缺口，以及优先股和少数股东权益。
2. **金融子公司单独计价**：拥有大型金融子公司的工业企业，如果把金融子公司外部债务直接塞进母公司净债务，等于把别人对应融资应收款的杠杆算进制造业估值。**Caterpillar Inc.**（CAT）2026 年三季报就是一个标准样本：[^cat-10q-26q3]<sup>，</sup>[^cat-10k-25] 金融产品部门（Cat Financial）外部债达 34,551 M 美元，但其对应着等量级融资应收款与投资现金回收，因此单独按账面权益（5,431 M 美元）与行业盈利能力计价，制造端（MP&E）桥接只扣自身 775 M 美元外部净债务与 2,083 M 美元税后退休后福利。
3. **留在经营利润率与营运资本**：经营租赁（如 CAT 728 M 美元）、未起租数据中心租约（如 **Amazon.com, Inc.**（AMZN）164,922 M 美元，AI 链条六家核心买方合计达 1.34 万亿美元）、未付款设备采购义务（AMZN 159,640 M 美元）、客户预付款（CAT 8,706 M 美元）与质保准备（CAT 1,794 M 美元）。[^amzn-10q-26q3]<sup>，</sup>[^cat-10q-26q3] 这些义务将在未来年份变成营业费用、资本开支或营运资本回吐，已经进入各路径现金流模型，绝不在 EV 桥里重复扣减。
4. **或有边界备忘**：担保上限与未决退税／诉讼单独记为敏感边界或情景压力项，仅在承租方或交易对手方触发违约赔付的路径里按实付现金折现进桥，不在基线净债务里直接扣减。例如 CAT 担保上限 631 M 美元；在 AI 算力链条中，**NVIDIA Corporation**（NVDA）承担 1,085 亿美元表外租赁担保，**Broadcom Inc.**（AVGO）提供约 430 亿美元 SPV 机柜残值担保，而 **Alphabet Inc.**（GOOGL）经剔重后的非重叠表外兜底合计 985 亿美元——这类或有责任若未触发便维持零现金流出，一旦触发则转化为对应下行路径的硬索取权。[^nvda-guarantees]<sup>，</sup>[^avgo-8k]<sup>，</sup>[^googl-10q-26q3]

<figure class="flow-figure" id="nb-f04-bridge-fig">
<div class="ff-head"><p class="ff-title">从企业价值（EV）到每股普通股的四抽屉桥接规则</p><span class="ff-sub">先按经济归属分流，再沿路径净股数得出普通股每股价值</span></div>
<div class="rel-svg-wrap business-exchange" aria-label="EV 到普通股每股价值四抽屉桥接图：左侧经营 EV 加上现金与非经营投资，减去进净索取权桥的债务、融资租赁与税后退休金，独立加回金融子公司权益，严禁把留在经营利润率与 CapEx 里的未起租租约和采购义务重复进桥，最后除以含回购、RSU 与融资增发的净股数得出每股价值。">
<svg viewBox="0 0 720 215" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="f04-br-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker>
    <marker id="f04-br-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#a8743f"/></marker>
    <marker id="f04-br-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#b5483a"/></marker>
  </defs>
  <rect x="12" y="52" width="128" height="110" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.5"/>
  <text x="76" y="84" text-anchor="middle" font-size="13.5" font-weight="700" fill="#23695a">经营 EV</text>
  <text x="76" y="108" text-anchor="middle" font-size="11" fill="#3c4c44">路径经营现金流</text>
  <text x="76" y="128" text-anchor="middle" font-size="11" fill="#3c4c44">分阶段折现总和</text>
  <text x="76" y="148" text-anchor="middle" font-size="10.5" fill="#5e6d65">+ 非经营投资</text>
  <line x1="140" y1="107" x2="164" y2="107" stroke="#23695a" stroke-width="2" marker-end="url(#f04-br-g)"/>
  <rect x="170" y="16" width="210" height="78" rx="8" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="275" y="38" text-anchor="middle" font-size="12.5" font-weight="700" fill="#8f6033">① 进净索取权桥（±）</text>
  <text x="275" y="58" text-anchor="middle" font-size="10.5" fill="#3c4c44">+ 现金与短债 · − 债务面值</text>
  <text x="275" y="76" text-anchor="middle" font-size="10.5" fill="#3c4c44">− 融资租赁／义务／税后退休金</text>
  <rect x="170" y="104" width="210" height="50" rx="8" fill="#fbfbf6" stroke="#b9d0c2" stroke-width="1.3"/>
  <text x="275" y="125" text-anchor="middle" font-size="12" font-weight="700" fill="#23695a">② 金融子公司单独计价</text>
  <text x="275" y="143" text-anchor="middle" font-size="10.5" fill="#5e6d65">Cat Financial 独立计价，不混债</text>
  <rect x="170" y="164" width="210" height="40" rx="8" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.2"/>
  <text x="275" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#b5483a">③ 不重复进桥（已在路径流里）</text>
  <text x="275" y="197" text-anchor="middle" font-size="10" fill="#5e6d65">未起租租约 · 采购 · 预付／质保</text>
  <line x1="380" y1="55" x2="412" y2="95" stroke="#a8743f" stroke-width="2" marker-end="url(#f04-br-a)"/>
  <line x1="380" y1="129" x2="412" y2="109" stroke="#23695a" stroke-width="2" marker-end="url(#f04-br-g)"/>
  <path d="M380 184 L404 184" fill="none" stroke="#b5483a" stroke-width="1.5" stroke-dasharray="3 3"/>
  <rect x="418" y="52" width="132" height="110" rx="9" fill="#ffffff" stroke="#23695a" stroke-width="1.5"/>
  <text x="484" y="84" text-anchor="middle" font-size="13" font-weight="700" fill="#22392f">普通股总权益</text>
  <text x="484" y="108" text-anchor="middle" font-size="11" fill="#3c4c44">÷ 净股数路径</text>
  <text x="484" y="128" text-anchor="middle" font-size="10.5" fill="#5e6d65">期初 − 回购 + RSU</text>
  <text x="484" y="146" text-anchor="middle" font-size="10.5" font-weight="600" fill="#8f6033">+ 路径融资增发</text>
  <line x1="550" y1="107" x2="580" y2="107" stroke="#23695a" stroke-width="2" marker-end="url(#f04-br-g)"/>
  <rect x="586" y="62" width="122" height="90" rx="9" fill="#23695a"/>
  <text x="647" y="96" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff">普通股每股</text>
  <text x="647" y="118" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff">内在价值</text>
  <text x="647" y="140" text-anchor="middle" font-size="10.5" fill="#d7e8df">只计一次 · 零漏算</text>
</svg>
</div>
<figcaption>或有担保（如 CAT 631 M 美元）与未决诉讼单列为边界备忘，仅当触发概率进入特定演化路径时按实收／实付折现。</figcaption>
</figure>

<span data-text-versions id="nb-f04-text-claims">以 AMZN 截至 2026 年 9 月 30 日的资本表为例，精确拆解才能避免把表外承诺当成即时债务再扣一次<span data-text-detail>（AMZN 净索取权桥计入 180,887 M 美元长期债务面值、17,955 M 融资租赁与 11,565 M 融资义务，减去 114,226 M 现金及有价证券；164,922 M 未起租租约起租后约每年 120 亿美元进运营成本，159,640 M 采购义务留在路径 CapEx，298,800 M 三级投资与 223.3 M 未归属 RSU 单独核算）</span>。[^amzn-10q-26q3]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 双口径 Minsky 姿态：OCF vs. 扣除 CapEx {#nb-f04-minsky-dual}

清算口径只是一张静态快照；大额扩产周期里，外部融资窗口决定公司能否把资产建出来。沿用经济学家 Hyman P. Minsky 的三分法，[^minsky-1992] 设近四季利息支出为 \(\text{Interest}\)、12 个月内到期短债与长债流动部分为 \(\text{Principal}_{12\text{M}}\)，两者之和构成硬性到期本息 \(\text{Due} = \text{Interest} + \text{Principal}_{12\text{M}}\)：

- **对冲姿态**（Hedge）：现金流足以覆盖全部利息与 12 个月到期本金，即 \(\text{Cash Flow} \ge \text{Interest} + \text{Principal}_{12\text{M}}\)。
- **投机姿态**（Speculative）：现金流够付利息，但不够还到期本金，必须借新还旧，即 \(\text{Interest} \le \text{Cash Flow} < \text{Interest} + \text{Principal}_{12\text{M}}\)。
- **庞氏姿态**（Ponzi）：现金流连当期利息都付不起，必须靠新增外部债务或增发填补利息与扩张缺口，即 \(\text{Cash Flow} < \text{Interest}\)。

<figure class="flow-figure" id="nb-f04-minsky-matrix" data-ff-views>
<div class="ff-head"><p class="ff-title">AI 基建周期里的双口径 Minsky 融资姿态分化（截至 2026-11 实证）</p><div class="ff-switch" role="group" aria-label="切换视角" hidden><button type="button" data-ff-view-choice="buyers" aria-pressed="true">买方（六家 AI 花费者）</button><button type="button" data-ff-view-choice="sellers" aria-pressed="false">卖方与金融子公司对照</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="buyers" aria-label="六家 AI 买方双口径 Minsky 对照：MSFT（OCF 25.73x / 扣 CapEx 7.87x 对冲）、META（24.93x / 5.37x 对冲）、GOOGL（43.88x / 4.83x 对冲）；而 AMZN（14.40x 对冲 / −4.01x 庞氏）、ORCL（3.69x 对冲 / −2.26x 庞氏）、CRWV（0.89x 投机 / −1.75x 庞氏）已依赖外部债市或股市。">
<svg viewBox="0 0 720 225" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <text x="20" y="26" font-size="12" font-weight="700" fill="#22392f">公司（最新季报截至日）</text>
  <text x="270" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="#23695a">OCF 口径覆盖</text>
  <text x="460" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="#8f6033">扣 CapEx 后覆盖</text>
  <text x="635" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="#5e6d65">外部融资约束</text>
  <line x1="16" y1="36" x2="704" y2="36" stroke="#dfe5dc" stroke-width="1.2"/>
  <text x="20" y="58" font-size="12.5" font-weight="700" fill="#22392f">MSFT（2026-09-30）</text>
  <rect x="210" y="44" width="120" height="20" rx="4" fill="#e5efe9"/><text x="270" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="#23695a">对冲 25.73×</text>
  <rect x="400" y="44" width="120" height="20" rx="4" fill="#e5efe9"/><text x="460" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="#23695a">对冲 7.87×</text>
  <text x="635" y="58" text-anchor="middle" font-size="11" fill="#23695a">内生全自筹</text>
  <text x="20" y="88" font-size="12.5" font-weight="700" fill="#22392f">META（2026-09-30）</text>
  <rect x="210" y="74" width="120" height="20" rx="4" fill="#e5efe9"/><text x="270" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="#23695a">对冲 24.93×</text>
  <rect x="400" y="74" width="120" height="20" rx="4" fill="#e5efe9"/><text x="460" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="#23695a">对冲 5.37×</text>
  <text x="635" y="88" text-anchor="middle" font-size="11" fill="#23695a">可不强制融资节点</text>
  <text x="20" y="118" font-size="12.5" font-weight="700" fill="#22392f">GOOGL（2026-09-30）</text>
  <rect x="210" y="104" width="120" height="20" rx="4" fill="#e5efe9"/><text x="270" y="118" text-anchor="middle" font-size="11.5" font-weight="700" fill="#23695a">对冲 43.88×</text>
  <rect x="400" y="104" width="120" height="20" rx="4" fill="#e5efe9"/><text x="460" y="118" text-anchor="middle" font-size="11.5" font-weight="700" fill="#23695a">对冲 4.83×</text>
  <text x="635" y="118" text-anchor="middle" font-size="11" fill="#5e6d65">含 11.8 亿资息 3.75×</text>
  <line x1="16" y1="131" x2="704" y2="131" stroke="#e2e7df" stroke-dasharray="4 3"/>
  <text x="20" y="152" font-size="12.5" font-weight="700" fill="#22392f">AMZN（2026-09-30）</text>
  <rect x="210" y="138" width="120" height="20" rx="4" fill="#e5efe9"/><text x="270" y="152" text-anchor="middle" font-size="11.5" font-weight="700" fill="#23695a">对冲 14.40×</text>
  <rect x="400" y="138" width="120" height="20" rx="4" fill="#faeae7"/><text x="460" y="152" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b5483a">庞氏 −4.01×</text>
  <text x="635" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#b5483a">强制路径融资节点</text>
  <text x="20" y="182" font-size="12.5" font-weight="700" fill="#22392f">ORCL（2026-08-31）</text>
  <rect x="210" y="168" width="120" height="20" rx="4" fill="#e5efe9"/><text x="270" y="182" text-anchor="middle" font-size="11.5" font-weight="700" fill="#23695a">对冲 3.69×</text>
  <rect x="400" y="168" width="120" height="20" rx="4" fill="#faeae7"/><text x="460" y="182" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b5483a">庞氏 −2.26×</text>
  <text x="635" y="182" text-anchor="middle" font-size="11" fill="#b5483a">OCF 含 160 亿存款</text>
  <text x="20" y="212" font-size="12.5" font-weight="700" fill="#22392f">CRWV（2026-06-30）</text>
  <rect x="210" y="198" width="120" height="20" rx="4" fill="#fcf8f3"/><text x="270" y="212" text-anchor="middle" font-size="11.5" font-weight="700" fill="#8f6033">投机 0.89×</text>
  <rect x="400" y="198" width="120" height="20" rx="4" fill="#faeae7"/><text x="460" y="212" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b5483a">庞氏 −1.75×</text>
  <text x="635" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#b5483a">股债双向窗口锁定</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="sellers" hidden aria-label="卖方与金融子公司对照：NVDA（91.84x / 86.81x 对冲）、AVGO（7.57x / 7.34x 对冲）；INTC（OCF 3.49x 对冲 / 扣 CapEx 0.75x 投机，含资本化利息 0.62x）；CAT 合并口径因 Cat Financial 仅 1.58x / 1.26x，剥离金融子公司后制造端 MP&amp;E 实为 28.64x / 23.59x 强对冲。">
<svg viewBox="0 0 720 195" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <text x="20" y="26" font-size="12" font-weight="700" fill="#22392f">公司 ／ 口径</text>
  <text x="270" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="#23695a">OCF 口径覆盖</text>
  <text x="460" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="#8f6033">扣 CapEx 后覆盖</text>
  <text x="635" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="#5e6d65">口径核查重点</text>
  <line x1="16" y1="36" x2="704" y2="36" stroke="#dfe5dc" stroke-width="1.2"/>
  <text x="20" y="60" font-size="12.5" font-weight="700" fill="#22392f">NVDA（2026-07-26）</text>
  <rect x="210" y="46" width="120" height="20" rx="4" fill="#e5efe9"/><text x="270" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="#23695a">对冲 91.84×</text>
  <rect x="400" y="46" width="120" height="20" rx="4" fill="#e5efe9"/><text x="460" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="#23695a">对冲 86.81×</text>
  <text x="635" y="60" text-anchor="middle" font-size="11" fill="#23695a">轻资产高对冲</text>
  <text x="20" y="92" font-size="12.5" font-weight="700" fill="#22392f">AVGO（2026-08-02）</text>
  <rect x="210" y="78" width="120" height="20" rx="4" fill="#e5efe9"/><text x="270" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#23695a">对冲 7.57×</text>
  <rect x="400" y="78" width="120" height="20" rx="4" fill="#e5efe9"/><text x="460" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#23695a">对冲 7.34×</text>
  <text x="635" y="92" text-anchor="middle" font-size="11" fill="#5e6d65">另背表外残值兜底</text>
  <text x="20" y="124" font-size="12.5" font-weight="700" fill="#22392f">INTC（2026-09-26）</text>
  <rect x="210" y="110" width="120" height="20" rx="4" fill="#e5efe9"/><text x="270" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="#23695a">对冲 3.49×</text>
  <rect x="400" y="110" width="120" height="20" rx="4" fill="#fcf8f3"/><text x="460" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="#8f6033">投机 0.75×</text>
  <text x="635" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#8f6033">含资息 0.62× · 强制节点</text>
  <text x="20" y="156" font-size="12.5" font-weight="700" fill="#5e6d65">CAT 合并（未拆金融）</text>
  <rect x="210" y="142" width="120" height="20" rx="4" fill="#eef0eb"/><text x="270" y="156" text-anchor="middle" font-size="11.5" font-weight="600" fill="#5e6d65">对冲 1.58×</text>
  <rect x="400" y="142" width="120" height="20" rx="4" fill="#eef0eb"/><text x="460" y="156" text-anchor="middle" font-size="11.5" font-weight="600" fill="#5e6d65">对冲 1.26×</text>
  <text x="635" y="156" text-anchor="middle" font-size="11" fill="#8f6033">99.7% 属 Cat Financial</text>
  <text x="20" y="184" font-size="12.5" font-weight="700" fill="#23695a">CAT MP&amp;E（制造口径）</text>
  <rect x="210" y="170" width="120" height="20" rx="4" fill="#e5efe9"/><text x="270" y="184" text-anchor="middle" font-size="11.5" font-weight="700" fill="#23695a">对冲 28.64×</text>
  <rect x="400" y="170" width="120" height="20" rx="4" fill="#e5efe9"/><text x="460" y="184" text-anchor="middle" font-size="11.5" font-weight="700" fill="#23695a">对冲 23.59×</text>
  <text x="635" y="184" text-anchor="middle" font-size="11" font-weight="700" fill="#23695a">制造业实际极稳健</text>
</svg>
</div>
<figcaption>点击切换买方与卖方对照。双口径把“靠客户存款或外部融资撑住资本开支”的公司从表面稳健里分离出来，并避免金融子公司短债误伤制造业评估。</figcaption>
</figure>

仅看 `OCF` 常生虚假安全感，因为扩产期企业无法把 `CapEx` 一夜砍零，故须并行测算 `OCF`（`ocf_basis`）与 `OCF − CapEx`（`fcf_basis`），并纳入资本化利息敏感度：计入 10.4 亿美元资本化利息令 **Intel Corporation**（INTC）扣 `CapEx` 覆盖降至 `0.62×`，MSFT、META 及芯片卖方 NVDA、AVGO 稳居对冲区，ORCL 与 **CoreWeave, Inc.**（CRWV）则跌入庞氏区。

<span data-text-versions id="nb-f04-text-minsky-edge">实务读表还要防住三类口径假象：ORCL 近四季 469.4 亿美元 OCF 内含 160.0 亿美元客户存款流入，CRWV 二季报区分追索与非追索后一年内到期债务为 7,513 M 美元（高于年报代理读数 6,180 M）[^orcl-10q-q1fy27]<sup>，</sup>[^crwv-10q-26q2]，而金融子公司与结转周期规则同样会改写覆盖率读数<span data-text-detail>（季报未更新年度到期表时设 400 天结转窗口顺延读取；CAT 合并口径 13,035 M 美元一年到期债务中 12,999 M 属 Cat Financial 滚动短债，对应 11,051 M 一年到期融资应收款与 15,774 M 投资回款，因此制造业姿态改按 MP&amp;E 的 525 M 利息与 36 M 到期本金核算）</span>。[^cat-10q-26q3]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 投机与庞氏路径的融资节点与窗口分层 {#nb-f04-financing-window}

一旦一家公司在扣 `CapEx` 口径落入`投机`或`庞氏`姿态（例如 AMZN、ORCL、CRWV 与 INTC），资本开支就不再是自由裁量的外生参数，股价与信用利差立刻变成它能否继续扩产的物理约束。按照分层义务规则：**每条活着的路径都必须显式写明 `financing` 融资节点**，包括这条路径的资金缺口（`gap`）、筹资渠道与对应市场（`channels`）、进入估值数字的资金条件（`terms`），以及该渠道的**窗口状态**（`开`、`收窄`或`关上`）。

为了防止研究团队只写满口乐观的扩张剧本，分层纪律附加了一道强制约束：凡扣 `CapEx` 为投机或庞氏的公司，整个路径森林里**至少必须有一条活着的路径把窗口设为“收窄”或“关上”**；实在找不到材料单独支起一条路径的，也必须在余量说明（`window_residual`）里交代那个世界被归入余量的哪一侧。[^crwv-10q-26q2]

<figure class="flow-figure" id="nb-f04-crwv-window">
<div class="ff-head"><p class="ff-title">CRWV 三态融资窗口传导链：渠道、价格条款（terms）与非价格权重隔离</p><span class="ff-sub">价格与利差只进 terms 算融资成本和增发股数，窗口开合权重只看合约与资产层到期</span></div>
<div class="rel-svg-wrap business-exchange" aria-label="CRWV 融资窗口三态传导图：开（P1/P4）走 DDTL 与高收益债再融资；收窄（P2/P5）无担保高收益债约 15% YTM 与 5 年 CDS 1194.5bp，迫使部分依赖股权增发；关上（P3）无担保市场闭门，仅靠已承诺 DDTL（SOFR+5.5%）撑至在建 2.3 GW 停产或 15 美元低价救援增发。">
<svg viewBox="0 0 720 205" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <rect x="12" y="20" width="220" height="165" rx="9" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="122" y="46" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">窗口状态一：开（P1 / P4）</text>
  <text x="22" y="72" font-size="10.5" fill="#3c4c44">· 渠道：资产层 DDTL ＋ 无担保债</text>
  <text x="22" y="94" font-size="10.5" fill="#3c4c44">· terms：SPV SOFR + 2.25%–5.5%</text>
  <text x="22" y="116" font-size="10.5" fill="#3c4c44">· 产能：按合同履约推进 4.2 GW</text>
  <text x="22" y="144" font-size="10.5" font-weight="600" fill="#23695a">权重依据：积压合同、已承诺额度、</text>
  <text x="22" y="162" font-size="10.5" font-weight="600" fill="#23695a">2029 年前无母公司大额到期</text>
  <rect x="248" y="20" width="220" height="165" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="358" y="46" text-anchor="middle" font-size="12.5" font-weight="700" fill="#8f6033">窗口状态二：收窄（P2 / P5）</text>
  <text x="258" y="72" font-size="10.5" fill="#3c4c44">· 渠道：发债昂贵，切换 ATM 增发</text>
  <text x="258" y="94" font-size="10.5" fill="#3c4c44">· terms：2032 债 15% YTM · $50</text>
  <text x="258" y="116" font-size="10.5" fill="#3c4c44">· 产能：建设递延但未停摆</text>
  <text x="258" y="144" font-size="10.5" font-weight="600" fill="#8f6033">权重依据：5Y CDS 1,194.5bp、</text>
  <text x="258" y="162" font-size="10.5" font-weight="600" fill="#8f6033">交付延误与 CapEx 超支史</text>
  <rect x="484" y="20" width="220" height="165" rx="9" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="594" y="46" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b5483a">窗口状态三：关上（P3 强制）</text>
  <text x="494" y="72" font-size="10.5" fill="#3c4c44">· 渠道：无担保关门，只剩救援</text>
  <text x="494" y="94" font-size="10.5" fill="#3c4c44">· terms：SOFR+5.5% · $15 增发</text>
  <text x="494" y="116" font-size="10.5" fill="#3c4c44">· 产能：停在 2.3 GW，空房付租</text>
  <text x="494" y="144" font-size="10.5" font-weight="600" fill="#b5483a">权重依据：非投资级客户、现金</text>
  <text x="494" y="162" font-size="10.5" font-weight="600" fill="#b5483a">陷阱契约与 355 亿未起租租约</text>
</svg>
</div>
<figcaption>每条路径内部按各自世界的融资条件（terms）重算利息、股权增发量与资本开支上限，同时严守窗口权重只来自契约与非价格事实。</figcaption>
</figure>

<span data-text-versions id="nb-f04-text-atm">融资节点里增发价格的设定，同样要防住偷懒照抄现价的偏差<span data-text-detail>（近期已在执行的 ATM 市价增发，发行价可以锚定当前市价；但如果是推演未来 1–3 年面临信用或盈利冲击时的救援增发，发行价必须跟着那条路径自身的经营基本面与估值结果走——例如 CRWV 停产收缩路径里按 15 美元发行救援股本募资 3,000 M 美元，而不是仍按 53 美元以上市价虚构低稀释筹资）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 净股数路径与管理层一致性校验 {#nb-f04-dilution-alignment}

完成索取权桥接和融资节点后，普通股每股价值的最后一步落在分母——**净股数路径**（期初流通股减去期内回购股数，加上 RSU 与期权归属及路径融资增发股数）。其中只有一条铁律：**同一项稀释或成本在整座模型里只准计一次**——既然营业利润率里已经保留真实股权激励费用，就不能在分母重复计算已抵扣部分，也不能把未支付的回购款既留账面现金又扣减股数。

<figure class="flow-figure" id="nb-f04-dilution-fig">
<div class="ff-head"><p class="ff-title">净股数路径与管理层一致性校验：只计一次铁律与两类极端样本</p><span class="ff-sub">期末净股数 ＝ 期初 − 回购 + RSU/期权归属 + 路径融资增发；SBC 不在利润表与分母重复扣减</span></div>
<div class="rel-svg-wrap business-exchange" aria-label="净股数路径与管理层一致性对照：左侧 CAT（2026 DEF 14A / Q3 10-Q）考核挂钩营业利润、OPACC、3Y ROIC 与相对 TSR，无回购价格上限，前三季以约 773 美元/股执行回购并剩 7,192 M 美元授权；右侧 AMZN（2026 DEF 14A / Q3 10-Q）自 2023 年起零普通股回购，期末未归属 RSU 达 223.3 M 股（2027 年计划归属 99.4 M 股），固定美元授予包在低股价期会反向放大股数稀释。">
<svg viewBox="0 0 720 175" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <rect x="16" y="18" width="330" height="138" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="181" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">CAT：有 ROIC 考核，但无回购价限</text>
  <text x="34" y="72" font-size="11.5" fill="#3c4c44">• 薪酬锚定：OPACC ＋ 3 年 ROIC ＋ 相对 TSR</text>
  <text x="34" y="94" font-size="11.5" fill="#3c4c44">• 回购纪律：无回购价位上限约束</text>
  <text x="34" y="116" font-size="11.5" fill="#8f6033">• 2026 前三季均价 ~$773/股 · 余授权 7,192 M</text>
  <text x="34" y="140" font-size="10.5" fill="#5e6d65">→ 高位执行消耗现金，需单独校验估值赔率</text>
  <rect x="374" y="18" width="330" height="138" rx="9" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="539" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#b5483a">AMZN：零回购叠加固定美元包 RSU</text>
  <text x="392" y="72" font-size="11.5" fill="#3c4c44">• 回购状态：自 2023 年起普通股回购为零</text>
  <text x="392" y="94" font-size="11.5" fill="#3c4c44">• 未归属 RSU：223.3 M 股（2027 年归属 99.4 M）</text>
  <text x="392" y="116" font-size="11.5" fill="#b5483a">• 风险：股价低迷时固定美元包反向扩大授予股数</text>
  <text x="392" y="140" font-size="10.5" fill="#5e6d65">→ 利润表已扣费用，分母只计未抵扣净新增股数</text>
</svg>
</div>
<figcaption>来源：CAT 与 AMZN 2026 年 DEF 14A 股东大会委托书及 Q3 2026 Form 10-Q；任何路径里的融资增发与 RSU 归属均只计一次。</figcaption>
</figure>

回购价格与管理层激励结构，直接决定净股数路径最终增厚还是摊薄留存股东价值，这正是[《资本配置、激励与每股结果》](/zh/notebook/capital-allocation-incentives-per-share/)与管理层一致性（`alignment`）核查的落脚点。[^cat-def14a-26]<sup>，</sup>[^cat-10q-26q3] 当高管考核只锚定营业利润、ROIC 与相对 TSR 而不设回购价位上限时，高位回购仍会消耗现金；而零回购叠加固定美元包股权激励，在股价低迷期则会反向放大未来授予股数。[^amzn-10q-26q3]<sup>，</sup>[^amzn-def14a-26]

把索取权桥接、双口径 `Minsky` 姿态与净股数路径全部锁定后，我们才拿到真正站得住脚的“我方每股价值”。接下来把当前市价放回这套价值区间，一旦两者拉出明显缺口，就要进入[《对手盘分析、四分法防火墙与前向更新》](/zh/notebook/counterparty-analysis-firewall/)，请出站在对面交易的对手盘来检验我们的盲区。

[^minsky-1992]: Hyman P. Minsky，[The Financial Instability Hypothesis（Working Paper No. 74）](https://www.levyinstitute.org/pubs/wp74.pdf)，Jerome Levy Economics Institute，1992 年 5 月。
[^amzn-10q-26q3]: Amazon.com, Inc.，[2026 年第三季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm)，2026-10-30 提交（截至 2026-09-30），债务面值、融资租赁、未起租租约、设备采购义务、对外投资及未归属 RSU 明细。
[^cat-10q-26q3]: Caterpillar Inc.，[2026 年第三季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm)，2026-11-04 提交（截至 2026-09-30），MP&E 与 Cat Financial 补充合并表、合同负债、质保准备、担保上限及回购授权。
[^cat-10k-25]: Caterpillar Inc.，[FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/18230/000001823026000008/cat-20251231.htm)，2026-02-13 提交（截至 2025-12-31），退休金与 OPEB 资金状况净额及经营租赁负债附注。
[^orcl-10q-q1fy27]: Oracle Corporation，[FY2027 第一季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1341439/000119312526389274/orcl-20260831.htm)，2026-09-11 提交（截至 2026-08-31），客户存款现金流、CapEx 与未起租数据中心租约。
[^crwv-10q-26q2]: CoreWeave, Inc.，[2026 年第二季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm)，2026-08-12 提交（截至 2026-06-30），追索与非追索短期到期债务拆分、总债务与未起租租约。
[^amzn-def14a-26]: Amazon.com, Inc.，[2026 Form DEF 14A（股东大会委托书）](https://www.sec.gov/Archives/edgar/data/1018724/000110465926041026/tm261382-1_def14a.htm)，2026-04-09 提交，高管股权激励与长期薪酬结构。
[^cat-def14a-26]: Caterpillar Inc.，[2026 Form DEF 14A（股东大会委托书）](https://www.sec.gov/Archives/edgar/data/18230/000130817926000358/cat014496-def14a.htm)，2026-04-30 提交，高管年度 OPACC 与长期 ROIC／TSR 薪酬考核结构。
[^nvda-guarantees]: NVIDIA Corporation，[2026-08-17 Form 8-K](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000069/nvda-20260817.htm)（SB Energy Portsmouth 1,050 亿美元租赁担保）及 [FY2027 Q2 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm)（含 35 亿美元 AI 云担保共 1,085 亿美元担保总额，独立于另列 560 亿美元额外承诺）。
[^avgo-8k]: Broadcom Inc.，[2026-10-27 Form 8-K](https://www.sec.gov/Archives/edgar/data/1730168/000119312526434271/d148323d8k.htm)，SPV AI 机柜未偿租赁余额 72.5% 残值缺口兜底（约 430 亿美元敞口）。
[^googl-10q-26q3]: Alphabet Inc.，[2026 年第三季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm)，2026-10-29 提交，Note 4（1,305.0 亿美元未起租租赁）及剔重后的 985 亿美元非重叠表外兜底（数据中心 757 亿、能源设备 162 亿与 TPU 回购担保 66 亿美元）。


## Sources
- [Amazon.com, Inc. FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm): Amazon.com, Inc.
- [Broadcom Inc.：2026-10-27 Form 8-K（SPV AI 机柜租赁残值担保）](https://www.sec.gov/Archives/edgar/data/1730168/000119312526434271/d148323d8k.htm): Broadcom 2026-10-27 提交的 Form 8-K：披露与 SPV 相关的约 430 亿美元未折现残值兜底安排，约定客户违约时对 AI 机柜未偿租赁余额 72.5% 以下的残值缺口提供支持，使芯片龙头表外租赁残值兜底合计约 1,480 亿美元（含其他担保总计约 1,515 亿美元）。
- [NVIDIA Corporation：FY2027 Q2 Form 10-Q（截至 2026-07-26）](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm): NVIDIA 2027 财年第二季度 Form 10-Q（2026-08-26 提交 SEC）：披露表外担保合计 1,085 亿美元（含 1,050 亿美元 Portsmouth 担保与 35 亿美元 AI 云租赁担保）、额外云协议与第三方租赁承诺 560 亿美元、供应与产能承诺 2,790 亿美元，以及现金及等价物 224.43 亿美元加流动有价债务证券 341.43 亿美元（合计 565.86 亿美元，净现金 +232.20 亿美元）。
- [NVIDIA Corporation：2026-08-17 Form 8-K（OpenAI / SB Energy 4.25 GW 租赁担保）](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000069/nvda-20260817.htm): NVIDIA 2026-08-17 提交的 Form 8-K：披露为 SB Energy Portsmouth 4.25 GW 园区向 OpenAI 关联主体提供的最高 1,050 亿美元租赁担保（预计 FY2029 起租），约定当承租方取得投资级信用评级时担保终止，展示下游信用风险如何通过表外担保回流算力芯片供应商。
- [Microsoft Corporation：FY2027 Q1 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/789019/000119312526436133/msft-20260930.htm): Microsoft 2027 财年第一季报（截至 2026 年 9 月 30 日）：期末应收账款由 2026-06-30 的 80,876 回落至 62,084 M 美元，单季经营现金流因应收回款流入 +17,104 M 美元；Note 11 披露未实现收入当季新增递延 44,007、确认 50,156，验证企业级软件年末集中开票与次季回款的季节性结构。
- [Alphabet Inc.：FY2025 Form 10-K（Consolidated Statements、Note 3、Note 7、Note 10 与 Note 15）](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/goog-20251231.htm): Alphabet 2025 财年年报（2026 年 2 月 5 日提交 SEC）：Note 15 明确 CODM 为 CEO Sundar Pichai，按 Google Services（收入 342,721、营业利润 139,404）、Google Cloud（58,705 / 13,910）与 Other Bets（1,537 / −7,515）三块披露；未分配外汇套保损益 −127 调节出合并总收入 402,836，未分配 Alphabet-level activities（主要为通用前沿 AI 共享研发及总部费用）亏损 −16,760 调节出合并营业利润 129,039；Note 3 与 Note 7 披露其他收益净额 29,787 含非上市及上市股权证券公允价值净收益 24,080（期末替代法非上市股权账面 641 亿美元）、权益法收益 281，合并净利润 132,170；Note 10 披露 Waymo 等并表子公司期末少数股东权益 34 亿美元。
- [Microsoft Corporation：FY2026 Form 10-K（Balance Sheets、Other Income、Note 10 Debt 与 Note 13 Leases）](https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/msft-20260630.htm): Microsoft 2026 财年年报（2026 年 7 月 29 日提交 SEC，截至 2026 年 6 月 30 日）：现金及等价物 20,935 M 美元、短期投资 55,908 M 美元（合计非受限现金及短投 76,843 M 美元）；账面一年内到期长债 9,227 与长期债务 31,067（总有息债务 40,294、面值 46,136，其中 34,385 M 美元于 FY2031 后到期）；营业利润 155,237、折旧摊销及其他 38,534、利息支出 3,051、利息及股息收入 3,301；Note 13 披露账内经营租赁负债 21,925（流动 5,393 ＋ 非流动 16,532）与融资租赁负债 66,594（流动 4,290 ＋ 非流动 62,304），另有 3,291 亿美元尚未起租数据中心等租赁承诺将于 FY2027 至 FY2033 生效；期末流通普通股 7,427 百万股（FY2025 为 7,434 百万股）。
- [Meta Platforms, Inc.：FY2025 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/1326801/000162828026003942/meta-20251231.htm): Meta Platforms 2025 财年年报 Note 1（Summary of Significant Accounting Policies — Use of Estimates）与主表：自 2025 年 1 月 1 日起将大多数服务器与网络资产预计使用年限延长至 5.5 年，2025 全年因此减少 GAAP 折旧费用 2.92 B 美元，增加 GAAP 净利润 2.59 B 美元或每股稀释收益 1.00 美元；全年收入 200,966 M、营业利润 83,276 M、净利润 60,458 M（稀释 EPS 23.49 美元）、经营现金流 115,800 M 美元。
- [Michael J. Mauboussin & Dan Callahan（2025）：Capital Allocation: Results, Analysis, and Assessment](https://www.morganstanley.com/content/dam/im/assets/publication/thought-leadership/consilient-observer/article_capitalallocation.pdf): Morgan Stanley Counterpoint Global Insights 资本配置更新报告（2025-11-05）：覆盖 1970—2024 年美股资本来源与用途，比较内生再投资、并购、分红与回购的价值创造边界，汇总 2024 年美国上市公司 SBC 费用 3,140 亿美元与总回购 1.1 万亿美元及 FW Cook Top 250 高管长期激励指标分布（TSR 73%、利润/EPS 53%、资本效率 34%、收入 25%、现金流 16%）。
- [Amazon.com, Inc.：2026 Form DEF 14A（股东大会委托书）](https://www.sec.gov/Archives/edgar/data/1018724/000110465926041026/tm261382-1_def14a.htm): Amazon 2026 年股东大会委托书（2026-04-09 提交）：披露管理层 RSU 长期授予周期、股本稀释政策及高管薪酬与股东利益一致性结构。
- [Caterpillar Inc.：FY2025 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/18230/000001823026000008/cat-20251231.htm): Caterpillar 2025 财年年报（2026-02-13 提交）：披露退休金与 OPEB 资金状况净额 −1,844 M（税后净索取权 1,420 M）、其他离职后福利 861 M（税后 663 M）、经营租赁负债 728 M 美元，以及 MP&E 与 Cat Financial 历史分部重述基础。
- [Intel Corporation：2026 年第三季度 Form 10-Q（截至 2026-09-26）](https://www.sec.gov/Archives/edgar/data/50863/000005086326000191/intc-20260926.htm): Intel 2026 年第三季度报告（2026-10-30 提交）：截至 2026-09-26，TTM 经营现金流 174.7 亿、CapEx 137.0 亿、费用化利息 11.9 亿、资本化利息 10.4 亿、一年内到期债务 38.2 亿美元，OCF 口径覆盖 3.49 倍（对冲），扣 CapEx 后降至 0.75 倍（计入资本化利息 0.62 倍），跨入投机姿态。
- [Hyman P. Minsky（1992）：The Financial Instability Hypothesis（Working Paper No. 74）](https://www.levyinstitute.org/pubs/wp74.pdf): Hyman P. Minsky 提出的金融不稳定假说原文，以经营现金流对利息及到期本金的覆盖关系将融资单元划为对冲（Hedge）、投机（Speculative）与庞氏（Ponzi）三种姿态。
- [Caterpillar Inc.：2026 Form DEF 14A（股东大会委托书）](https://www.sec.gov/Archives/edgar/data/18230/000130817926000358/cat014496-def14a.htm): Caterpillar 2026 年股东大会委托书（2026-04-30 提交）：披露高管年度激励（调整后营业利润与 OPACC 合计占 50%–66%、服务收入占其余）及长期激励（三年平均 ROIC 与相对 TSR 各半），未设置股票回购价格纪律上限。
- [Amazon.com, Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm): Amazon 2026 年第三季度 Form 10-Q（2026-10-30 提交 SEC）：截至 2026-09-30，现金及有价证券 114,226 M 美元、长期债务面值 180,887 M、融资租赁 17,955 M、融资义务 11,565 M、未归属 RSU 223.3 M 股；披露表外未起租租赁承诺 1,649.2 亿美元、设备与无条件采购承诺 1,596.4 亿美元、TTM 未付 PP&E 变动 +267.8 亿美元，以及 2,988.0 亿美元三级流动性 AI 实验室投资（含 Anthropic 与 OpenAI 优先股及可转债）对应 5,780 亿美元 AWS RPO。
- [Caterpillar Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm): Caterpillar 2026 年第三季度 Form 10-Q（2026-11-04 提交 SEC）：截至 2026-09-30，客户预付款与合同负债升至 8,706 M 美元（环比 +19.6%、同比 +96.8%，前 9 个月净流入 4,002 M 美元占 MP&E 经营现金流 11,534 M 约 35%）；发电板块高景气（Q3 +30%、积压 780 亿美元）与工程机械 Q4 16 亿美元经销商去库形成周期背离；MP&E 制造口径外部净债务 775 M、TTM 经营现金流 16,067 M、CapEx 2,831 M、利息 525 M、一年到期本金 36 M（双口径覆盖 28.64 倍 / 23.59 倍，对照合并 13,035 M 一年到期债务中 99.7% 属 Cat Financial）；质保准备 1,794 M、未执行回购授权 7,192 M 美元，Rail 由 P&E 内部分部重分类至 RI。
- [CoreWeave, Inc.：2026 年 Q2 Form 10-Q（截至 2026-06-30）](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm): CoreWeave 2026 年第二季度 Form 10-Q（2026-08-12 提交 SEC）：截至 2026-06-30，现金及有价证券 5,539 M 美元、总债务 35,551 M 美元、12 个月到期债务 7,513 M 美元（区分追索与非追索部分，对应 XBRL 年报代理口径 6,180 M）、TTM 经营现金流 69.1 亿（含递延收入流入 47.96 亿，占比 69.4%；期末递延收入 96.92 亿美元）、CapEx 205.7 亿、表外未起租租赁 355.0 亿美元（另有 147.0 亿 393 MW 容量上限），以及单季前三大客户集中度（36%、26%、10%）。
- [Alphabet Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm): Alphabet 2026 年第三季度 Form 10-Q（2026-10-29 提交 SEC）：截至 2026-09-30，TTM 经营现金流 1,795.5 亿、CapEx 1,598.0 亿、利息 30.8 亿、资本化利息 11.8 亿、12 个月到期债务 10.2 亿美元；Note 4 披露表外未起租租赁承诺 1,305.0 亿美元，Note 5 披露股权出资承诺 219.0 亿美元，非重叠表外兜底合计 985 亿美元（数据中心 757 亿、能源设备 162 亿及 TPU 回购担保 66 亿美元），并列示 904.0 亿美元权益证券。
- [Meta Platforms, Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1326801/000162828026066773/meta-20260930.htm): Meta Platforms 2026 年第三季度 Form 10-Q（2026-10-22 提交 SEC）：截至 2026-09-30，现金及有价证券 82,449 M 美元、TTM 经营现金流 1,330.9 亿、CapEx 1,044.4 亿、利息 25.9 亿、12 个月到期债务 27.5 亿美元；披露表外未起租租赁承诺 3,557.3 亿美元、总不可撤销承诺 4,545.2 亿美元（含 2027 年 1,214.1 亿美元），并说明 Q3 非 GAAP CapEx 349.1 亿美元已包含 9.64 亿美元融资租赁本金（对应 GAAP CapEx 339.42 亿美元）。
- [Oracle Corporation：FY2027 Q1 Form 10-Q（截至 2026-08-31）](https://www.sec.gov/Archives/edgar/data/1341439/000119312526389274/orcl-20260831.htm): Oracle 2027 财年第一季度 Form 10-Q（2026-09-11 提交 SEC）：截至 2026-08-31，TTM 经营现金流 469.4 亿（含 160.0 亿美元客户押金流入）、CapEx 756.6 亿、利息 51.0 亿、12 个月到期债务 76.2 亿美元，扣 CapEx 后覆盖倍数 −2.26 倍（庞氏姿态）；Q1 经营现金流 231.0 亿美元含客户押金及递延收入净流入 153.6 亿美元（66.5%），并披露表外未起租租赁承诺 2,880.0 亿美元（TTM CapEx 的 3.81 倍，FY27Q2 至 FY29 陆续起租）。
- [ICE Data Indices / FRED（BAMLH0A0HYM2）：ICE BofA US High Yield Index Option-Adjusted Spread](https://fred.stlouisfed.org/series/BAMLH0A0HYM2): 美国高收益企业债期权调整利差（OAS）日频基准指标：记录 2007 年 6 月低点 2.41%、2008 年 12 月 15 日历史峰值 21.82% 与 2020 年 3 月 23 日疫情峰值 10.87%（注：2026 年 4 月起 FRED 仅分发最近三年滚动窗口，历史极值按 1996 年起全样本记录引用）。

## Content relations
```json
[
  {
    "from": "zh-claims-bridge-minsky-posture",
    "relation": "part_of",
    "to": "topic-F",
    "reason": "主要 topic 归属"
  }
]
```

## Related entries
- [分部、共同成本与合并](https://ou-liu-red-sugar.github.io/zh/notebook/segments-shared-costs-consolidation/)
- [债务、融资与现金低谷](https://ou-liu-red-sugar.github.io/zh/notebook/debt-financing-cash-troughs/)
- [资本配置、激励与每股结果](https://ou-liu-red-sugar.github.io/zh/notebook/capital-allocation-incentives-per-share/)
- [上下游分工与利润分配](https://ou-liu-red-sugar.github.io/zh/notebook/value-chain-profit-allocation/)
- [事实、判断与“价格不进权重”](https://ou-liu-red-sugar.github.io/zh/notebook/facts-judgments-price-firewall/)
- [对手盘分析、四分法防火墙与前向更新](https://ou-liu-red-sugar.github.io/zh/notebook/counterparty-analysis-firewall/)
