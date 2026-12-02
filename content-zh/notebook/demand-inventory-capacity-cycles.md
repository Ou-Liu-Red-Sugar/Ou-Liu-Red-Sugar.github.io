{
  "title": "需求、库存与产能周期",
  "description": "从 2026 年 AI 买方资本开支与经营现金流剪刀差出发，拆解短周期服务器弹性与 1.34 万亿美元表外未起租租赁棘轮的冲突、买方现金跑道分层、卖方 0–8 季五层时滞，以及双业务周期错位与加权口径陷阱。",
  "layout": "entry",
  "notebookid": "zh-demand-inventory-capacity-cycles",
  "math": true,
  "body_format": "markdown",
  "translationKey": "zh-demand-inventory-capacity-cycles"
}

<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261202a">
<link rel="stylesheet" href="/notebook/labs/lab-base.css?v=20261202a">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

判断周期股为什么常在利润最靓丽时见顶、亏损最惨烈时见底，先看一家 **100 元奶茶杯厂的四季牛鞭小账**：第 1 季度终端奶茶销量只多卖了 10%（100 → 110），门店为了防止旺季断货把安全库存从 10 补到 30，交给杯厂的订单立刻跳涨 30%（100 → 130）；第 2 季度杯厂按高景气再扩一条产线，却在第 3 季度遇上终端销量回稳（110 → 110）——门店停止补库甚至反手消化多备的 20 个库存，杯厂订单瞬间跌到 90（环比 −31%），固定折旧与过剩存货同时砸穿利润表。

过去几年刚走完的一轮真实历史周期，把这套机制刻得一清二楚。存储芯片龙头 **Micron Technology**（MU）FY2024 Form 10-K 记录了完整三年反转：2022 财年景气高峰营收 **30,758 M 美元**、营业利润 **+9,702 M 美元**；下游电脑与服务器客户集中去库存后，2023 财年营收腰斩至 **15,540 M 美元**、营业利润剧烈翻转为 **−5,745 M 美元**（其中单计提存货跌价至可变现净值就吞掉 **1,831 M 美元**）；等到行业削减资本开支、高带宽存储需求接棒，2024 财年营收回升至 **25,111 M 美元**、营业利润转正至 **+1,304 M 美元**（先前跌价的存货在涨价期售出反过来增厚毛利）。[^mu-10k-24] 更早的 2001 财年，**Cisco Systems**（CSCO）也在电信资本开支骤停后计提 **22.49 亿美元**过剩存货减值，次年营收下跌 15.2%。[^csco-10k] 这也是为什么强周期底部不能拿静态市盈率估值——谷底亏损把分母打成负数，看似“最贵”时往往已过最坏阶段。

带着奶茶杯小账与 MU、CSCO 两段已闭环的历史周期，再来看尚未走完的 2026 年三季报 AI 算力投资截面，就能分清哪些属于可调节的短周期弹性、哪些属于锁死退路的固定承诺。截至 2026 年三季报，Microsoft（MSFT）、Meta Platforms（META）、Alphabet（GOOGL）与 Amazon（AMZN）过去十二个月（TTM）资本开支升至 6,153.6 亿美元（同比 +86.6%），经营现金流（OCF，即前文所称 CFO）仅增 26.1%；纳入 Oracle（ORCL）与 CoreWeave（CRWV）后，六家买方 TTM 资本开支达 7,115.8 亿美元，相对 7,306.7 亿美元 OCF，自由现金流缓冲已压薄至 +190.9 亿美元，且五家买方占去同期全美非金融企业公司债净发行的 61.8%。[^fred-z1] 承接[《上下游分工与利润分配》](/zh/notebook/value-chain-profit-allocation/)，下面沿时间轴拆解表外租约棘轮、买方现金跑道分层与卖方 0–8 季传导时滞。

## 短周期服务器弹性与 1.34 万亿表外租赁棘轮 {#nb-d06-capex-vs-ratchet}

从表内折旧结构看，云厂商的资本开支似乎保有随时收手的调节阀。自建资产里，折旧期仅 4 至 6 年的服务器与网络硬件占到 47%–65%（AMZN 2025 年毛 PP&E 新增中服务器占 46.9%，GOOGL 资本开支中约 65% 为服务器与网络、35% 为数据中心基建）[^amzn-10q]<sup>，</sup>[^googl-10q]。一旦终端商业化放缓，买方削减服务器订单理论上只需 1 至 2 个季度就能起效。

封死下行退路的，是附注里的**未起租长期租赁承诺**（Uncommenced Leases）与不可撤销采购合约。六家核心买方累计背负 13,392.5 亿美元（约 1.34 万亿美元）表外未起租租赁，外加 AMZN 267.8 亿美元未付 PP&E 增量及 1,596.4 亿美元采购承诺、META 2027 年 1,214.1 亿美元承诺[^meta-10q]。合约自 2027 年起租后即转为表内租赁负债，形成只进不退的固定成本棘轮。

<figure class="flow-figure" id="nb-d06-ratchet-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">买方资本锁死对照：1.34 万亿美元表外未起租租赁 vs. 短周期硬件弹性</p><div class="ff-switch" role="group" aria-label="切换分析视角" hidden><button type="button" data-ff-view-choice="offbs-ratchet" aria-pressed="true">表外租赁棘轮规模</button><button type="button" data-ff-view-choice="capex-mix" aria-pressed="false">自建弹性 vs 棘轮结构</button></div></div>
<div class="ff-bars business-exchange" data-ff-only="offbs-ratchet" aria-label="六家核心买方表外未起租租赁总额 13,392.5 亿美元（约 1.34 万亿美元）：MSFT 3,646.0 亿美元（TTM CapEx 的 2.68 倍）、META 3,557.3 亿美元（3.41 倍）、ORCL 2,880.0 亿美元（3.81 倍，FY27Q2 至 FY29 起租）、AMZN 1,649.2 亿美元、GOOGL 1,305.0 亿美元（另加 Note 5 股权出资承诺 219.0 亿美元）、CRWV 355.0 亿美元（1.73 倍，另含 147.0 亿美元 393 MW 上限）。">
<span class="fb-name">MSFT<small>TTM CapEx 2.68×</small></span><span class="fb-bar"><i style="--w:100%"></i></span><span class="fb-val">3,646.0 亿</span>
<span class="fb-name">META<small>TTM CapEx 3.41×</small></span><span class="fb-bar"><i style="--w:97.6%;--c:#a8743f"></i></span><span class="fb-val">3,557.3 亿</span>
<span class="fb-name">ORCL<small>TTM CapEx 3.81×</small></span><span class="fb-bar"><i style="--w:79.0%;--c:#b5483a"></i></span><span class="fb-val">2,880.0 亿</span>
<span class="fb-name">AMZN<small>另 1,596 亿美元承诺</small></span><span class="fb-bar"><i style="--w:45.2%;--c:#8f6033"></i></span><span class="fb-val">1,649.2 亿</span>
<span class="fb-name">GOOGL<small>另 219 亿美元承诺</small></span><span class="fb-bar"><i style="--w:35.8%;--c:#6b9f8c"></i></span><span class="fb-val">1,305.0 亿</span>
<span class="fb-name">CRWV<small>TTM CapEx 1.73×</small></span><span class="fb-bar"><i style="--w:9.7%;--c:#b5483a"></i></span><span class="fb-val">355.0 亿</span>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="capex-mix" hidden>
<svg viewBox="0 0 720 185" role="img" aria-label="资本开支可调性与固定成本棘轮结构图：表内自建 CapEx 中 47%–65% 为短周期服务器与网络设备，停扩时可在 1–2 季内迅速调降，35%–53% 为数据中心与配电工程；表外则有 13,392.5 亿美元未起租租赁在 2027–2031 年陆续交房起租，形成无法单边撤销的固定成本棘轮。" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="d06-mix-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker><marker id="d06-mix-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#b5483a"/></marker></defs>
  <rect x="18" y="26" width="214" height="60" rx="9" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="125" y="52" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">短周期 IT 服务器（47%–65%）</text>
  <text x="125" y="73" text-anchor="middle" font-size="11.5" fill="#5e6d65">AMZN 46.9% · GOOGL 65%</text>
  <rect x="18" y="100" width="214" height="60" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="125" y="126" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">数据中心与配电（35%–53%）</text>
  <text x="125" y="147" text-anchor="middle" font-size="11.5" fill="#5e6d65">土建工期长 · 中途停工损失高</text>
  <line x1="232" y1="56" x2="282" y2="56" stroke="#23695a" stroke-width="2" marker-end="url(#d06-mix-g)"/>
  <line x1="232" y1="130" x2="282" y2="130" stroke="#b5483a" stroke-width="2" marker-end="url(#d06-mix-r)"/>
  <rect x="288" y="26" width="190" height="60" rx="9" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.4"/>
  <text x="383" y="52" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">1–2 季内可主动砍单</text>
  <text x="383" y="73" text-anchor="middle" font-size="11.5" fill="#5e6d65">直接冲击 L1 整机与 L3 存储</text>
  <rect x="288" y="100" width="190" height="60" rx="9" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="383" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b5483a">表外未起租租赁 1.34 万亿美元</text>
  <text x="383" y="147" text-anchor="middle" font-size="11.5" fill="#5e6d65">2027–2031 年刚性起租</text>
  <line x1="478" y1="130" x2="518" y2="130" stroke="#b5483a" stroke-width="2" marker-end="url(#d06-mix-r)"/>
  <rect x="524" y="42" width="178" height="118" rx="10" fill="#b5483a"/>
  <text x="613" y="76" text-anchor="middle" font-size="13.5" font-weight="700" fill="#ffffff">固定成本棘轮效应</text>
  <text x="613" y="104" text-anchor="middle" font-size="12" fill="#fce8e5">即便新买服务器归零</text>
  <text x="613" y="126" text-anchor="middle" font-size="12" fill="#fce8e5">租金与折旧仍按期爬坡</text>
  <text x="613" y="146" text-anchor="middle" font-size="11" fill="#f7d6d0">压低后续自由现金流下限</text>
</svg>
</div>
<figcaption>口径说明：未起租租赁取自 2026 年最近季报附注（单位：亿美元），总额 13,392.5 亿美元；切至“自建弹性 vs 棘轮结构”可看短周期采购与长期租约的时间劈叉。</figcaption>
</figure>

<span data-text-versions id="nb-d06-text-meta-fl">核算买方实际资本开支强度时，要把 GAAP 现金流、非 GAAP 资本开支与附注承诺对平口径，防止把同一笔融资租赁本金重复扣减或漏算并列承诺<span data-text-detail>（例如 META 2026 年 Q3 非 GAAP CapEx 为 349.1 亿美元，已经把 9.64 亿美元融资租赁本金并入其中［对应 GAAP CapEx 为 339.42 亿美元］；估算未来年度支出时不能在非 GAAP CapEx 上再叠加 TTM 35.23 亿美元的融资租赁本金偿付。又如 GOOGL 季报电话会提及的 1,524 亿美元远期承诺，实为 Note 4 未起租租赁 1,305.0 亿美元与 Note 5 股权出资承诺 219.0 亿美元之和）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 买方现金跑道分层：为什么不会同时踩刹车 {#nb-d06-runway-tiers}

外部资金一旦收紧，六家 AI 买方不会在同一季度集体停止下单，原因在于它们自身的**资金跑道**（Cash Runway）拉开了五档落差。若做一次严苛冻结压力测试——假设外部发债窗口突然关闭，账面现金扣除依赖于继续扩产的客户押金、扣除 12 个月到期债务再扣除三级流动性 AI 实验室股权——高杠杆的算力租户会最先撞墙，而完全内生自足的软件巨头则几乎不受外部利率摆布。

债市定价已提前映射这五档分化：投资级基准 Moody's Baa 利差（`BAA10Y`）仍处 1.538% 低位[^fred-baa]，CRWV 2032 年无担保债收益率却已升至约 15.0%、五年期 CDS 走阔至 1,194.5 bp。严苛冻结口径与防守方融资口径的跑道落差（及其与[《索取权桥接、Minsky 融资姿态与普通股所得》](/zh/notebook/claims-bridge-minsky-posture/)的衔接）见下图。读图时需守住一条物理边界：**严苛冻结口径测的是“假设维持峰值扩产不减速且外部债市冰封，账面现金能撑几个月”，并不等同于企业真实生存跑道**——像 AMZN 这类核心主业现金流厚实且近半 CapEx 为短周期服务器的巨头，一旦信用收紧可在 1–2 个季度内主动砍单转正 FCF，与 CRWV 等背负刚性债墙与不可撤销长租、停扩仍持续失血的借款人不可混为一谈：

<figure class="flow-figure" id="nb-d06-runway-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">买方现金流跑道五档分层：严苛冻结口径 vs. 防守方融资口径</p><div class="ff-switch" role="group" aria-label="切换跑道口径" hidden><button type="button" data-ff-view-choice="skeptic" aria-pressed="true">严苛冻结口径</button><button type="button" data-ff-view-choice="defender" aria-pressed="false">防守方融资口径</button></div></div>
<div class="ff-bars business-exchange" data-ff-only="skeptic" aria-label="严苛冻结口径（外部债市冻结、剔除客户押金与三级流动性权益资产）下六家买方跑道：CRWV 仅 2.0 个月（55.39 亿美元 / 337.08 亿美元）、ORCL 4.6 个月（370.77 亿美元 / 969.04 亿美元，剔除 Q1 153.6 亿美元押金及递延）、AMZN 9.2 个月（1,142.26 亿美元 / 1,482.39 亿美元，剔除 2,988.0 亿美元三级投资）、GOOGL 40.7 个月（1,746.98 亿美元 / 515.27 亿美元，剔除 904.0 亿美元权益）、META 59.5–60.7 个月（824.49 亿美元 / 162.89–166.38 亿美元）、MSFT 内生自足（Q1FY27×4 自由现金流盈余 +440.4 亿美元/年）。">
<span class="fb-name">CRWV<small>OCF 0.89× · 自由现金流为负</small></span><span class="fb-bar"><i style="--w:3.3%;--c:#b5483a"></i></span><span class="fb-val">2.0 个月</span>
<span class="fb-name">ORCL<small>剔 153.6 亿美元押金</small></span><span class="fb-bar"><i style="--w:7.7%;--c:#b5483a"></i></span><span class="fb-val">4.6 个月</span>
<span class="fb-name">AMZN<small>剔 2,988 亿美元资产</small></span><span class="fb-bar"><i style="--w:15.3%;--c:#a8743f"></i></span><span class="fb-val">9.2 个月</span>
<span class="fb-name">GOOGL<small>剔 904 亿美元权益</small></span><span class="fb-bar"><i style="--w:67.8%;--c:#6b9f8c"></i></span><span class="fb-val">40.7 个月</span>
<span class="fb-name">META<small>严防 FL 重复扣减</small></span><span class="fb-bar"><i style="--w:100%"></i></span><span class="fb-val">59.5–60.7 月</span>
<span class="fb-name">MSFT<small>扣 43.9 亿美元短债</small></span><span class="fb-bar"><span class="fb-badge">内生盈余 · 无耗尽期</span></span><span class="fb-val">+440.4 亿/年</span>
</div>
<div class="ff-bars business-exchange" data-ff-only="defender" hidden aria-label="防守方口径（计入季后股权/可转债融资、TTM 平滑与未提授信）下跑道：CRWV 5.0–5.1 个月（Q2×4 含 41.37 亿美元 2033 净可转债）或 8.5 个月（TTM）加逾 100 亿美元未提授信；ORCL 12.7 个月（TTM）或 16.0 个月（含押金）；AMZN 28.2 个月（TTM）；GOOGL 61.7–63.0 个月（含权益）；META 82.0–84.2 个月（加 125.0 亿美元优先股）或 86.5–106.2 个月（加 249.2 亿美元远期股权）；MSFT 内生自足（TTM +294.6 亿美元/年）。">
<span class="fb-name">CRWV<small>含 41.4 亿美元可转债</small></span><span class="fb-bar"><i style="--w:5.0%;--c:#b5483a"></i></span><span class="fb-val">5.1–8.5 月</span>
<span class="fb-name">ORCL<small>TTM / Q1×4 含押金</small></span><span class="fb-bar"><i style="--w:15.1%;--c:#a8743f"></i></span><span class="fb-val">12.7–16.0 月</span>
<span class="fb-name">AMZN<small>TTM 现金流平滑</small></span><span class="fb-bar"><i style="--w:26.6%;--c:#a8743f"></i></span><span class="fb-val">28.2 个月</span>
<span class="fb-name">GOOGL<small>含 904 亿美元权益</small></span><span class="fb-bar"><i style="--w:59.3%;--c:#6b9f8c"></i></span><span class="fb-val">61.7–63.0 月</span>
<span class="fb-name">META<small>含 125 亿美元优先股</small></span><span class="fb-bar"><i style="--w:100%"></i></span><span class="fb-val">82.0–106.2 月</span>
<span class="fb-name">MSFT<small>TTM 自由现金流盈余</small></span><span class="fb-bar"><span class="fb-badge">内生盈余 · 无耗尽期</span></span><span class="fb-val">+294.6 亿/年</span>
</div>
<figcaption>口径说明：严苛冻结口径把账面现金除以“年化烧钱速率”（现金与债务金额单位：亿美元）；MSFT 自由现金流为正，不存在跑道耗尽时间。切换按钮可比较季后融资（CRWV 8-K、META 8-K）带来的缓冲差。</figcaption>
</figure>

<span data-text-versions id="nb-d06-text-runway-formula">跑道测算对分母年化口径与分子流动性边界高度敏感。以 CRWV 与 ORCL 为例，严苛口径把季报现金扣除高流动性争议项后，直接除以近期单季年化净消耗速率，从而把依赖新增客户押金或季后可转债的续命通道剥离出去<span data-text-detail>（具体算式：CRWV 严苛跑道 = `55.39 亿美元可用现金 ÷ 337.08 亿美元年化净消耗 × 12 = 2.0 个月`，而在计入 2026-09-22 Form 8-K 披露的 41.37 亿美元 2033 净可转债募资后，Q2×4 防守跑道延展至 5.0–5.1 个月；ORCL 严苛跑道 = `370.77 亿美元 ÷ 969.04 亿美元年化消耗 × 12 = 4.6 个月`，分母 969.04 亿美元系剔除 Q1 153.6 亿美元客户押金及递延收入后的真实内生消耗）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 卖方五层传导时滞（0–8 季）与双业务周期错位 {#nb-d06-seller-lags}

买方分批踩刹车后，紧缩冲击会沿“订单—排产—预收—交付”跨越 0 至 8 个季度逐层上传：短交期的 L1 整机组装 Dell Technologies（DELL）、Wiwynn（6669，台湾）与高价格弹性的 L3 存储 Nanya Technology（2408，台湾）、Micron Technology（MU）、SK hynix（000660，韩国）在 0–4 季率先降温；而 L2 芯片 NVIDIA（NVDA）、Broadcom（AVGO）、L4 光刻代工 ASML Holding（ASML）、TSMC（TSM）、Intel（INTC）及 L5 重型电力设备因积压深厚，买方砍单初季的 GAAP 营收往往仍在创新高。

单家工业龙头内部的多业务周期错位还会掩盖真实拐点：Caterpillar（CAT）发电业务三季度增长 30% 并握有 780 亿美元积压，工程机械却面临四季度 16 亿美元经销商去库存[^cat-10q]；Cummins（CMI）动力系统手握 81 亿美元 RPO，同时承受北美重卡萎缩与零排放部门亏损[^cmi-10q]（多业务合并分析见[《分部、共同成本与合并》](/zh/notebook/segments-shared-costs-consolidation/)）。

<figure class="flow-figure stage-lanes rs-4" id="nb-d06-lag-lanes-fig">
<div class="ff-head"><p class="ff-title">卖方五层传导时滞（0–8 季）：从整机与存储到光刻代工与电力交付</p><span class="ff-sub">越靠近长交期重装备，预收款反转与 GAAP 收入见顶的劈叉越宽</span></div>
<div class="rs-grid business-exchange" aria-label="卖方五层传导时滞：0–2 季为 L1 整机组装（DELL、WIWYNN），表现为拉货放缓与 DFS 融资应收膨胀；1–4 季为 L3 存储（Nanya、MU、SK hynix）与 L2 算力芯片（NVDA、AVGO 营收 1–3 季，2028+ 仍有表外担保尾盘）；2–6 季为 L4 光刻与代工（ASML、TSM、INTC），预收 OCF 在 2–4 季先行，GAAP 收入滞后 4–6 季；4–8 季为 L5 电力设备（CAT、CMI），预收款滞后云 CapEx 0–3 季（r=0.61–0.72），GAAP 收入滞后 4–8 季且受多州环评冻结压制 2028 年 62.2 GW 管线中的 48%。">
<div class="rs-stage" style="--c:2"><strong>0–2 季</strong> L1 整机组装</div>
<div class="rs-stage" style="--c:3"><strong>1–4 季</strong> L3 存储 · L2 芯片</div>
<div class="rs-stage" style="--c:4"><strong>2–6 季</strong> L4 光刻代工</div>
<div class="rs-stage" style="--c:5"><strong>4–8 季</strong> L5 电力与环评</div>
<div class="rs-lane" style="--lane:2">卡位主体</div>
<div class="rs-lane" style="--lane:3">传导信号</div>
<div class="rs-cell rs-step rs-start rs-lock" style="--c:2;--lane:2">DELL · WIWYNN<small>现货／短交期交付</small></div>
<div class="rs-cell rs-step rs-lock" style="--c:3;--lane:2">MU · NVDA · AVGO<small>存储价差＋芯片排期</small></div>
<div class="rs-cell rs-step rs-free" style="--c:4;--lane:2">ASML · TSM · INTC<small>高折旧重资产晶圆厂</small></div>
<div class="rs-cell rs-step rs-free" style="--c:5;--lane:2">CAT · CMI<small>燃气轮机与配电底座</small></div>
<div class="rs-cell rs-list" style="--c:2;--lane:3"><ul><li>订单砍单最快落地</li><li>DELL DFS 应收暴增预警买方紧缩</li></ul></div>
<div class="rs-cell rs-list" style="--c:3;--lane:3"><ul><li>MU 高峰后逾 500 亿美元扩产</li><li>NVDA/AVGO 背负 2028+ 担保尾盘</li></ul></div>
<div class="rs-cell rs-list" style="--c:4;--lane:3"><ul><li>2–4 季 OCF 预收先跌</li><li>4–6 季后才见 GAAP 营收拐点</li></ul></div>
<div class="rs-cell rs-list" style="--c:5;--lane:3"><ul><li>预收滞后云 CapEx 0–3 季</li><li>德州等环评冻结 48% 管线</li></ul></div>
</div>
<figcaption>口径说明：L3 含 Nanya 至 MU 价格弹性（MU 约 1,340 亿美元 RPO），L5 滞后相关系数为 CAT r=0.61、CMI r=0.72；环评统计针对 2028 年 62.2 GW 数据中心电力管线。</figcaption>
</figure>

<span data-text-versions id="nb-d06-text-cmi-cat">评估 L5 电力设备的真实周期位置，需同时拆开非 AI 传统分部的对冲拖累与电网并网瓶颈<span data-text-detail>（CAT 工程机械在北美住宅建设同比降 8.8%、美国整体建设降 2.7% 的背景下存在 20%–31% 下行经营杠杆，使合并层面 Minsky 覆盖率仅 1.58 倍 OCF / 1.26 倍 FCF，与制造业务单独口径的 28.64 倍 / 23.59 倍形成鲜明反差；CMI 则面对动力系统前 9 个月 EBITDA 利润率 26.3% 及数据中心收入由 35 亿美元迈向约 50 亿美元的同时，北美 Class 8 重卡 10 月订单同比降 36%（FTR）/ 45%（ACT）、Accelera 每年亏损 2.6–2.9 亿美元，且德州 TCEQ 等多州环评冻结冲击 2028 年 62.2 GW 管线中 48% 项目的进度上限）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure nb-lab" id="nb-d06-cycle-lab" data-d06-cycle-lab>
<div class="ff-head"><p class="ff-title">互动波形器：牛鞭效应四季放大与买方不可撤销租约跑道压力</p><span class="ff-sub">拖动终端需求变动、渠道安全库存倍数与刚性租约占比，直观看清上游订单怎样剧烈反转</span></div>
<div class="lab-presets" role="group" aria-label="选择周期情景预设" hidden>
  <button type="button" data-d06-preset="tea" aria-pressed="false">奶茶杯厂温和补库</button>
  <button type="button" data-d06-preset="memory" aria-pressed="true">存储芯片周期（MU 镜鉴）</button>
  <button type="button" data-d06-preset="ai" aria-pressed="false">高租约棘轮算力扩产</button>
</div>
<div class="lab-grid">
  <div class="lab-panel">
    <div class="lab-ctrl"><label for="d06-shock">Q1 终端真实需求跳变</label><output data-d06-out="shock">+20%</output><input id="d06-shock" type="range" min="-15" max="25" step="5" value="20" data-d06-in="shock" disabled></div>
    <div class="lab-ctrl"><label for="d06-mult">渠道安全库存放大倍数</label><output data-d06-out="mult">2.2×</output><input id="d06-mult" type="range" min="0.5" max="2.5" step="0.1" value="2.2" data-d06-in="mult" disabled></div>
    <div class="lab-ctrl"><label for="d06-rigid">买方不可撤销租约／承诺占比</label><output data-d06-out="rigid">45%</output><input id="d06-rigid" type="range" min="10" max="70" step="5" value="45" data-d06-in="rigid" disabled></div>
  </div>
  <div class="lab-output">
    <div class="lab-kpis">
      <div class="lab-kpi"><span>上游 Q1 订单冲高</span><strong class="is-warn" data-d06-out="peak">+64%</strong></div>
      <div class="lab-kpi"><span>Q3 高点回撤</span><strong class="is-neg" data-d06-out="drop">−59%</strong></div>
      <div class="lab-kpi"><span>紧缩期现金跑道</span><strong data-d06-out="runway">17 个月</strong></div>
    </div>
    <div class="lab-bars">
      <div class="lab-bar-row"><span data-d06-lbl="q1">Q1 抢货补库</span><div class="lab-bar-track"><div class="lab-bar-fill" data-d06-bar="q1" style="width:100%;background:#a8743f"></div></div><span class="lab-bar-val" data-d06-val="q1">164（终120）</span></div>
      <div class="lab-bar-row"><span data-d06-lbl="q2">Q2 高位延续</span><div class="lab-bar-track"><div class="lab-bar-fill" data-d06-bar="q2" style="width:84%;background:#a8743f"></div></div><span class="lab-bar-val" data-d06-val="q2">138（终120）</span></div>
      <div class="lab-bar-row"><span data-d06-lbl="q3">Q3 急刹去库</span><div class="lab-bar-track"><div class="lab-bar-fill" data-d06-bar="q3" style="width:41%;background:#b5483a"></div></div><span class="lab-bar-val" data-d06-val="q3">68（终108）</span></div>
      <div class="lab-bar-row"><span data-d06-lbl="q4">Q4 探底出清</span><div class="lab-bar-track"><div class="lab-bar-fill" data-d06-bar="q4" style="width:50%;background:#b5483a"></div></div><span class="lab-bar-val" data-d06-val="q4">82（终100）</span></div>
    </div>
    <p class="lab-note" data-d06-note aria-live="polite">终端仅变动 +20%，经 2.2× 安全库存放大后，上游 Q1 订单冲至 164、Q3 急跌至 68（高点回撤 −59%）；在不可撤销租约占 45% 下，紧缩期现金跑道约 17 个月。</p>
  </div>
</div>
<figcaption>模拟基准：终端与上游初始指数均为 100；括号内“终”表示同期终端真实需求指数。即使终端需求仅仅放缓并未跌破期初 100，去库存叠加高租约棘轮仍会让上游订单腰斩。</figcaption>
</figure>

## 历史闭环对照与周期转折的先导信号 {#nb-d06-measurement-falsification}

把 2001 年 CSCO、2022–2024 年 MU 与 2026 年 AI 算力链放到同一张标尺上，决定一轮资本开支周期是温和消化还是剧烈出清，要盯住可事前追踪的物理与账目边界。实操中不要指望靠公开季报库存与预付款精准踩点抄底逃顶：二级市场股价通常会抢跑公开财报时滞 2–4 个季度，紧缺期的重复下单与可取消积压会在拐点同步蒸发，且宏观信用冻结往往让 L1 至 L5 并行急刹而非按 0–8 季整齐接力：

<figure class="flow-figure" id="nb-d06-falsification-fig">
<div class="ff-head"><p class="ff-title">已闭环历史周期 vs. 当代周期转折先导信号</p><span class="ff-sub">先拿走完周期的历史样本校验机制，再给正在展开的周期设定双向证伪门槛</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 184" role="img" aria-label="历史闭环周期与转折信号对照图：左侧列出两段已闭环事实——Cisco 2001 至 2002 财年过剩存货减值 22.49 亿美元、营收回落 15.2%，Micron 2022 至 2024 财年营业利润由正 97.02 亿美元跌至负 57.45 亿美元（含 18.31 亿美元存货跌价）再反转至正 13.04 亿美元；右侧给出当代周期双向证伪门槛——紧缩兑现看信用利差明显走阔且上游预收款转净流出，温和消化看买方经营现金流追上资本开支增速差并伴随高杠杆租户利差收窄。" xmlns="http://www.w3.org/2000/svg">
  <rect x="16" y="18" width="330" height="148" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="181" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">已闭环历史周期（事实校验）</text>
  <text x="30" y="72" font-size="11.5" font-weight="700" fill="#3c4c44">• CSCO（FY2001–FY2002 电信设备）</text>
  <text x="38" y="92" font-size="11" fill="#5e6d65">过剩存货减值 22.49 亿美元 · 营收回落 15.2%</text>
  <text x="30" y="120" font-size="11.5" font-weight="700" fill="#3c4c44">• MU（FY2022–FY2024 存储完整谷底）</text>
  <text x="38" y="140" font-size="11" fill="#5e6d65">营业利润 +97.0 → −57.5（跌价 18.3）→ +13.0 亿</text>
  <rect x="374" y="18" width="330" height="148" rx="9" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="539" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">当代周期双向证伪信号</text>
  <text x="388" y="72" font-size="11.5" font-weight="700" fill="#b5483a">紧缩兑现（向下穿过 L4/L5）：</text>
  <text x="388" y="92" font-size="11" fill="#3c4c44">企业债利差显著走阔 ＋ 上游预收款环比净流出</text>
  <text x="388" y="120" font-size="11.5" font-weight="700" fill="#23695a">温和消化（内生盈利追上扩产）：</text>
  <text x="388" y="140" font-size="11" fill="#3c4c44">买方 CapEx−OCF 剪刀差收敛 ＋ 租户利差回落</text>
</svg>
</div>
<figcaption>先用走完的周期建立“存货跌价—减产出清—毛利反转”基准，再跟踪当代周期的现金剪刀差与预收净流向。</figcaption>
</figure>

<span data-text-versions id="nb-d06-text-reconcile">追踪正在展开的产业周期时，最容易被两组表面读数误导：一是把小体量高增速公司与巨头做简单算术平均，夸大产业链失衡；二是用过期的年报口径替代最新季报变动。跨公司美元加权对账的具体算法留到卷七[《跨公司三表印证与产业链对账》](/zh/notebook/cross-company-three-statements/)系统展开，财报频率与附注排雷留到[《事前留档、口径排雷与前向基本面复盘》](/zh/notebook/forward-review-accounting-traps/)。本篇先立住周期转折的双向先导门：当信用利差明显走阔（如投资级 Baa 利差显著抬升、高收益债利差大幅扩张）且上游设备与代工单季预收款转为净流出时，意味着紧缩波正穿透长交期环节兑现；反之，若买方经营现金流加速追赶、把资本开支与 OCF 的增速剪刀差压回温和区间且高杠杆租户利差收窄，则表明内生盈利重新跟上了扩产步伐<span data-text-detail>（以 2026 Q3 截面作参考阈值：Moody's Baa 利差由 1.54% 升破 2.13% 或高收益与投资级利差走阔至 3.50 个百分点以上，同时 CAT、ASML、TSM 预收款转净流出为紧缩触发；买方 CapEx 与 OCF 增速差回落至 25 个百分点以内为消化触发）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

产业周期放大了产能投放与需求波动的错位，但有些变化会直接改写整条产业链的成本曲线与产品形态。接下来在[《技术创新与商业化》](/zh/notebook/tech-innovation-commercialization/)检验一项新技术怎样跨过单位经济、良率爬坡与配套瓶颈，才算真正转化为股东自由现金流。


<script src="/notebook/cycle-bullwhip/ui.js?v=20261202b" defer></script>
[^fred-z1]: Board of Governors of the Federal Reserve System / FRED，[BOGZ1FU104122005Q：美国非金融企业公司债净发行](https://fred.stlouisfed.org/series/BOGZ1FU104122005Q)，截至 2026-06-30 基数 3,654.56 亿美元；五家跟踪买方净发债合计 2,259.77 亿美元（占比 61.8%）。
[^amzn-10q]: Amazon.com, Inc.，[2026 年 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm)，2026-10-30 提交，未起租租赁 1,649.2 亿美元、设备采购承诺 1,596.4 亿美元及 TTM 未付 PP&E 变动 +267.8 亿美元（服务器占比取自 FY2025 Form 10-K）。
[^googl-10q]: Alphabet Inc.，[2026 年 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm)，2026-10-29 提交，Note 4（1,305.0 亿美元未起租租赁）、Note 5（219.0 亿美元股权出资承诺）及资本开支结构。
[^meta-10q]: Meta Platforms, Inc.，[2026 年 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1326801/000162828026066773/meta-20260930.htm)，2026-10-22 提交，3,557.3 亿美元未起租租赁、1,214.1 亿美元 2027 年不可撤销承诺及非 GAAP CapEx 调节。
[^fred-baa]: Moody's / FRED，[BAA10Y：Moody's Baa 企业债对 10 年期国债利差](https://fred.stlouisfed.org/series/BAA10Y)，与 [ICE BofA 高收益 OAS（BAMLH0A0HYM2）](https://fred.stlouisfed.org/series/BAMLH0A0HYM2) 共同构成信用周期阈值锚点。
[^cat-10q]: Caterpillar Inc.，[2026 年 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm)，2026-11-04 提交，发电分部增长、780 亿美元积压订单与工程机械经销商库存披露。
[^cmi-10q]: Cummins Inc.，[2026 年 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/26172/000002617226000037/cmi-20260930.htm)，2026-11-05 提交，动力系统分部 26.3% EBITDA 利润率、81 亿美元 RPO 及多业务表现。

[^mu-10k-24]: Micron Technology, Inc.，[FY2024 Form 10-K（截至 2024-08-29）](https://www.sec.gov/Archives/edgar/data/723125/000072312524000027/mu-20240829.htm)，2024-10-04 提交，FY2022–FY2024 合并利润表及存货跌价至可变现净值（1,831 M 美元）披露。
[^csco-10k]: Cisco Systems, Inc.，[FY2001–FY2002 Form 10-K（SEC EDGAR 档案）](https://www.sec.gov/edgar/browse/?CIK=0000858877)，2001 财年 22.49 亿美元过剩存货减值与 FY2002 营收回落 15.2%。
