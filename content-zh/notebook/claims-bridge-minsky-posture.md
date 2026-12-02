{
  "title": "索取权桥接、Minsky 融资姿态与普通股所得",
  "description": "建立从企业价值经表内外索取权、金融子公司剥离、双口径 Minsky 融资姿态到净股数路径的完整桥接，界定重算边界与禁止重复扣减准则，并说明扣 CapEx 后处于投机或庞氏姿态的公司如何在每条路径显式配置融资节点与窗口分层。",
  "layout": "entry",
  "notebookid": "zh-claims-bridge-minsky-posture",
  "math": true,
  "body_format": "markdown",
  "translationKey": "zh-claims-bridge-minsky-posture"
}

<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261127d">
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
<svg viewBox="0 0 720 215" role="img" aria-label="EV 到普通股每股价值四抽屉桥接图：左侧经营 EV 加上现金与非经营投资，减去进净索取权桥的债务、融资租赁与税后退休金，独立加回金融子公司权益，严禁把留在经营利润率与 CapEx 里的未起租租约和采购义务重复进桥，最后除以含回购、RSU 与融资增发的净股数得出每股价值。" xmlns="http://www.w3.org/2000/svg">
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
<div class="ff-head"><p class="ff-title">AI 基建周期里的双口径 Minsky 融资姿态分化（截至 2026-11 实证）</p><div class="ff-switch" role="group" aria-label="切换视角" hidden><button type="button" data-ff-view-choice="buyers" aria-pressed="true">买方（六家 AI 花费者）</button><button type="button" data-ff-view-choice="sellers" aria-pressed="false">卖方与金融子公司对照</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="buyers">
<svg viewBox="0 0 720 225" role="img" aria-label="六家 AI 买方双口径 Minsky 对照：MSFT（OCF 25.73x / 扣 CapEx 7.87x 对冲）、META（24.93x / 5.37x 对冲）、GOOGL（43.88x / 4.83x 对冲）；而 AMZN（14.40x 对冲 / −4.01x 庞氏）、ORCL（3.69x 对冲 / −2.26x 庞氏）、CRWV（0.89x 投机 / −1.75x 庞氏）已依赖外部债市或股市。" xmlns="http://www.w3.org/2000/svg">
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
<div class="rel-svg-wrap business-exchange" data-ff-only="sellers" hidden>
<svg viewBox="0 0 720 195" role="img" aria-label="卖方与金融子公司对照：NVDA（91.84x / 86.81x 对冲）、AVGO（7.57x / 7.34x 对冲）；INTC（OCF 3.49x 对冲 / 扣 CapEx 0.75x 投机，含资本化利息 0.62x）；CAT 合并口径因 Cat Financial 仅 1.58x / 1.26x，剥离金融子公司后制造端 MP&amp;E 实为 28.64x / 23.59x 强对冲。" xmlns="http://www.w3.org/2000/svg">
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

单看经营现金流（OCF）容易产生虚假安全感，因为重资本周期里的扩产支出无法一夜归零。并列测算 OCF 与扣除资本开支（OCF − CapEx）两套口径后，分化立现：Microsoft（MSFT）、Meta Platforms（META）与芯片卖方 NVDA、AVGO 双口径均稳居对冲区；Intel（INTC）计入 10.4 亿美元资本化利息后扣 CapEx 覆盖率降至 0.62 倍的投机区；AMZN、Oracle（ORCL）与 CoreWeave（CRWV）扣 CapEx 后则落入庞氏区。

<span data-text-versions id="nb-f04-text-minsky-edge">实务核表还需排掉三处口径假象：ORCL 近四季 469.4 亿美元 OCF 内含 160.0 亿美元客户押金流入，CRWV 二季报合并追索与非追索口径后的一年内到期债务实为 75.13 亿美元（高于主表简项 61.80 亿美元）[^orcl-10q-q1fy27]<sup>，</sup>[^crwv-10q-26q2]，而工业企业的金融子公司短债更需提前剥离<span data-text-detail>（例如 CAT 合并报表 130.35 亿美元一年内到期债务中，有 129.99 亿美元属于 Cat Financial 滚动短债，资产端对应着 110.51 亿美元一年到期融资应收款与 157.74 亿美元投资回款；改按制造端 MP&amp;E 自身的 5.25 亿美元利息与 0.36 亿美元到期本金核算，覆盖率即从合并层面的 1.26 倍还原为 23.59 倍强对冲）</span>。[^cat-10q-26q3]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 投机与庞氏路径的融资节点与窗口分层 {#nb-f04-financing-window}

一旦一家公司在扣除资本开支后落入投机或庞氏姿态（例如 AMZN、ORCL、CRWV 与 INTC），扩产节奏就不再完全由管理层自己说了算，债券利差与二级市场股价会直接变成能否继续拿地建厂的现实约束。推演这类公司的未来路径时，**每条演化路径都要把外部筹资账单列清楚**：未来两三年的累计资金缺口有多大、准备通过资产抵押授信还是高收益债或股权增发补缺口、对应的发债利率或增发价格是多少，以及当时的外部融资窗口处在**畅通**、**收窄**还是**关闭**状态。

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

## 净股数路径与管理层一致性校验 {#nb-f04-dilution-alignment}

完成索取权桥接和融资节点后，普通股每股价值的最后一步落在分母——**净股数路径**（期初流通股减去期内回购股数，加上 RSU 与期权归属及路径融资增发股数）。其中只有一条铁律：**同一项稀释或成本在整座模型里只准计一次**——实操中有两条互斥但自洽的闭合路径，切忌混用：路径 A 若在预测期自由现金流（FCFF）里已将未来新授股权激励（SBC）按真实经营费用扣减，则分母净股数**只加回研究日（T=0）存量未归属股份（Overhang）**，不再把未来新授归属全额加进分母（否则构成分子分母双重扣减）；路径 B 若把未来新授归属全额计入分母股数膨胀，则分子需加回非现金 SBC 费用，同时单扣筹资现金流（CFF）中为员工代扣税流出的**净额结算真实现金**（即卷四[《盈利质量与可比口径》](/zh/notebook/earnings-quality-comparability/)在 SNOW 报表里抓出的 6.73 亿美元现金流出）。同样地，未支付的回购款不能既留账面现金又扣减股数。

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

把索取权桥接、双口径 Minsky 姿态与净股数路径全部锁定后，我们才拿到真正站得住脚的“我方每股价值”。接下来进入[《价格位置、Risk-Reward 与替代比较》](/zh/notebook/price-position-risk-reward-alternatives/)把当前市价放回这套价值区间做现实替代对照，一旦两者拉出明显缺口，再进入[《对手盘分析、四分法拆解与前向更新》](/zh/notebook/counterparty-analysis-firewall/)请出站在对面交易的对手盘检验盲区。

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
