# 索取权桥接、Minsky 融资姿态与普通股所得

建立从企业价值经表内外索取权、金融子公司剥离、双口径 Minsky 融资姿态到净股数路径的完整桥接，界定重算边界与禁止重复扣减准则，并说明扣 CapEx 后处于投机或庞氏姿态的公司如何在每条路径显式配置融资节点与窗口分层。

Entry: zh-claims-bridge-minsky-posture | Node: NB-F04 | Language: zh | Editorial revision: 2026-11-29

## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
本篇为主线核心篇 NB-F04《索取权桥接、Minsky 融资姿态与普通股所得》，承接 NB-E04 合并与分部边界、NB-E05 债务与现金低谷、NB-E07 资本配置与每股结果及 NB-F03 企业价值分解，完成从企业级价值向普通股每股内在价值的精准桥接。全篇分四节：一、完整索取权清单（#nb-f04-claims-bridge）：将表内外项目划入（1）进净索取权桥（现金及有价债、债务面值、融资租赁与融资义务、税后退休金/OPEB、优先股与少数股东权益）、（2）金融子公司单独计价（如 CAT 将 Cat Financial 34,551 M 外部债与制造业 MP&E 775 M 外部净债务剥离）、（3）留在经营利润率与营运资本（如 AMZN 164,922 M 未起租租约与 AI 六家买方合计 1.34 万亿美元表外未起租租赁、AMZN 159,640 M 设备采购义务、CAT 8,706 M 合同负债与 1,794 M 质保）及（4）或有边界备忘（CAT 631 M、NVDA 1,085 亿美元、AVGO 约 430 亿美元、GOOGL 985 亿美元非重叠兜底，未触发不进基线净债务），配四抽屉桥接图。二、双口径 Minsky 融资姿态（#nb-f04-minsky-dual）：给出 OCF 与 OCF − CapEx 对 Interest + Principal_12M 的对冲/投机/庞氏三态定义及资本化利息备忘，以双视角切换图对比 6 家 AI 买方（MSFT 25.73x/7.87x、META 24.93x/5.37x、GOOGL 43.88x/4.83x、AMZN 14.40x/−4.01x 庞氏、ORCL 3.69x/−2.26x 庞氏、CRWV 0.89x/−1.75x）与卖方及 CAT 口径对照组（NVDA、AVGO、INTC 3.49x/0.75x、CAT 合并 1.58x/1.26x vs MP&E 28.64x/23.59x），并揭示 ORCL 160 亿客户存款与 CRWV 追索到期债务的口径坑。三、融资节点与窗口分层（#nb-f04-financing-window）：说明扣 CapEx 为投机或庞氏的公司在每条活着的路径显式列明外部资金缺口、筹资渠道、发行条款与融资窗口开合状态，并纳入窗口收窄或关闭的承压情形，配 CRWV 三态融资窗口图并明确 ATM 锚现价与远期增发随路径定价的纪律。四、净股数路径与管理层一致性（#nb-f04-dilution-alignment）：明确回购、RSU 归属与增发的净股数“只计一次”纪律，并用 CAT 无价格上限 773 美元/股回购与 AMZN 223.3 M 未归属 RSU 校准管理层路径行为。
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
<link rel="stylesheet" href="/notebook/labs/lab-base.css?v=20261202a">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

两家经营侧企业价值（EV）完全相同的公司，落到普通股每股内在价值时，却可能差出几成。原因出在企业价值与普通股股东之间隔着一整张资产负债表与融资契约：债务本金、融资租赁、金融子公司负债、未起租的长期合约，以及在亏损或扩产期低价增发的股本，都会改写普通股最终分到的份额。

承接[《分部、共同成本与合并》](/zh/notebook/segments-shared-costs-consolidation/)的母子公司拆分、[《债务、融资与现金低谷》](/zh/notebook/debt-financing-cash-troughs/)的到期墙分析，以及上一篇[《价值构成、分阶段折现率与倍数反推》](/zh/notebook/value-composition-staged-discount-multiples/)得出的路径企业价值，本篇将企业价值向普通股的桥接走到底：清点表内外索取权、测算双口径 Minsky 融资姿态，并沿净股数路径核定每股所得。

## 从企业价值到普通股：完整索取权清单 {#nb-f04-claims-bridge}

先用一家 **1,000 元、10 股的小工厂**把整座索取权桥走通一遍：假设按上篇折现算出工厂全部经营资产值 **1,000 元**（企业价值 EV），账上趴着 **150 元**闲置现金，同时欠银行 **250 元**借款、签了折现值 **100 元**的厂房融资租约。卖掉工厂后先还债和租约，归普通股股东净得的权益价值是 \(1,000 + 150 - 250 - 100 = 800\) 元，分摊到 10 股为 **80 元/股**；若低谷期现金告急、被迫低价增发 2 股救援股（总股数涨至 12 股），每股净得立刻被稀释至 **66.7 元**。上市公司报表只是把这个四抽屉算盘放大到了百亿美元级别。

从企业价值桥接到普通股权益，最怕漏掉藏在附注里的硬负债，或是把未来现金流已经扣过的支出在资产负债桥里再扣一遍。按经济归属把表内外项目分入四个抽屉，即可同时堵住漏算与重算：

1. **进净索取权桥（区分债务久期折价与信用折价）**：加回非受限现金及流动有价债务证券；扣除有息债务、融资租赁负债、融资义务、税后退休金及退休后福利义务（OPEB）缺口与优先股、少数股东权益。扣除旧债时必须分清两类公允价值折价：**无风险利率大幅上行造成的久期折价**（例如企业在低息期锁定 2% 票息长债、利率升至 5% 时公允价值降至面值的 89.5%，类似 AMZN 旧低息债），这部分省息现值属于普通股股东的经济红利，应按公允价值扣除或在桥中加回锁息现值，避免用高市场利率折现资产端却按满额面值扣旧债的双重错配；相反，**企业自身信用恶化引发的违约折价**（如高收益债到期收益率 YTM 飙至 15%）在持续经营假设下到期仍须按全额偿本，必须按面值扣除。
2. **金融子公司单独计价**：工业龙头旗下的金融部门借债对应着客户融资应收款，不能混入制造业净债务。例如 Caterpillar（CAT）旗下 Cat Financial 外部债务达 345.5 亿美元，应按其 54.3 亿美元账面权益独立计价，制造端（MP&E）桥接仅扣自身 7.75 亿美元外部净债务。[^cat-10q-26q3]<sup>，</sup>[^cat-10k-25]
3. **留在经营流不重扣**：经营租赁、未起租数据中心租约（如 Amazon（AMZN）1,649.2 亿美元，六家核心算力买方合计 1.34 万亿美元）、设备采购承诺与客户预付款，未来会逐期进入营业费用、资本开支或营运资本，不在净债务桥里重复扣减。[^amzn-10q-26q3]
4. **或有担保单列备忘**：租赁担保与诉讼仅在触发违约的承压路径里折现进桥，基线净债务不预先扣除——例如 NVIDIA（NVDA）1,085 亿美元租赁担保、Broadcom（AVGO）约 430 亿美元残值支持及 Alphabet（GOOGL）剔重后 985 亿美元表外兜底。[^nvda-guarantees]<sup>，</sup>[^avgo-8k]<sup>，</sup>[^googl-10q-26q3]

<figure class="flow-figure" id="nb-f04-bridge-fig">
<div class="ff-head"><p class="ff-title">从企业价值（EV）到每股普通股的四抽屉桥接规则</p><span class="ff-sub">先按经济归属分流，再沿路径净股数得出普通股每股价值</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 215" role="img" aria-label="EV 到普通股每股价值四抽屉桥接图：左侧经营 EV 加上现金与非经营投资，减去进净索取权桥的债务、融资租赁与税后退休金，独立加回金融子公司权益，切忌把留在经营利润率与 CapEx 里的未起租租约和采购义务重复进桥，最后除以含回购、RSU 与融资增发的净股数得出每股价值。" xmlns="http://www.w3.org/2000/svg">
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
  <text x="275" y="58" text-anchor="middle" font-size="10.5" fill="#3c4c44">+ 现金 · − 债（久期公允／违约面值）</text>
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
<figcaption>或有担保（如 CAT 6.31 亿美元）与未决诉讼单列为边界备忘，仅当触发赔付进入特定路径时按实付现金折现。</figcaption>
</figure>

<span data-text-versions id="nb-f04-text-claims">以 AMZN 截至 2026 年三季末的资产负债表为例，把四类抽屉对平口径，就能避免将远期租约与采购承诺当成即时债务双扣<span data-text-detail>（折合亿美元：AMZN 净索取权桥计入长期债务面值 1,808.9 亿、融资租赁 179.6 亿与融资义务 115.7 亿，冲抵现金及有价证券 1,142.3 亿；1,649.2 亿未起租租约交房起租后每年约以 120 亿进入运营成本，1,596.4 亿设备采购承诺留在各路径资本开支中，另有 2,988.0 亿三级流动性 AI 实验室投资与 2.23 亿股未归属 RSU 分别计入非经营资产与股数分母。CAT 制造端另含 20.8 亿税后退休福利、7.28 亿经营租赁、87.06 亿客户预付款与 17.94 亿质保准备，同样各归其位）</span>。[^amzn-10q-26q3]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 双口径 Minsky 姿态：OCF vs. 扣除 CapEx {#nb-f04-minsky-dual}

清算口径只是一张静态快照；大额扩产周期里，外部融资窗口决定公司能否把资产建出来。在卷四[《债务、融资与现金低谷》](/zh/notebook/debt-financing-cash-troughs/)引入的 Minsky 三分法之上，先看一则已完全闭环的真实反例：**WeWork Inc.**（WE）在 FY2022 Form 10-K 账面背负 **16,496 M 美元**经营租赁负债、附注未折现未来最低租约更高达 **279 亿美元**，长租短收的刚性失血叠加外部融资窗口关闭，直接引爆 2023 年 11 月 Chapter 11 破产重组。[^we-10k-22]

要把这套教训量化成不误杀也不漏杀的检验工具，必须拆成**两把分工明确的标尺**（设硬性到期本息与租赁付款 \(\text{Due}_{12\text{M}} = \text{Interest} + \text{Principal}_{12\text{M}} + \text{LeaseDue}_{12\text{M}}\)）：[^minsky-1992]

- **标尺一 · 维持性刚性覆盖（防误杀可裁量扩产）**：用“经常性经营现金流 − 维持性资本开支 − 不可撤销租约及照付不议采购”除以 \(\text{Due}_{12\text{M}}\)。这一口径区分了“主动踩油门扩建短周期服务器”（如 AMZN 资本开支中近半为 4–6 年服务器，债市收紧时可主动刹车，不应机械归为被动失血）与“停扩后依然关不掉的刚性租金与本息”。
- **标尺二 · 全口径扩张资金缺口与 36 个月债墙（防漏杀表外租赁与子弹债）**：在现金流资本开支之外，同步纳入 US GAAP（ASC 842）下**不进现金流量表投资项的非现金融资租赁新增**（堵住 MSFT 表内 885.2 亿租赁与逾 3,200 亿未起租承诺在传统 Cash FCF 指标里显得过度轻松的盲区），并把视野从 12 个月拉长至 **13–36 个月集中到期的子弹债墙**、供应链反向保理（ASU 2022-04）及银行维护性财务契约提前触发风险。
- **适用边界红线**：银行（如 2023 年因长债久期错配遭挤兑的 Silicon Valley Bank）、保险公司与房地产信托（REITs）的债务与保单本身即其经营原材料，**禁止套用工业企业的 EV 净债务桥与 Minsky 覆盖倍数**，须改用监管资本充足率、资产负债久期缺口与法定偿付能力框架。

回到下文对 2026 Q3 AI 算力链的实证演示（沿用近四季利息 \(\text{Interest}\) 与 12 个月到期本金 \(\text{Principal}_{12\text{M}}\) 构成的基线口径 \(\text{Due} = \text{Interest} + \text{Principal}_{12\text{M}}\)）：

- **对冲姿态**（Hedge）：现金流足以覆盖全部利息与 12 个月到期本金，即 \(\text{Cash Flow} \ge \text{Interest} + \text{Principal}_{12\text{M}}\)。
- **投机姿态**（Speculative）：现金流够付利息，但不够还到期本金，必须借新还旧，即 \(\text{Interest} \le \text{Cash Flow} < \text{Interest} + \text{Principal}_{12\text{M}}\)。
- **庞氏姿态**（Ponzi）：现金流连当期利息都付不起，必须靠新增外部债务或增发填补利息与扩张缺口，即 \(\text{Cash Flow} < \text{Interest}\)。

<figure class="flow-figure" id="nb-f04-minsky-matrix" data-ff-views>
<div class="ff-head"><p class="ff-title">AI 基建周期里的 Minsky 融资覆盖发散条形图（2026-11 截面）</p><div class="ff-switch" role="group" aria-label="切换视角" hidden><button type="button" data-ff-view-choice="buyers" aria-pressed="true">六家买方（扣 CapEx 发散轴）</button><button type="button" data-ff-view-choice="sellers" aria-pressed="false">上游卖方与金融子公司剥离对照</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="buyers">
<svg viewBox="0 0 720 226" role="img" aria-label="六家 AI 算力买方扣 CapEx Minsky 覆盖倍数发散条形图：以 0 倍和 1.0 倍对冲红线为纵轴，正向对冲区依次为 MSFT 正 7.87 倍（注不含非现金融资租赁新增）、GOOGL 正 3.12 倍、META 正 1.28 倍；负向扩产缺口区依次为 CRWV 负 1.75 倍（OCF 仅 0.89 倍）、ORCL 负 2.26 倍、AMZN 负 4.01 倍（注含可裁量短周期服务器扩产，停扩可迅速转正）。" xmlns="http://www.w3.org/2000/svg">
  <rect x="380" y="28" width="320" height="172" fill="#f3f8f4"/>
  <rect x="130" y="28" width="210" height="172" fill="#fdf6f4"/>
  <line x1="340" y1="24" x2="340" y2="202" stroke="#5e6d65" stroke-width="1.4"/>
  <line x1="380" y1="24" x2="380" y2="202" stroke="#23695a" stroke-width="1.4" stroke-dasharray="4 3"/>
  <text x="340" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#5e6d65">0×</text>
  <text x="380" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#23695a">1× 对冲线</text>
  <text x="235" y="18" text-anchor="middle" font-size="11" fill="#b5483a">← 扣 CapEx 存在现金缺口</text>
  <text x="540" y="18" text-anchor="middle" font-size="11" fill="#23695a">内生盈余覆盖本息 →</text>

  <text x="16" y="52" font-size="12" font-weight="700" fill="#22392f">MSFT</text>
  <rect x="340" y="38" width="228" height="18" rx="4" fill="#145343"/>
  <text x="574" y="51" font-size="11.5" font-weight="700" fill="#145343">+7.87×（不含非现金租约）</text>

  <text x="16" y="80" font-size="12" font-weight="700" fill="#22392f">GOOGL</text>
  <rect x="340" y="66" width="125" height="18" rx="4" fill="#3a7d6a"/>
  <text x="472" y="79" font-size="11.5" font-weight="700" fill="#23695a">+3.12×（纯对冲区）</text>

  <text x="16" y="108" font-size="12" font-weight="700" fill="#22392f">META</text>
  <rect x="340" y="94" width="51" height="18" rx="4" fill="#6b9f8c"/>
  <text x="398" y="107" font-size="11.5" font-weight="700" fill="#23695a">+1.28×（贴近 1× 边缘）</text>

  <text x="16" y="136" font-size="12" font-weight="700" fill="#b5483a">CRWV</text>
  <rect x="270" y="122" width="70" height="18" rx="4" fill="#b5483a"/>
  <text x="262" y="135" text-anchor="end" font-size="11.5" font-weight="700" fill="#b5483a">−1.75×（OCF 0.89× 刚性）</text>

  <text x="16" y="164" font-size="12" font-weight="700" fill="#b5483a">ORCL</text>
  <rect x="250" y="150" width="90" height="18" rx="4" fill="#c95d4c"/>
  <text x="242" y="163" text-anchor="end" font-size="11.5" font-weight="700" fill="#b5483a">−2.26×（高举债扩产）</text>

  <text x="16" y="192" font-size="12" font-weight="700" fill="#8f6033">AMZN</text>
  <rect x="180" y="178" width="160" height="18" rx="4" fill="#a8743f"/>
  <text x="348" y="191" font-size="11" font-weight="700" fill="#8f6033">−4.01×（含可裁量短周期服务器 CapEx）</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="sellers" hidden>
<svg viewBox="0 0 720 198" role="img" aria-label="上游卖方与工业金融子公司对照条形图：NVDA 扣 CapEx 覆盖率达 86.81 倍、AVGO 为 7.34 倍均处极厚对冲区（但须监控表外 1,515 亿美元担保）；CAT 工业制造主体现金充裕，而旗下 Cat Financial 345.5 亿美元外部债务对应客户金融应收款，必须在索取权桥中单独剥离。" xmlns="http://www.w3.org/2000/svg">
  <text x="20" y="34" font-size="12.5" font-weight="700" fill="#22392f">上游瓶颈卖方（表内极厚对冲，须盯表外担保）</text>
  <text x="20" y="66" font-size="12" fill="#3c4c44">NVDA 扣 CapEx 覆盖</text>
  <rect x="170" y="52" width="330" height="18" rx="4" fill="#145343"/>
  <text x="508" y="66" font-size="12" font-weight="700" fill="#145343">86.81×（截断示图）</text>
  <text x="20" y="96" font-size="12" fill="#3c4c44">AVGO 扣 CapEx 覆盖</text>
  <rect x="170" y="82" width="145" height="18" rx="4" fill="#4e8777"/>
  <text x="323" y="96" font-size="12" font-weight="700" fill="#23695a">7.34×（附 430 亿 SPV 兜底）</text>
  <line x1="20" y1="118" x2="700" y2="118" stroke="#dfe5dc" stroke-dasharray="4 3"/>
  <text x="20" y="142" font-size="12.5" font-weight="700" fill="#8f6033">专属金融子公司剥离（CAT 示范）</text>
  <rect x="20" y="152" width="320" height="32" rx="6" fill="#f3f8f4" stroke="#b9d0c2"/>
  <text x="180" y="172" text-anchor="middle" font-size="11.5" font-weight="700" fill="#23695a">制造业主体：净债极低 · 走工业 EV 桥</text>
  <rect x="360" y="152" width="340" height="32" rx="6" fill="#fcf8f3" stroke="#ead9c4"/>
  <text x="530" y="172" text-anchor="middle" font-size="11.5" font-weight="700" fill="#8f6033">Cat Financial：345.5 亿债配金融应收 · 单独估值</text>
</svg>
</div>
<figcaption>以 0× 与 1× 对冲线为界横向发散：读负值时务必区分“停扩仍关不掉的刚性失血”（如 CRWV）与“可随时调降的短周期服务器扩张”（如 AMZN），读正值时则需叠加附注非现金租赁新增。</figcaption>
</figure>

单看经营现金流（OCF）容易产生虚假安全感，因为重资本周期里的扩产支出无法一夜归零。并列测算 OCF 与扣除资本开支（OCF − CapEx）两套口径后，分化立现：Microsoft（MSFT）、Meta Platforms（META）与芯片卖方 NVDA、AVGO 双口径均稳居对冲区；Intel（INTC）计入 10.4 亿美元资本化利息后扣 CapEx 覆盖率降至 0.62 倍的投机区；AMZN、Oracle（ORCL）与 CoreWeave（CRWV）在全额扩产口径下均出现现金缺口。这里必须加一道**净现金跑道与支出刹车门禁**，防止误杀健康高成长股：对账上握有 24–36 个月以上非受限净现金、单位经济为正且以可裁量短周期投入（研发、获客或 4–6 年服务器）为主的成长企业，即使当期 `OCF − CapEx < 利息`，遇债市收紧也可主动减速止血（如投资级且 OCF 覆盖 14.4 倍的 AMZN）；真正落入庞氏融资脆弱区的，是像 WE 或 CRWV（0.89 倍 OCF 覆盖、约 15% 无担保债收益率）那样无净现金缓冲且停扩后仍被刚性债墙与不可撤销长租锁死的借款人。

<span data-text-versions id="nb-f04-text-minsky-edge">实务核表还需排掉三处口径假象：ORCL 近四季 469.4 亿美元 OCF 内含 160.0 亿美元客户押金流入，CRWV 二季报合并追索与非追索口径后的一年内到期债务实为 75.13 亿美元（高于主表简项 61.80 亿美元）[^orcl-10q-q1fy27]<sup>，</sup>[^crwv-10q-26q2]，而工业企业的金融子公司短债更需提前剥离<span data-text-detail>（例如 CAT 合并报表 130.35 亿美元一年内到期债务中，有 129.99 亿美元属于 Cat Financial 滚动短债，资产端对应着 110.51 亿美元一年到期融资应收款与 157.74 亿美元投资回款；改按制造端 MP&amp;E 自身的 5.25 亿美元利息与 0.36 亿美元到期本金核算，覆盖率即从合并层面的 1.26 倍还原为 23.59 倍强对冲）</span>。[^cat-10q-26q3]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 投机与庞氏路径的融资节点与窗口分层 {#nb-f04-financing-window}

一旦一家公司在扣除资本开支后持续出现资金缺口，且自由净现金缓冲不足以覆盖 24–36 个月刚性开支（例如 ORCL、CRWV 与扩产承压期的 INTC；而高评级、短周期可刹车的 AMZN 则保有主动减速选项），扩产节奏便不再全由管理层说了算，债券利差与二级市场股价会直接变成能否继续拿地建厂的现实约束。推演这类公司的未来路径时，**每条演化路径都要把外部筹资账单列清楚**：未来两三年的累计资金缺口有多大、准备通过资产抵押授信还是高收益债或股权增发补缺口、对应的发债利率或增发价格是多少，以及当时的外部融资窗口处在**畅通**、**收窄**还是**关闭**状态。

为了避免只顺着景气高点推演一路绿灯的扩张剧本，面对扣除资本开支后依赖外部输血的企业，多路径推演中应当明确纳入融资窗口收窄或关闭的承压路径；即便短期债务尚未到期、暂不足以单列完整路径，也需在未知余量里标明外部融资受阻时的下行风险敞口。[^crwv-10q-26q2]

<figure class="flow-figure" id="nb-f04-crwv-window">
<div class="ff-head"><p class="ff-title">CRWV 三态融资窗口传导链：筹资渠道、发行条款与非价格权重隔离</p><span class="ff-sub">股价与利差用于测算新债票息和增发稀释股数，窗口开合权重仍依据债务契约与到期结构判断</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 205" role="img" aria-label="CRWV 融资窗口三态传导图：畅通（正常续贷）走 延迟提款定期贷款（DDTL） 与高收益债再融资；收窄（高息增发）无担保高收益债约 15% YTM 与 5 年 CDS 1,194.5 bp，迫使部分依赖股权增发；关闭（救援承压）无担保市场闭门，仅靠已承诺 DDTL（有担保隔夜融资利率（SOFR） + 5.5%）撑至在建 2.3 GW 停产或 15 美元低价救援增发。" xmlns="http://www.w3.org/2000/svg">
  <rect x="12" y="20" width="220" height="165" rx="9" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="122" y="46" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">窗口状态一：畅通（正常续贷）</text>
  <text x="22" y="72" font-size="10.5" fill="#3c4c44">· 渠道：资产层 DDTL ＋ 无担保债</text>
  <text x="22" y="94" font-size="10.5" fill="#3c4c44">· 筹资条款：SPV SOFR + 2.25%–5.5%</text>
  <text x="22" y="116" font-size="10.5" fill="#3c4c44">· 产能：按合同履约推进 4.2 GW</text>
  <text x="22" y="144" font-size="10.5" font-weight="600" fill="#23695a">权重依据：积压合同、已承诺额度、</text>
  <text x="22" y="162" font-size="10.5" font-weight="600" fill="#23695a">2029 年前无母公司大额到期</text>
  <rect x="248" y="20" width="220" height="165" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="358" y="46" text-anchor="middle" font-size="12.5" font-weight="700" fill="#8f6033">窗口状态二：收窄（高息增发）</text>
  <text x="258" y="72" font-size="10.5" fill="#3c4c44">· 渠道：发债昂贵，切换 市价随行增发（ATM）</text>
  <text x="258" y="94" font-size="10.5" fill="#3c4c44">· 筹资条款：2032 债 15% YTM · $50</text>
  <text x="258" y="116" font-size="10.5" fill="#3c4c44">· 产能：建设递延但未停摆</text>
  <text x="258" y="144" font-size="10.5" font-weight="600" fill="#8f6033">权重依据：5Y CDS 1,194.5 bp、</text>
  <text x="258" y="162" font-size="10.5" font-weight="600" fill="#8f6033">交付延误与 CapEx 超支史</text>
  <rect x="484" y="20" width="220" height="165" rx="9" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="594" y="46" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b5483a">窗口状态三：关闭（救援承压，必含）</text>
  <text x="494" y="72" font-size="10.5" fill="#3c4c44">· 渠道：无担保关门，只剩救援</text>
  <text x="494" y="94" font-size="10.5" fill="#3c4c44">· 筹资条款：SOFR + 5.5% · $15 增发</text>
  <text x="494" y="116" font-size="10.5" fill="#3c4c44">· 产能：停在 2.3 GW，空房付租</text>
  <text x="494" y="144" font-size="10.5" font-weight="600" fill="#b5483a">权重依据：非投资级客户、现金</text>
  <text x="494" y="162" font-size="10.5" font-weight="600" fill="#b5483a">陷阱契约与 355 亿未起租租约</text>
</svg>
</div>
<figcaption>每条路径内部按对应局面的筹资条款重算利息支出、股权增发量与资本开支上限，同时严守窗口权重只来自契约与非价格事实。</figcaption>
</figure>

<span data-text-versions id="nb-f04-text-atm">融资节点里增发价格的设定，同样要防住偷懒照抄现价的偏差<span data-text-detail>（近期已在执行的 ATM 市价增发，发行价可以锚定当前市价；但如果是推演未来 1–3 年面临信用或盈利冲击时的救援增发，发行价必须跟着那条路径自身的经营基本面与估值结果走——例如 CRWV 停产收缩路径里按 15 美元发行救援股本募资 30.0 亿美元，而不是仍按 53 美元以上市价虚构低稀释筹资）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure nb-lab" id="nb-f04-bridge-lab" data-f04-bridge-lab>
<div class="ff-head"><p class="ff-title">互动沙盒：索取权桥接防重扣与 Minsky 融资窗口稀释测算</p><span class="ff-sub">切换低息债公允价值、金融子公司剥离与窗口开合，实时观察老股东每股净得如何被稀释</span></div>
<div class="lab-presets" role="group" aria-label="选择索取权预设" hidden>
  <button type="button" data-f04-preset="shop" aria-pressed="false">1,000 元 10 股小厂</button>
  <button type="button" data-f04-preset="tech" aria-pressed="true">低息旧债科技龙头</button>
  <button type="button" data-f04-preset="growth" aria-pressed="false">高成长净现金扩产</button>
  <button type="button" data-f04-preset="levered" aria-pressed="false">高杠杆扩产租户（窗口关闭）</button>
</div>
<div class="lab-grid">
  <div class="lab-panel">
    <div class="lab-presets" role="group" aria-label="口径与融资窗口开关">
      <button type="button" class="lab-toggle-btn" data-f04-toggle="fv" aria-pressed="true">利率久期折价按公允价值扣</button>
      <button type="button" class="lab-toggle-btn" data-f04-toggle="fin" aria-pressed="true">单独剥离金融子公司债</button>
    </div>
    <div class="lab-presets" role="group" aria-label="外部融资窗口状态">
      <button type="button" class="lab-toggle-btn" data-f04-win="open" aria-pressed="true">窗口畅通</button>
      <button type="button" class="lab-toggle-btn" data-f04-win="narrow" aria-pressed="false">窗口收窄</button>
      <button type="button" class="lab-toggle-btn" data-f04-win="closed" aria-pressed="false">窗口关闭</button>
    </div>
    <div class="lab-ctrl"><label for="f04-gap">未来两三年外部资金缺口</label><output data-f04-out="gap">120 元</output><input id="f04-gap" type="range" min="0" max="400" step="20" value="120" data-f04-in="gap" disabled></div>
    <div class="lab-ctrl"><label for="f04-disc">股权增发较内含价折让</label><output data-f04-out="disc">10%</output><input id="f04-disc" type="range" min="0" max="60" step="5" value="10" data-f04-in="disc" disabled></div>
  </div>
  <div class="lab-output">
    <div class="lab-kpis">
      <div class="lab-kpi"><span>扣除有息债口径</span><strong data-f04-out="debt-used">445 元</strong></div>
      <div class="lab-kpi"><span>归属普通股总权益</span><strong data-f04-out="eq-val">2575 元</strong></div>
      <div class="lab-kpi"><span>每股最终净得</span><strong class="is-pos" data-f04-out="pps">128.8 元/股</strong></div>
    </div>
    <div class="lab-bars">
      <div class="lab-bar-row"><span>经营 EV</span><div class="lab-bar-track"><div class="lab-bar-fill" data-f04-bar="ev" style="width:100%;background:#4e8777"></div></div><span class="lab-bar-val">基准</span></div>
      <div class="lab-bar-row"><span>净索取扣除</span><div class="lab-bar-track"><div class="lab-bar-fill" data-f04-bar="claims" style="width:22.3%;background:#b5483a"></div></div><span class="lab-bar-val">债＋租</span></div>
      <div class="lab-bar-row"><span>普通股权益</span><div class="lab-bar-track"><div class="lab-bar-fill" data-f04-bar="eq" style="width:92.0%;background:#145343"></div></div><span class="lab-bar-val">净归属</span></div>
    </div>
    <div class="lab-kpis">
      <div class="lab-kpi"><span>稀释后股数</span><strong data-f04-out="shares">20.00 股 (+0.0%)</strong></div>
      <div class="lab-kpi" style="grid-column:span 2"><span>双标尺 Minsky 覆盖</span><strong data-f04-out="minsky">2.64×（维持） / 2.09×（扩产）</strong></div>
    </div>
    <p class="lab-note" data-f04-note aria-live="polite">久期折价校准：低息旧债按公允价值 445 元而非面值 500 元扣除，归还了低利率锁息创造的 +55 元股东价值；维持性 Minsky 覆盖 2.64×。</p>
  </div>
</div>
<figcaption>对比“高成长净现金扩产”与“高杠杆扩产租户”：前者凭自由净现金缓冲即使在融资窗口关闭时也免受低价救援摊薄，后者旧债回归面值扣除并承受高折价增发稀释（0% 折价平价增发对老股东无稀释）。</figcaption>
</figure>

## 净股数路径与管理层一致性校验 {#nb-f04-dilution-alignment}

完成索取权桥接和融资节点后，普通股每股价值的最后一步落在分母——**净股数路径**（期初流通股减去期内回购股数，加上 RSU 与期权归属及路径融资增发股数）。其中只有一条铁律：**同一项稀释或成本在整座模型里只准计一次**——实操中有两条互斥但自洽的闭合路径，切忌混用：路径 A 若在预测期自由现金流（FCFF）里已将未来新授股权激励（SBC）按真实经营费用扣减，则分母净股数**只加回研究日（T=0）存量未归属股份（Overhang）**，不再把未来新授归属全额加进分母（否则构成分子分母双重扣减）；路径 B 若把未来新授归属全额计入分母股数膨胀，则分子需加回非现金 SBC 费用，同时单扣筹资现金流（CFF）中为员工代扣税流出的**净额结算真实现金**（即卷四[《盈利质量与可比口径》](/zh/notebook/earnings-quality-comparability/)在 SNOW 报表里抓出的 6.73 亿美元现金流出）。同样地，未支付的回购款不能既留账面现金又扣减股数。评价管理层回购与稀释纪律时，也须结合内生再投资回报：当企业处于高 ROIIC 扩张窗口（如内生项目回报远超 \(k_u\)）时，暂停回购留存现金属理性配置，真正需要警惕的是股价低迷期固定美元授予包引发的逆周期加速稀释。

<figure class="flow-figure" id="nb-f04-dilution-fig">
<div class="ff-head"><p class="ff-title">净股数路径与管理层一致性校验：只计一次铁律与两类极端样本</p><span class="ff-sub">期末净股数 ＝ 期初 − 回购 + RSU/期权归属 + 路径融资增发；SBC 不在利润表与分母重复扣减</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 175" role="img" aria-label="净股数路径与管理层一致性对照：左侧 CAT（2026 DEF 14A / Q3 10-Q）考核挂钩营业利润、OPACC、3Y ROIC 与相对 TSR，无回购价格上限，前三季以约 773 美元/股执行回购并剩 71.92 亿美元授权；右侧 AMZN（2026 DEF 14A / Q3 10-Q）自 2023 年起零普通股回购，期末未归属 RSU 达 2.23 亿股（2027 年计划归属 0.99 亿股），固定美元授予包在低股价期会反向放大股数稀释。" xmlns="http://www.w3.org/2000/svg">
  <rect x="16" y="18" width="330" height="138" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="181" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">CAT：有 ROIC 考核，但无回购价限</text>
  <text x="34" y="72" font-size="11.5" fill="#3c4c44">• 薪酬锚定：OPACC ＋ 3 年 ROIC ＋ 相对 TSR</text>
  <text x="34" y="94" font-size="11.5" fill="#3c4c44">• 回购纪律：无回购价位上限约束</text>
  <text x="34" y="116" font-size="11.5" fill="#8f6033">• 2026 前三季均价 ~$773/股 · 余授权 71.92 亿美元</text>
  <text x="34" y="140" font-size="10.5" fill="#5e6d65">→ 高位执行消耗现金，需单独校验估值赔率</text>
  <rect x="374" y="18" width="330" height="138" rx="9" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="539" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#b5483a">AMZN：零回购叠加固定美元包 RSU</text>
  <text x="392" y="72" font-size="11.5" fill="#3c4c44">• 回购状态：自 2023 年起普通股回购为零</text>
  <text x="392" y="94" font-size="11.5" fill="#3c4c44">• 未归属 RSU：2.23 亿股（2027 年归属 0.99 亿股）</text>
  <text x="392" y="116" font-size="11.5" fill="#b5483a">• 风险：股价低迷时固定美元包反向扩大授予股数</text>
  <text x="392" y="140" font-size="10.5" fill="#5e6d65">→ 利润表已扣费用，分母只计未抵扣净新增股数</text>
</svg>
</div>
<figcaption>来源：CAT 与 AMZN 2026 年 DEF 14A 股东大会委托书及 Q3 2026 Form 10-Q；任何路径里的融资增发与 RSU 归属均只计一次。</figcaption>
</figure>

回购价格与管理层激励结构，直接决定净股数路径最终增厚还是摊薄留存股东价值，这正是[《资本配置、激励与每股结果》](/zh/notebook/capital-allocation-incentives-per-share/)与管理层利益一致性核查的落脚点。[^cat-def14a-26]<sup>，</sup>[^cat-10q-26q3] 当高管考核只锚定营业利润、ROIC 与相对 TSR 而不设回购价位上限时，高位回购仍会消耗现金；而零回购叠加固定美元包股权激励，在股价低迷期则会反向放大未来授予股数。[^amzn-10q-26q3]<sup>，</sup>[^amzn-def14a-26]

把索取权桥接、双口径 Minsky 姿态与净股数路径全部锁定后，我们才拿到真正站得住脚的“模型推算的每股价值”。接下来进入[《价格位置、Risk-Reward 与替代比较》](/zh/notebook/price-position-risk-reward-alternatives/)把当前市价放回这套价值区间做现实替代对照，一旦两者拉出明显缺口，再进入[《对手盘分析、四分法拆解与前向更新》](/zh/notebook/counterparty-analysis-firewall/)请出站在对面交易的对手盘检验盲区。


<script src="/notebook/claims-minsky/ui.js?v=20261202b" defer></script>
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

[^we-10k-22]: WeWork Inc.，[FY2022 Form 10-K（截至 2022-12-31）](https://www.sec.gov/Archives/edgar/data/1813756/000181375623000016/we-20221231.htm)，2023-03-29 提交，合并资产负债表经营租赁负债 16,496 M 美元、附注未折现最低租赁承诺 279 亿美元，以及 2023 年 11 月 Chapter 11 破产重组。


## Sources
- [Alphabet 2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000018/goog-20251231.htm): Alphabet 2025 Form 10-K，Item 5、Note 11、Note 12；股份权利说明，Voting Rights、Liquidation Rights、Conversion。
- [Amazon.com, Inc. FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000004/amzn-20251231.htm): Amazon.com, Inc.
- [Broadcom Inc.：2026-10-27 Form 8-K（SPV AI 机柜租赁残值担保）](https://www.sec.gov/Archives/edgar/data/1730168/000119312526434271/d148323d8k.htm): Broadcom 2026-10-27 提交的 Form 8-K：披露与 SPV 相关的约 430 亿美元未折现残值兜底安排，约定客户违约时对 AI 机柜未偿租赁余额 72.5% 以下的残值缺口提供支持，使芯片龙头表外租赁残值兜底合计约 1,480 亿美元（含其他担保总计约 1,515 亿美元）。
- [NVIDIA Corporation：FY2027 Q2 Form 10-Q（截至 2026-07-26）](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm): NVIDIA 2027 财年第二季度 Form 10-Q（2026-08-26 提交 SEC）：披露表外担保合计 1,085 亿美元（含 1,050 亿美元 Portsmouth 担保与 35 亿美元 AI 云租赁担保）、额外云协议与第三方租赁承诺 560 亿美元、供应与产能承诺 2,790 亿美元，以及现金及等价物 224.43 亿美元加流动有价债务证券 341.43 亿美元（合计 565.86 亿美元，净现金 +232.20 亿美元）。
- [NVIDIA Corporation：2026-08-17 Form 8-K（OpenAI / SB Energy 4.25 GW 租赁担保）](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000069/nvda-20260817.htm): NVIDIA 2026-08-17 提交的 Form 8-K：披露为 SB Energy Portsmouth 4.25 GW 园区向 OpenAI 关联主体提供的最高 1,050 亿美元租赁担保（预计 FY2029 起租），约定当承租方取得投资级信用评级时担保终止，展示下游信用风险如何通过表外担保回流算力芯片供应商。
- [Microsoft Corporation：FY2026 Form 10-K（截至 2026-06-30）](https://www.sec.gov/Archives/edgar/data/789019/000119312526323660/msft-20260630.htm): Microsoft 2026 财年经审计年报（2026 年 7 月 29 日提交 SEC）：总收入 331,839、营业成本 106,374、期末应收账款净额 80,876（上年 69,905）、存货 1,397（上年 938）、应付账款 42,416（上年 27,724）、短期未实现收入 72,965（上年 64,555）及长期未实现收入 2,747（合计 75,712）。Note 6 披露截至 2026-06-30 尚计入应付账款的固定资产资本开支采购达 267 亿美元（上年 69 亿美元）；Note 12 披露全年新增递延收入 194,184、当期确认 185,737（M 美元）。
- [Microsoft Corporation：FY2027 Q1 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/789019/000119312526436133/msft-20260930.htm): Microsoft 2027 财年第一季报（截至 2026 年 9 月 30 日）：期末应收账款由 2026-06-30 的 80,876 回落至 62,084 M 美元，单季经营现金流因应收回款流入 +17,104 M 美元；Note 11 披露未实现收入当季新增递延 44,007、确认 50,156，验证企业级软件年末集中开票与次季回款的季节性结构。
- [Meta Platforms, Inc.：FY2025 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/1326801/000162828026003942/meta-20251231.htm): Meta Platforms 2025 财年年报 Note 1（Summary of Significant Accounting Policies — Use of Estimates）与主表：自 2025 年 1 月 1 日起将大多数服务器与网络资产预计使用年限延长至 5.5 年，2025 全年因此减少 GAAP 折旧费用 2.92 B 美元，增加 GAAP 净利润 2.59 B 美元或每股稀释收益 1.00 美元；全年收入 200,966 M、营业利润 83,276 M、净利润 60,458 M（稀释 EPS 23.49 美元）、经营现金流 115,800 M 美元。
- [Michael J. Mauboussin & Dan Callahan（2025）：Capital Allocation: Results, Analysis, and Assessment](https://www.morganstanley.com/content/dam/im/assets/publication/thought-leadership/consilient-observer/article_capitalallocation.pdf): Morgan Stanley Counterpoint Global Insights 资本配置更新报告（2025-11-05）：覆盖 1970—2024 年美股资本来源与用途，比较内生再投资、并购、分红与回购的价值创造边界，汇总 2024 年美国上市公司 SBC 费用 3,140 亿美元与总回购 1.1 万亿美元及 FW Cook Top 250 高管长期激励指标分布（TSR 73%、利润/EPS 53%、资本效率 34%、收入 25%、现金流 16%）。
- [Amazon.com, Inc.：2026 Form DEF 14A（股东大会委托书）](https://www.sec.gov/Archives/edgar/data/1018724/000110465926041026/tm261382-1_def14a.htm): Amazon 2026 年股东大会委托书（2026-04-09 提交）：披露管理层 RSU 长期授予周期、股本稀释政策及高管薪酬与股东利益一致性结构。
- [Caterpillar Inc.：FY2025 Form 10-K（截至 2025-12-31）](https://www.sec.gov/Archives/edgar/data/18230/000001823026000008/cat-20251231.htm): Caterpillar 2025 财年年报（2026-02-13 提交）：披露退休金与 OPEB 资金状况净额 −1,844 M（税后净索取权 1,420 M）、其他离职后福利 861 M（税后 663 M）、经营租赁负债 728 M 美元，以及 MP&E 与 Cat Financial 历史分部重述基础。
- [Intel Corporation：2026 年第三季度 Form 10-Q（截至 2026-09-26）](https://www.sec.gov/Archives/edgar/data/50863/000005086326000191/intc-20260926.htm): Intel 2026 年第三季度报告（2026-10-30 提交）：截至 2026-09-26，TTM 经营现金流 174.7 亿、CapEx 137.0 亿、费用化利息 11.9 亿、资本化利息 10.4 亿、一年内到期债务 38.2 亿美元，OCF 口径覆盖 3.49 倍（对冲），扣 CapEx 后降至 0.75 倍（计入资本化利息 0.62 倍），跨入投机姿态。
- [Hyman P. Minsky（1992）：The Financial Instability Hypothesis（Working Paper No. 74）](https://www.levyinstitute.org/pubs/wp74.pdf): Hyman P. Minsky 提出的金融不稳定假说原文，以经营现金流对利息及到期本金的覆盖关系将融资单元划为对冲（Hedge）、投机（Speculative）与庞氏（Ponzi）三种姿态。
- [Caterpillar Inc.：2026 Form DEF 14A（股东大会委托书）](https://www.sec.gov/Archives/edgar/data/18230/000130817926000358/cat014496-def14a.htm): Caterpillar 2026 年股东大会委托书（2026-04-30 提交）：披露高管年度激励（调整后营业利润与 OPACC 合计占 50%–66%、服务收入占其余）及长期激励（三年平均 ROIC 与相对 TSR 各半），未设置股票回购价格纪律上限。
- [WeWork Inc.：FY2022 Form 10-K（截至 2022-12-31，2023-03-29 提交）](https://www.sec.gov/Archives/edgar/data/1813756/000181375623000016/we-20221231.htm): WeWork FY2022 Form 10-K 合并资产负债表与租赁附注：账内经营租赁负债 16,496 M 美元（流动 931 M 美元、非流动 15,565 M 美元，含融资租赁共 16,534 M 美元），未来未折现最低租赁承诺 279 亿美元，长租短收错配最终引发 2023 年 11 月 6 日 Chapter 11 破产重组。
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
- [价值构成、分阶段折现率与倍数反推](https://ou-liu-red-sugar.github.io/zh/notebook/value-composition-staged-discount-multiples/)
- [上下游分工与利润分配](https://ou-liu-red-sugar.github.io/zh/notebook/value-chain-profit-allocation/)
- [事实、判断与“价格不进权重”](https://ou-liu-red-sugar.github.io/zh/notebook/facts-judgments-price-firewall/)
- [价格位置、Risk-Reward 与替代比较](https://ou-liu-red-sugar.github.io/zh/notebook/price-position-risk-reward-alternatives/)
- [对手盘分析、四分法拆解与前向更新](https://ou-liu-red-sugar.github.io/zh/notebook/counterparty-analysis-firewall/)
