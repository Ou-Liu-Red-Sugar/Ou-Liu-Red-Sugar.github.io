{
  "title": "索取权桥接、Minsky 融资姿态与普通股所得",
  "description": "从一家小厂算起，厘清企业价值里有多少归普通股股东。再看贷款能否按时接续、增发能筹到多少钱，以及老股东手中的每一股会怎样变化。",
  "layout": "entry",
  "notebookid": "zh-claims-bridge-minsky-posture",
  "math": true,
  "body_format": "markdown",
  "translationKey": "zh-claims-bridge-minsky-posture"
}

<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261203p1">
<link rel="stylesheet" href="/notebook/conditions.css?v=20261224a">
<link rel="stylesheet" href="/notebook/labs/lab-base.css?v=20261203n">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

[上篇咖啡馆的开价](/zh/notebook/value-composition-staged-discount-multiples/)是 125 元。假如这笔钱只买下经营资产，店主另有 25 元贷款要结清，又没有闲钱可以抵债，卖完店、还完款，他手里就只剩下 100 元。

换成上市公司，除了借款，我们还得核对租赁、子公司的债务以及已经答应支付的钱。等到算清普通股股东一共能分得多少，还要看届时有多少股一起来分。

## 从企业价值到普通股：完整索取权清单 {#nb-f04-claims-bridge}

先用一家 **1,000 元、10 股的小工厂**把整座索取权桥走通一遍：假设按上篇折现算出工厂全部经营资产值 **1,000 元**（企业价值 EV），账上趴着 **150 元**闲置现金，同时欠银行 **250 元**借款、签了折现值 **100 元**的厂房融资租约。卖掉工厂后先还债和租约，归普通股股东净得的权益价值是 \(1,000 + 150 - 250 - 100 = 800\) 元，分摊到 10 股为 **80 元/股**；若低谷期现金告急、被迫按 **40 元/股**折价增发 2 股救援股（募资 80 元入账、总股数涨至 12 股），每股净得立刻被稀释至 \((800 + 80) / 12 = 73.3\) **元**。上市公司报表只是把这个四抽屉算盘放大到了百亿美元级别。

从企业价值桥接到普通股权益，最怕漏掉藏在附注里的硬负债，或是把未来现金流已经扣过的支出在资产负债桥里再扣一遍。按经济归属把表内外项目分入四个抽屉，即可同时堵住漏算与重算：

1. **进净索取权桥（区分债务久期折价与信用折价）**：加回非受限现金及流动有价债务证券；扣除有息债务、融资租赁负债、融资义务、税后退休金及退休后福利义务（OPEB）缺口与优先股、少数股东权益。扣除旧债时必须分清两类公允价值折价：**无风险利率大幅上行造成的久期折价**（例如企业在低息期锁定 2% 票息长债、利率升至 5% 时公允价值降至面值的 89.5%，类似 AMZN 旧低息债），这部分省息现值属于普通股股东的经济红利，应按公允价值扣除或在桥中加回锁息现值，避免用高市场利率折现资产端却按满额面值扣旧债的双重错配；相反，**企业自身信用恶化引发的违约折价**（如高收益债到期收益率 YTM 飙至 15%）在持续经营假设下到期仍须按全额偿本，必须按面值扣除。
2. **金融子公司单独计价**：工业龙头旗下的金融部门借债对应着客户融资应收款，不能混入制造业净债务。例如 Caterpillar（CAT）旗下 Cat Financial 外部债务达 345.5 亿美元，应按其 54.3 亿美元账面权益独立计价，制造端（MP&E）桥接仅扣自身 7.75 亿美元外部净债务。[^cat-10q-26q3]<sup>，</sup>[^cat-10k-25]
3. **留在经营流不重扣**：经营租赁、未起租数据中心租约（如 Amazon（AMZN）1,649.2 亿美元，六家核心算力买方合计 1.34 万亿美元）、设备采购承诺与客户预付款，未来会逐期进入营业费用、资本开支或营运资本，不在净债务桥里重复扣减。[^amzn-10q-26q3]
4. **或有担保单列备忘**：租赁担保与未决诉讼需核对触发条件和已确认的负债。若假定发生额外赔付，就按付款时间折现，避免与已扣金额重复——例如 NVIDIA（NVDA）1,085 亿美元租赁担保、Broadcom（AVGO）约 430 亿美元残值支持及 Alphabet（GOOGL）剔重后 985 亿美元表外兜底。[^nvda-guarantees]<sup>，</sup>[^avgo-8k]<sup>，</sup>[^googl-10q-26q3]

<figure class="flow-figure" id="nb-f04-bridge-fig">
<div class="ff-head"><p class="ff-title">从企业价值（EV）到每股普通股的四抽屉桥接规则</p><span class="ff-sub">按经济归属分开，再根据在外股数得出普通股每股价值</span></div>
<div class="nb-fig-stage">
<div class="nb-fork">
  <div class="nb-step is-core">
    <p class="nb-step-title">经营 EV</p>
    <p class="nb-step-text">经营现金流分阶段折现总和＋非经营投资</p>
  </div>
  <span class="nb-arrow" aria-hidden="true"></span>
  <div class="nb-branches">
    <div class="nb-step is-warn">
      <p class="nb-step-title">① 进净索取权桥（±）</p>
      <p class="nb-step-text">+ 现金 · − 债（久期公允／违约面值）· − 融资租赁／义务／税后退休金</p>
    </div>
    <div class="nb-step is-core">
      <p class="nb-step-title">② 金融子公司单独计价</p>
      <p class="nb-step-text">Cat Financial 独立计价，不混债</p>
    </div>
  </div>
  <span class="nb-arrow" aria-hidden="true"></span>
  <div class="nb-step is-solid-core">
    <p class="nb-step-title">普通股总权益 ÷ 期末股数 → 每股内在价值</p>
    <p class="nb-step-text">净股数＝期初 − 回购 + RSU + 融资增发</p>
    <p class="nb-step-foot">只计一次 · 零漏算</p>
  </div>
</div>
<div class="nb-step is-risk is-dashed">
  <p class="nb-step-title">③ 不重复进桥（已在现金流中扣除）</p>
  <p class="nb-step-text">未起租租约 · 采购 · 预付／质保</p>
</div>
</div>
<figcaption>或有担保（如 CAT 6.31 亿美元）与未决诉讼单列为边界备忘，若触发赔付，按付款时间和金额估算影响。</figcaption>
</figure>

<span data-text-versions id="nb-f04-text-claims">以 AMZN 截至 2026 年三季末的资产负债表为例，把四类抽屉对平口径，就能避免将远期租约与采购承诺当成即时债务双扣<span data-text-detail>（折合亿美元：AMZN 净索取权桥计入长期债务面值 1,808.9 亿、融资租赁 179.6 亿与融资义务 115.7 亿，冲抵现金及有价证券 1,142.3 亿；1,649.2 亿未起租租约交房起租后每年约以 120 亿进入运营成本，1,596.4 亿设备采购承诺在预计付款时计入资本开支，另有 2,988.0 亿三级流动性 AI 实验室投资与 2.23 亿股未归属 RSU 分别计入非经营资产与股数分母。CAT 制造端另含 20.8 亿税后退休福利、7.28 亿经营租赁、87.06 亿客户预付款与 17.94 亿质保准备，同样各归其位）</span>。[^amzn-10q-26q3]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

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
<div class="ff-head"><p class="ff-title">AI 基建周期里的 Minsky 融资覆盖发散条形图（2026-11 截面）</p><div class="ff-switch" role="group" aria-label="切换视角" hidden><button type="button" data-ff-view-choice="buyers" aria-pressed="true">买方覆盖</button><button type="button" data-ff-view-choice="sellers" aria-pressed="false">卖方与金融分部</button></div></div>
<div class="nb-fig-stage" data-ff-only="buyers">
<div class="nb-divbar" style="--zero:35%;--one:43%">
  <div class="nb-div-axis"><span class="is-neg-lbl">← 扣 CapEx 存在现金缺口</span><span class="is-mid-lbl">0× 实线 · 1× 对冲虚线</span><span class="is-pos-lbl">内生盈余覆盖本息 →</span></div>
  <div class="nb-div-row"><span class="nb-div-name">MSFT</span><span class="nb-div-meta"><strong class="nb-div-val">+7.87×</strong><span class="nb-div-note">不含非现金租约</span></span><div class="nb-div-track" aria-hidden="true"><i class="nb-div-fill" style="--start:35%;--len:62.96%;--bar-c:#145343"></i></div></div>
  <div class="nb-div-row"><span class="nb-div-name">GOOGL</span><span class="nb-div-meta"><strong class="nb-div-val">+3.12×</strong><span class="nb-div-note">纯对冲区</span></span><div class="nb-div-track" aria-hidden="true"><i class="nb-div-fill" style="--start:35%;--len:24.96%;--bar-c:#3a7d6a"></i></div></div>
  <div class="nb-div-row"><span class="nb-div-name">META</span><span class="nb-div-meta"><strong class="nb-div-val">+1.28×</strong><span class="nb-div-note">贴近 1× 边缘</span></span><div class="nb-div-track" aria-hidden="true"><i class="nb-div-fill" style="--start:35%;--len:10.24%;--bar-c:#6b9f8c"></i></div></div>
  <div class="nb-div-row"><span class="nb-div-name is-neg">CRWV</span><span class="nb-div-meta"><strong class="nb-div-val is-neg">−1.75×</strong><span class="nb-div-note">OCF 0.89× 刚性</span></span><div class="nb-div-track" aria-hidden="true"><i class="nb-div-fill" style="--start:21.00%;--len:14.00%;--bar-c:#b5483a"></i></div></div>
  <div class="nb-div-row"><span class="nb-div-name is-neg">ORCL</span><span class="nb-div-meta"><strong class="nb-div-val is-neg">−2.26×</strong><span class="nb-div-note">高举债扩产</span></span><div class="nb-div-track" aria-hidden="true"><i class="nb-div-fill" style="--start:16.92%;--len:18.08%;--bar-c:#c95d4c"></i></div></div>
  <div class="nb-div-row"><span class="nb-div-name is-warn">AMZN</span><span class="nb-div-meta"><strong class="nb-div-val is-warn">−4.01×</strong><span class="nb-div-note">含可裁量短周期服务器 CapEx</span></span><div class="nb-div-track" aria-hidden="true"><i class="nb-div-fill" style="--start:2.92%;--len:32.08%;--bar-c:#a8743f"></i></div></div>
  <div class="nb-div-scale-wrap"><div class="nb-div-scale" aria-hidden="true"><span style="left:35%">0×</span><span class="is-one" style="left:43%">1× 对冲线</span></div></div>
</div>
</div>
<div class="nb-fig-stage" data-ff-only="sellers" hidden>
<div class="nb-hbar-group">
  <p class="nb-hbar-hd">上游瓶颈卖方（表内极厚对冲，须盯表外担保）</p>
  <div class="nb-hbar-row">
    <div class="nb-hbar-top"><span>NVDA 扣 CapEx 覆盖</span><strong>86.81×（截断示图）</strong></div>
    <div class="nb-hbar-track" aria-hidden="true"><i style="--w:100%;--bar-c:#145343"></i></div>
  </div>
  <div class="nb-hbar-row">
    <div class="nb-hbar-top"><span>AVGO 扣 CapEx 覆盖</span><strong>7.34×（附 430 亿 SPV 兜底）</strong></div>
    <div class="nb-hbar-track" aria-hidden="true"><i style="--w:44%;--bar-c:#4e8777"></i></div>
  </div>
  <p class="nb-hbar-hd" style="margin-block-start:8px;padding-block-start:10px;border-block-start:1px dashed var(--ff-rule);color:#8f6033">专属金融子公司剥离（CAT 示范）</p>
  <div class="nb-cols">
    <div class="nb-step is-core"><p class="nb-step-title" style="margin:0">制造业主体：净债极低 · 走工业 EV 桥</p></div>
    <div class="nb-step is-warn"><p class="nb-step-title" style="margin:0">Cat Financial：345.5 亿债配金融应收 · 单独估值</p></div>
  </div>
</div>
</div>
<figcaption>以 0× 与 1× 对冲线为界横向发散：读负值时务必区分“停扩仍关不掉的刚性失血”（如 CRWV）与“可随时调降的短周期服务器扩张”（如 AMZN），读正值时则需叠加附注非现金租赁新增。</figcaption>
</figure>

单看经营现金流（OCF）容易产生虚假安全感，因为重资本周期里的扩产支出无法一夜归零。并列测算 OCF 与扣除资本开支（OCF − CapEx）两套口径后，分化立现：Microsoft（MSFT）、Meta Platforms（META）与芯片卖方 NVDA、AVGO 双口径均稳居对冲区；Intel（INTC）计入 10.4 亿美元资本化利息后扣 CapEx 覆盖率降至 0.62 倍的投机区；AMZN、Oracle（ORCL）与 CoreWeave（CRWV）在全额扩产口径下均出现现金缺口。这里必须加一道**净现金跑道与支出刹车门禁**，防止误杀健康高成长股：对账上握有 24–36 个月以上非受限净现金、单位经济为正且以可裁量短周期投入（研发、获客或 4–6 年服务器）为主的成长企业，即使当期 `OCF − CapEx < 利息`，遇债市收紧也可主动减速止血（如投资级且 OCF 覆盖 14.4 倍的 AMZN）；真正落入庞氏融资脆弱区的，是像 WE 或 CRWV（0.89 倍 OCF 覆盖、约 15% 无担保债收益率）那样无净现金缓冲且停扩后仍被刚性债墙与不可撤销长租锁死的借款人。

<span data-text-versions id="nb-f04-text-minsky-edge">实务核表还需排掉三处口径假象：ORCL 近四季 469.4 亿美元 OCF 内含 160.0 亿美元客户押金流入，CRWV 二季报合并追索与非追索口径后的一年内到期债务实为 75.13 亿美元（高于主表简项 61.80 亿美元）[^orcl-10q-q1fy27]<sup>，</sup>[^crwv-10q-26q2]，而工业企业的金融子公司短债更需提前剥离<span data-text-detail>（例如 CAT 合并报表 130.35 亿美元一年内到期债务中，有 129.99 亿美元属于 Cat Financial 滚动短债，资产端对应着 110.51 亿美元一年到期融资应收款与 157.74 亿美元投资回款；改按制造端 MP&amp;E 自身的 5.25 亿美元利息与 0.36 亿美元到期本金核算，覆盖率即从合并层面的 1.26 倍还原为 23.59 倍强对冲）</span>。[^cat-10q-26q3]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 融资缺口与增发条件 {#nb-f04-financing-window}

短债到期时，公司能动用多少钱？我们可以把每笔到期本息和不能推迟的支出按月排开，再填入可动用的现金和同期经营回款。授信要等符合提款条件、资金能及时到账时才算得上数。

回到[筹集 600 万元的例子](/zh/notebook/facts-judgments-price-firewall/#nb-a05-price-channels)。假设这笔钱下个月就要用，银行只愿意借一部分，剩下的要向股东募集。

<figure class="flow-figure nc-fig " id="nb-f04-crwv-window" aria-labelledby="nb-f04-crwv-window-head">
<div class="ff-head"><p class="ff-title" id="nb-f04-crwv-window-head">还缺 600 万元，能按时筹到多少？</p><span class="ff-sub">假设发行价为每股 20 元，暂不计费用</span></div>
<div class="nc-rows">
<div class="nc-row"><strong>能借 400 万元</strong><span>仍需增发筹款 200 万元</span><b>发行 10 万股</b></div>
<div class="nc-row"><strong>借不到款</strong><span>全靠增发筹款 600 万元</span><b>发行 30 万股</b></div>
<div class="nc-row"><strong>只能发 10 万股</strong><span>借不到款，增发筹得 200 万元</span><b>还差 400 万元</b></div>
</div>
<figcaption>第一种办法少发了 20 万股，往后要还本付息。第三种办法下，公司需要另找资金或推迟支出。</figcaption>
</figure>

<span data-text-versions id="nb-f04-text-atm">如果借不到钱，原先每股 20 元的发行条件还成立吗？按每股 15 元重算，筹齐 600 万元就要增发 40 万股<span data-text-detail>。这里还假定新股能全部卖出。若投资者只肯认购 10 万股，低价发行只能筹到 150 万元，缺口反而扩大到 450 万元</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>银行肯借多少、投资者肯认购多少，分别限制了公司能按期开工的项目规模。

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
      <div class="lab-kpi"><span>增发前普通股权益</span><strong data-f04-out="eq-val">2575 元</strong></div>
      <div class="lab-kpi"><span>每股最终净得</span><strong class="is-pos" data-f04-out="pps">128.8 元/股</strong></div>
    </div>
    <div class="lab-bars">
      <div class="lab-bar-row"><span>经营 EV</span><div class="lab-bar-track"><div class="lab-bar-fill" data-f04-bar="ev" style="width:100%;background:#4e8777"></div></div><span class="lab-bar-val">基准</span></div>
      <div class="lab-bar-row"><span>净索取扣除</span><div class="lab-bar-track"><div class="lab-bar-fill" data-f04-bar="claims" style="width:22.3%;background:#b5483a"></div></div><span class="lab-bar-val">债＋租</span></div>
      <div class="lab-bar-row"><span>增发前权益</span><div class="lab-bar-track"><div class="lab-bar-fill" data-f04-bar="eq" style="width:92.0%;background:#145343"></div></div><span class="lab-bar-val">增发前</span></div>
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

## 股数变动与管理层激励 {#nb-f04-dilution-alignment}

即使公司筹到了钱，老股东所持的每一股还能分到多少，也要看股数的变化。期初在外股数减去回购的股份，再加上增发、期权行权和限制性股票单位（RSU）归属后实际交付的新股，才是期末在外股数。

碰到股权激励（SBC），先认清是在算哪一批股份。若已把未来新授激励的成本从经营现金流里扣除，再按同一批新股稀释每股价值，就多扣了一次。若选择逐期计入新发股数，现金流里就要相应加回这批激励的非现金费用。无论采用哪种算法，已经授出、尚未归属的部分仍要单独核对。

<figure class="flow-figure tex2jax_ignore" id="nb-f04-dilution-fig">
<div class="ff-head"><p class="ff-title">期末股数与管理层一致性校验：只计一次铁律与两类极端样本</p><span class="ff-sub">期末净股数 ＝ 期初 − 回购 + RSU/期权归属 + 融资增发；SBC 不在利润表与分母重复扣减</span></div>
<div class="nb-fig-stage">
<div class="nb-cols">
  <div class="nb-step is-warn">
    <p class="nb-step-title">CAT：有 ROIC 考核，但无回购价限</p>
    <ul class="nb-step-list">
      <li>薪酬锚定：OPACC ＋ 3 年 ROIC ＋ 相对 TSR</li>
      <li>回购纪律：无回购价位上限约束</li>
      <li class="is-warn">2026 前三季均价 ~$773/股 · 余授权 71.92 亿美元</li>
    </ul>
    <p class="nb-step-foot">→ 高位执行消耗现金，需核对回购价格与每股价值</p>
  </div>
  <div class="nb-step is-risk">
    <p class="nb-step-title">AMZN：零回购叠加固定美元包 RSU</p>
    <ul class="nb-step-list">
      <li>回购状态：自 2023 年起普通股回购为零</li>
      <li>未归属 RSU：2.23 亿股（2027 年归属 0.99 亿股）</li>
      <li style="color:#b5483a">风险：股价低迷时固定美元包反向扩大授予股数</li>
    </ul>
    <p class="nb-step-foot">→ 利润表已扣费用，分母只计未抵扣净新增股数</p>
  </div>
</div>
</div>
<figcaption>来源：CAT 与 AMZN 2026 年 DEF 14A 股东大会委托书及 Q3 2026 Form 10-Q；融资增发与 RSU 归属均只计一次。</figcaption>
</figure>

回购价格与管理层激励结构，直接决定期末股数最终增厚还是摊薄留存股东价值，这正是[《资本配置、激励与每股结果》](/zh/notebook/capital-allocation-incentives-per-share/)与管理层利益一致性核查的落脚点。[^cat-def14a-26]<sup>，</sup>[^cat-10q-26q3] 当高管考核只锚定营业利润、ROIC 与相对 TSR 而不设回购价位上限时，高位回购仍会消耗现金；而零回购叠加固定美元包股权激励，在股价低迷期则会反向放大未来授予股数。[^amzn-10q-26q3]<sup>，</sup>[^amzn-def14a-26]

到这里，我们算清了经营资产有多少归普通股股东，也知道一股能分到多少。换到买股票的人这一边，还要把付出去的钱和持有期间收到的钱放在一起看。下一篇[《买入价格、持有回报与替代选择》](/zh/notebook/price-position-risk-reward-alternatives/)就从两笔买价算起。

<script src="/notebook/claims-minsky/ui.js?v=20261203c" defer></script>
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
