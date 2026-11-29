{
  "title": "需求、库存与产能周期",
  "description": "从 2026 年 AI 买方资本开支与经营现金流剪刀差出发，拆解短周期服务器弹性与 1.34 万亿美元表外未起租租赁棘轮的冲突、买方现金跑道分层、卖方 0–8 季五层时滞，以及双业务周期错位与加权口径陷阱。",
  "layout": "entry",
  "notebookid": "zh-demand-inventory-capacity-cycles",
  "math": true,
  "body_format": "markdown",
  "translationKey": "zh-demand-inventory-capacity-cycles"
}

<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261127d">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

需求加速扩张时，产业链的资金账目往往先于利润表露出裂口。截至 2026 年三季报，**Microsoft Corporation**（MSFT）、**Meta Platforms, Inc.**（META）、**Alphabet Inc.**（GOOGL）与 **Amazon.com, Inc.**（AMZN）过去十二个月（TTM）资本开支合计达 6,153.6 亿美元（同比 +86.61%），同期经营现金流（OCF）仅增长 26.10%，资本开支与经营现金流的增速剪刀差拉开到 60.51 个百分点；再把 **Oracle Corporation**（ORCL）与 **CoreWeave, Inc.**（CRWV）算进来，六家买方 TTM 资本开支扩至 7,115.8 亿美元（同比 +94.56%），对照 7,306.7 亿美元经营现金流，合计自由现金流缓冲已压缩至 +190.9 亿美元。

截至 2026 年 6 月 30 日，美国非金融企业公司债净发行 3,654.56 亿美元中，五家跟踪买方净发债 2,259.77 亿美元、占比 61.8%[^fred-z1]。承接[《收入增长与市场预期》](/zh/notebook/revenue-growth-expectations/)、[《成本结构与经营杠杆》](/zh/notebook/cost-structure-operating-leverage/)与[《上下游分工与利润分配》](/zh/notebook/value-chain-profit-allocation/)，本篇沿时间轴追踪表外租约锁死、买方跑道分层与卖方 0–8 季时滞。

## 短周期服务器弹性与 1.34 万亿表外租赁棘轮 {#nb-d06-capex-vs-ratchet}

从表内折旧结构看，云厂商的资本开支似乎保有随时收手的调节阀。自建资产里，折旧期仅 4 至 6 年的服务器与网络硬件占到 47%–65%（AMZN 2025 年毛 PP&E 新增中服务器占 46.9%，GOOGL 资本开支中约 65% 为服务器与网络、35% 为数据中心基建）[^amzn-10q][^googl-10q]。一旦终端商业化放缓，买方削减服务器订单理论上只需 1 至 2 个季度就能起效。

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
<div class="rel-svg-wrap business-exchange" data-ff-only="capex-mix" hidden aria-label="资本开支可调性与固定成本棘轮结构图：表内自建 CapEx 中 47%–65% 为短周期服务器与网络设备，停扩时可在 1–2 季内迅速调降，35%–53% 为数据中心与配电工程；表外则有 13,392.5 亿美元未起租租赁在 2027–2031 年陆续交房起租，形成无法单边撤销的固定成本棘轮。">
<svg viewBox="0 0 720 185" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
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

信用利差与权益回撤已提前反映分层：投资级基准 Moody's Baa 利差（`BAA10Y`）尚处 1.538% 低位[^fred-baa]，而 CRWV 2032 无担保债收益率升至约 15.0%、五年期 CDS 达 1,194.5 bp，GOOGL 股价亦曾回撤 29.27%。严苛冻结跑道与防守方融资跑道的落差及其对[《索取权桥接、Minsky 融资姿态与普通股所得》](/zh/notebook/claims-bridge-minsky-posture/) `Minsky` 分级的传导，可切换下图对比：

<figure class="flow-figure" id="nb-d06-runway-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">买方现金流跑道五档分层：严苛冻结口径 vs. 防守方融资口径</p><div class="ff-switch" role="group" aria-label="切换跑道口径" hidden><button type="button" data-ff-view-choice="skeptic" aria-pressed="true">严苛冻结口径</button><button type="button" data-ff-view-choice="defender" aria-pressed="false">防守方融资口径</button></div></div>
<div class="ff-bars business-exchange" data-ff-only="skeptic" aria-label="严苛冻结口径（外部债市冻结、剔除客户押金与三级流动性权益资产）下六家买方跑道：CRWV 仅 2.0 个月（55.39 亿美元 / 337.08 亿美元）、ORCL 4.6 个月（370.77 亿美元 / 969.04 亿美元，剔除 Q1 153.6 亿美元押金及递延）、AMZN 9.2 个月（1,142.26 亿美元 / 1,482.39 亿美元，剔除 2,988.0 亿美元三级投资）、GOOGL 40.7 个月（1,746.98 亿美元 / 515.27 亿美元，剔除 904.0 亿美元权益）、META 59.5–60.7 个月（824.49 亿美元 / 162.89–166.38 亿美元）、MSFT 内生自足（Q1FY27×4 自由现金流盈余 +440.4 亿美元/年）。">
<span class="fb-name">CRWV<small>OCF 0.89× · FCF 庞氏</small></span><span class="fb-bar"><i style="--w:3.3%;--c:#b5483a"></i></span><span class="fb-val">2.0 个月</span>
<span class="fb-name">ORCL<small>剔 153.6 亿美元押金</small></span><span class="fb-bar"><i style="--w:7.7%;--c:#b5483a"></i></span><span class="fb-val">4.6 个月</span>
<span class="fb-name">AMZN<small>剔 2,988 亿美元资产</small></span><span class="fb-bar"><i style="--w:15.3%;--c:#a8743f"></i></span><span class="fb-val">9.2 个月</span>
<span class="fb-name">GOOGL<small>剔 904 亿美元权益</small></span><span class="fb-bar"><i style="--w:67.8%;--c:#6b9f8c"></i></span><span class="fb-val">40.7 个月</span>
<span class="fb-name">META<small>严防 FL 重复扣减</small></span><span class="fb-bar"><i style="--w:100%"></i></span><span class="fb-val">59.5–60.7 月</span>
<span class="fb-name">MSFT<small>扣 43.9 亿美元短债</small></span><span class="fb-bar"><i style="--w:100%"></i></span><span class="fb-val">+440.4 亿/年</span>
</div>
<div class="ff-bars business-exchange" data-ff-only="defender" hidden aria-label="防守方口径（计入季后股权/可转债融资、TTM 平滑与未提授信）下跑道：CRWV 5.0–5.1 个月（Q2×4 含 41.37 亿美元 2033 净可转债）或 8.5 个月（TTM）加逾 100 亿美元未提授信；ORCL 12.7 个月（TTM）或 16.0 个月（含押金）；AMZN 28.2 个月（TTM）；GOOGL 61.7–63.0 个月（含权益）；META 82.0–84.2 个月（加 125.0 亿美元优先股）或 86.5–106.2 个月（加 249.2 亿美元远期股权）；MSFT 内生自足（TTM +294.6 亿美元/年）。">
<span class="fb-name">CRWV<small>含 41.4 亿美元可转债</small></span><span class="fb-bar"><i style="--w:5.0%;--c:#b5483a"></i></span><span class="fb-val">5.1–8.5 月</span>
<span class="fb-name">ORCL<small>TTM / Q1×4 含押金</small></span><span class="fb-bar"><i style="--w:15.1%;--c:#a8743f"></i></span><span class="fb-val">12.7–16.0 月</span>
<span class="fb-name">AMZN<small>TTM 现金流平滑</small></span><span class="fb-bar"><i style="--w:26.6%;--c:#a8743f"></i></span><span class="fb-val">28.2 个月</span>
<span class="fb-name">GOOGL<small>含 904 亿美元权益</small></span><span class="fb-bar"><i style="--w:59.3%;--c:#6b9f8c"></i></span><span class="fb-val">61.7–63.0 月</span>
<span class="fb-name">META<small>含 125 亿美元优先股</small></span><span class="fb-bar"><i style="--w:100%"></i></span><span class="fb-val">82.0–106.2 月</span>
<span class="fb-name">MSFT<small>TTM 自由现金流盈余</small></span><span class="fb-bar"><i style="--w:100%"></i></span><span class="fb-val">+294.6 亿/年</span>
</div>
<figcaption>口径说明：严苛冻结口径把账面现金除以“年化烧钱速率”（现金与债务金额单位：亿美元）；MSFT 自由现金流为正，不存在跑道耗尽时间。切换按钮可比较季后融资（CRWV 8-K、META 8-K）带来的缓冲差。</figcaption>
</figure>

<span data-text-versions id="nb-d06-text-runway-formula">跑道测算对分母年化口径与分子流动性边界高度敏感。以 CRWV 与 ORCL 为例，严苛口径把季报现金扣除高流动性争议项后，直接除以近期单季年化净消耗速率，从而把依赖新增客户押金或季后可转债的续命通道剥离出去<span data-text-detail>（具体算式：CRWV 严苛跑道 = `55.39 亿美元可用现金 ÷ 337.08 亿美元年化净消耗 × 12 = 2.0 个月`，而在计入 2026-09-22 Form 8-K 披露的 41.37 亿美元 2033 净可转债募资后，Q2×4 防守跑道延展至 5.0–5.1 个月；ORCL 严苛跑道 = `370.77 亿美元 ÷ 969.04 亿美元年化消耗 × 12 = 4.6 个月`，分母 969.04 亿美元系剔除 Q1 153.6 亿美元客户押金及递延收入后的真实内生消耗）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 卖方五层传导时滞（0–8 季）与双业务周期错位 {#nb-d06-seller-lags}

买方分批刹车后，收缩沿“订单—排产—预收—交付—折旧”横跨 0 至 8 季传遍卖方：按周交付的 L1 整机 **Dell Technologies Inc.**（DELL）、WIWYNN 与随现货定价的 L3 存储 Nanya、**Micron Technology, Inc.**（MU）、SK hynix 在 0–4 季率先遇冷；上游 **NVIDIA Corporation**（NVDA）、**Broadcom Inc.**（AVGO）、ASML、TSM、INTC 与 L5 电力设备则因 2028 年后担保尾盘或厚积压订单，砍单初季 GAAP 收入仍可能新高。

这种时间差常被单一公司内部多条业务线的周期背离掩盖：**Caterpillar Inc.**（CAT）发电分部 Q3 增 30% 且握有 780 亿美元积压订单，工程机械却面临 Q4 16 亿美元经销商去库存[^cat-10q]；**Cummins Inc.**（CMI）动力系统握有 81 亿美元 RPO，却同时受北美重卡萎缩与零排放亏损拖累[^cmi-10q]，详见[《业务集合与共享资源》](/zh/notebook/#topic-D)。

<figure class="flow-figure stage-lanes rs-4" id="nb-d06-lag-lanes-fig">
<div class="ff-head"><p class="ff-title">卖方五层传导时滞（0–8 季）：从整机与存储到光刻代工与电力交付</p><span class="ff-sub">越靠近长交期重装备，预收款反转与 GAAP 收入见顶的劈叉越宽</span></div>
<div class="rs-grid business-exchange" aria-label="卖方五层传导时滞：0–2 季为 L1 整机组装（DELL、WIWYNN），表现为拉货放缓与 DFS 融资应收膨胀；1–4 季为 L3 存储（Nanya、MU、SK hynix）与 L2 算力芯片（NVDA、AVGO 营收 1–3 季，2028+ 仍有表外担保尾盘）；2–6 季为 L4 光刻与代工（ASML、TSM、INTC），预收 OCF 在 2–4 季先行，GAAP 收入滞后 4–6 季；4–8 季为 L5 电力设备（CAT、CMI），预收款滞后云 CapEx 0–3 季（r=0.61–0.72），GAAP 收入滞后 4–8 季且受多州环评冻结压制 2028 年 62.2 GW 管线中的 48%。">
<div class="rs-stage" style="--c:2"><strong>0–2 季</strong>L1 整机组装</div>
<div class="rs-stage" style="--c:3"><strong>1–4 季</strong>L3 存储 · L2 芯片</div>
<div class="rs-stage" style="--c:4"><strong>2–6 季</strong>L4 光刻代工</div>
<div class="rs-stage" style="--c:5"><strong>4–8 季</strong>L5 电力与环评</div>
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

## 周期测量的口径陷阱与可证伪阈值 {#nb-d06-measurement-falsification}

监测跨企业库存与资本开支周期时，**未加权算数平均**最易制造假警报：纳入 ORCL（+176.0%）与 CRWV（+139.9%）后，六家买方等权算术平均把增速拉至 +110.60%，相对芯片卖方（+66.03%）甩出 +44.57 pp 假张力；改用总规模**美元加权**后，+94.56% 对 +74.14% 使张力收敛至 +20.41 pp（覆盖率 55.1%），尚未越过红线。

同样地，追踪高成长算力租户时，若沿用上年底 10-K 的 67.0% 客户集中度而忽略 Q2 10-Q 单季已降至 36%（第二、三大客户分别为 26% 与 10%），或漏读 12 个月到期债务在 XBRL（61.8 亿美元）与附注全口径（75.13 亿美元）之间的差异，就会得出相反结论；这类排雷细节将在[《事前留档、口径排雷与前向基本面复盘》](/zh/notebook/forward-review-accounting-traps/)展开。

<figure class="flow-figure" id="nb-d06-falsification-fig">
<div class="ff-head"><p class="ff-title">周期测量除噪与双向可证伪红绿灯</p><span class="ff-sub">先清理聚合权重与报告频率口径坑，再以信用利差与预收流向设定退出边界</span></div>
<div class="rel-svg-wrap business-exchange" aria-label="周期测量除噪与双向证伪图：左侧口径除噪显示等权算术平均报出 +44.57 pp 假警报，美元加权收敛为 +20.41 pp（覆盖率 55.1%），CRWV 集中度须用 10-Q 36% 替代 10-K 67.0%、12M 债务按 75.13 亿取代 XBRL 61.8 亿；右侧双向证伪显示紧缩兑现（BAA10Y >= 2.134% 或 HY-IG >= 3.50pp 且 CAT/ASML/TSM 预收转负）对比宽松消化（资本开支与 OCF 增速差回落至 25 个百分点以内且高杠杆租户利差收窄）。">
<svg viewBox="0 0 720 180" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <rect x="16" y="18" width="330" height="144" rx="9" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="181" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">口径除噪：防止拐点前假警报</text>
  <text x="32" y="72" font-size="11.5" fill="#3c4c44">• 聚合权重：等权平均 +44.57pp（假警报）</text>
  <text x="32" y="92" font-size="11.5" font-weight="700" fill="#23695a">  → 美元加权收敛至 +20.41pp（覆盖率 55.1%）</text>
  <text x="32" y="118" font-size="11.5" fill="#3c4c44">• CRWV 频率：10-Q 集中度 36%（非 10-K 67.0%）</text>
  <text x="32" y="140" font-size="11.5" fill="#5e6d65">• 12M 债务：附注全口径 75.13 亿（非 XBRL 61.8 亿）</text>
  <rect x="374" y="18" width="330" height="144" rx="9" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="539" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">双向可证伪红绿灯（退出／修正触发）</text>
  <text x="390" y="72" font-size="11.5" font-weight="700" fill="#b5483a">紧缩兑现（向下穿过 L4/L5）：</text>
  <text x="390" y="92" font-size="11" fill="#3c4c44">BAA10Y ≥ 2.134% 或 HY−IG ≥ 3.50pp ＋ 预收净流出</text>
  <text x="390" y="120" font-size="11.5" font-weight="700" fill="#23695a">宽松消化（内生盈利追上扩产）：</text>
  <text x="390" y="140" font-size="11" fill="#3c4c44">CapEx−OCF 增速差 &lt; 25pp ＋ 高杠杆租户缩利差</text>
</svg>
</div>
<figcaption>先用美元加权和最新季报排掉测量噪音，再以利差与预收净流向作为多空假设的事前证伪门槛。</figcaption>
</figure>

<span data-text-versions id="nb-d06-text-reconcile">收束周期判断时，还要预先设定使多空假设失效的双向可证伪边界。当信用利差走阔（`BAA10Y >= 2.134%` 或高收益与投资级利差 `HY - IG >= 3.50 个百分点`）且 CAT、ASML、TSM 单季预收账款环比转为净流出时，意味着紧缩波正穿过 L4/L5 兑现；反之，若买方经营现金流加速追赶、把资本开支与 OCF 的同比增速剪刀差压回 25 个百分点以内，同时高杠杆算力租户的信用利差显著收窄，则表明内生现金回收重新跟上了扩产步伐<span data-text-detail>（对账基础数值参考：4 家云厂商基期资本开支合计 6,153.6 亿美元，加上 ORCL 756.6 亿美元与 CRWV 205.7 亿美元后六家买方合计 7,115.8 亿美元；对比 NVDA 与 AVGO 合计 3,920.7 亿美元，买卖双方体量覆盖率为 0.551）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

[^fred-z1]: Board of Governors of the Federal Reserve System / FRED，[BOGZ1FU104122005Q：美国非金融企业公司债净发行](https://fred.stlouisfed.org/series/BOGZ1FU104122005Q)，截至 2026-06-30 基数 3,654.56 亿美元；五家跟踪买方净发债合计 2,259.77 亿美元（占比 61.8%）。
[^amzn-10q]: Amazon.com, Inc.，[2026 年 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm)，2026-10-30 提交，未起租租赁 1,649.2 亿美元、设备采购承诺 1,596.4 亿美元及 TTM 未付 PP&E 变动 +267.8 亿美元（服务器占比取自 FY2025 Form 10-K）。
[^googl-10q]: Alphabet Inc.，[2026 年 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm)，2026-10-29 提交，Note 4（1,305.0 亿美元未起租租赁）、Note 5（219.0 亿美元股权出资承诺）及资本开支结构。
[^meta-10q]: Meta Platforms, Inc.，[2026 年 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1326801/000162828026066773/meta-20260930.htm)，2026-10-22 提交，3,557.3 亿美元未起租租赁、1,214.1 亿美元 2027 年不可撤销承诺及非 GAAP CapEx 调节。
[^fred-baa]: Moody's / FRED，[BAA10Y：Moody's Baa 企业债对 10 年期国债利差](https://fred.stlouisfed.org/series/BAA10Y)，与 [ICE BofA 高收益 OAS（BAMLH0A0HYM2）](https://fred.stlouisfed.org/series/BAMLH0A0HYM2) 共同构成信用周期阈值锚点。
[^cat-10q]: Caterpillar Inc.，[2026 年 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm)，2026-11-04 提交，发电分部增长、780 亿美元积压订单与工程机械经销商库存披露。
[^cmi-10q]: Cummins Inc.，[2026 年 Q3 Form 10-Q](https://www.sec.gov/Archives/edgar/data/26172/000002617226000037/cmi-20260930.htm)，2026-11-05 提交，动力系统分部 26.3% EBITDA 利润率、81 亿美元 RPO 及多业务表现。
