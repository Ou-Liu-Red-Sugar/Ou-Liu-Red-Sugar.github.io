# 需求、库存与产能周期

从 2026 年 AI 买方资本开支与经营现金流剪刀差出发，拆解短周期服务器弹性与 1.34 万亿美元表外未起租租赁棘轮的冲突、买方现金跑道分层、卖方 0–8 季五层时滞，以及双业务周期错位与加权口径陷阱。

Entry: zh-demand-inventory-capacity-cycles | Node: NB-D06 | Language: zh | Editorial revision: 2026-11-29

## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
本篇为主线核心篇 NB-D06《需求、库存与产能周期》，以 NB-D02、NB-D03、NB-D05 与 NB-E02 为前置基础，建立从买方资本开支失衡到卖方多层级阶梯传导的完整供需周期分析框架。全篇包含四个核心板块：一、短周期硬件弹性与 1.34 万亿美元表外租赁棘轮的冲突：拆解买方 47%–65% 服务器采购可在 1–2 季内压缩的表面弹性，与 MSFT（3,646.0 亿美元）、META（3,557.3 亿美元）、ORCL（2,880.0 亿美元）、AMZN（1,649.2 亿美元）、GOOGL（1,305.0 亿美元）、CRWV（355.0 亿美元）合计 13,392.5 亿美元未起租租赁及 META 非 GAAP CapEx 含融资租赁本金的口径边界。二、买方现金跑道五档分层：对照外部债市冻结且剔除客户押金与三级资产后的严苛跑道（CRWV 2.0 月、ORCL 4.6 月、AMZN 9.2 月、GOOGL 40.7 月、META 59.5–60.7 月、MSFT 内生盈余 +440.4 亿美元/年）与计入季后股权/可转债后的防守方跑道，解释为什么不同买方不会在同一季度刹车。三、卖方五层传导时滞（0–8 季）与双业务错位：绘制 L1 整机（0–2 季）、L3 存储（1–4 季，MU 81% GM / 75% OM / 约 1,340 亿美元 RPO）、L2 芯片（1–3 季营收加 2028+ 担保尾盘）、L4 光刻代工（2–4 季 OCF / 4–6 季营收）与 L5 电力设备（0–3 季预收 / 4–8 季 GAAP 收入及 48% 环评冻结）波次传导，并用 CAT（发电 +30% vs 机械去库 16 亿美元）与 CMI（动力系统 26.3% EBITDA vs 重卡订单萎缩）演示单公司内部周期错位。四、周期测量陷阱与双向证伪线：对比等权算术平均（+44.57pp 假性张力）与美元加权（+20.41pp），提醒 10-K 与 10-Q 集中度及 12 个月到期债务口径差，给出信用利差与预收流向双向证伪阈值。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-red-sugar.github.io/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-e02-msft-q1fy27",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/789019/000119312526436133/msft-20260930.htm"
      },
      "required_unit": {
        "locator": "未起租融资与经营租赁附注及现金流量表（FY27Q1，截至 2026-09-30）。",
        "scope": "核对 3,646.0 亿美元表外未起租租赁（TTM CapEx 的 2.68 倍）、Q1FY27×4 年化自由现金流盈余 440.4 亿美元及 43.9 亿美元 12 个月到期债务。",
        "purpose": "对照完全内生自足型买方在表外长期租赁承诺上的固定成本锁定特征。"
      },
      "title": "Microsoft Corporation：FY2027 Q1 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Microsoft Corporation"
      ],
      "version": "2026-11-27 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-m3-meta-10q-26q3",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1326801/000162828026066773/meta-20260930.htm"
      },
      "required_unit": {
        "locator": "承诺与或有事项附注及非 GAAP CapEx 口径调节（2026-09-30）。",
        "scope": "核对 3,557.3 亿美元表外未起租租赁（3.41 倍 TTM CapEx）、2027 年 1,214.1 亿美元不可撤销承诺，以及非 GAAP CapEx（349.1 亿）内含 9.64 亿融资租赁本金的口径边界。",
        "purpose": "防止测算现金流跑道时在非 GAAP CapEx 之上重复扣除融资租赁本金。"
      },
      "title": "Meta Platforms, Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Meta Platforms, Inc."
      ],
      "version": "2026-10-22 提交（截至 2026-09-30）；2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-m3-orcl-10q-q1fy27",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1341439/000119312526389274/orcl-20260831.htm"
      },
      "required_unit": {
        "locator": "租赁承诺附注（FY27Q2–FY29 起租）与现金流量表客户押金科目（2026-08-31）。",
        "scope": "核对 2,880.0 亿美元表外未起租租赁（3.81 倍 TTM CapEx），以及剔除 Q1 153.6 亿美元客户押金及递延后严苛现金跑道由 16.0 个月缩至 4.6 个月。",
        "purpose": "验证高扩张倍数下客户押金对现金跑道测算的双向扭曲。"
      },
      "title": "Oracle Corporation：FY2027 Q1 Form 10-Q（截至 2026-08-31）",
      "authors": [
        "Oracle Corporation"
      ],
      "version": "2026-09-11 提交（截至 2026-08-31）；2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-m3-crwv-10q-26q2",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm"
      },
      "required_unit": {
        "locator": "流动性、债务到期结构、未起租租赁与客户集中度披露（2026-06-30）。",
        "scope": "核对 355.0 亿美元未起租租赁（1.73 倍）、75.13 亿美元 12 个月到期债务（对照 XBRL 61.8 亿）、Q2 单季前三大客户集中度（36%/26%/10%）及 2.0 个月严苛跑道。",
        "purpose": "定位资本密集型算力租户在信用分层收紧时的前沿金丝雀信号。"
      },
      "title": "CoreWeave, Inc.：2026 年 Q2 Form 10-Q（截至 2026-06-30）",
      "authors": [
        "CoreWeave, Inc."
      ],
      "version": "2026-08-12 提交（截至 2026-06-30）；2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-m3-amzn-10q-26q3",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm"
      },
      "required_unit": {
        "locator": "PP&E 构成、未起租租赁、未付资本开支及采购承诺附注（2026-09-30）。",
        "scope": "核对 1,649.2 亿美元未起租租赁、1,596.4 亿美元设备采购承诺、TTM 未付 PP&E 增加 267.8 亿美元与 9.2 个月严苛现金跑道。",
        "purpose": "说明自建服务器可砍但未付 PP&E 账期与表外租约构成的硬性支付墙。"
      },
      "title": "Amazon.com, Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Amazon.com, Inc."
      ],
      "version": "2026-10-30 提交（截至 2026-09-30）；2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-m3-googl-10q-26q3",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm"
      },
      "required_unit": {
        "locator": "Note 4 未起租租赁、Note 5 股权出资承诺与权益证券组合（2026-09-30）。",
        "scope": "核对 65% 服务器与网络设备占比、1,305.0 亿美元 Note 4 租赁加 219.0 亿美元 Note 5 承诺，以及剔除 904.0 亿美元非流动权益后的 40.7 个月严苛跑道。",
        "purpose": "区分自建硬件折旧弹性、锁定期股权资产与真实流动性缓冲。"
      },
      "title": "Alphabet Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Alphabet Inc."
      ],
      "version": "2026-10-29 提交（截至 2026-09-30）；2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-d06-mu-10k-fy26",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/723125/000072312526000023/mu-20260903.htm"
      },
      "required_unit": {
        "locator": "利润表毛利率、剩余履约义务与资本开支指引（FY2026 10-K，截至 2026-09-03）。",
        "scope": "核对 L3 存储环节在 1–4 季传导时滞下的高利润峰值、约 1,340 亿美元 RPO 及 FY27 逾 500 亿美元资本开支承诺。",
        "purpose": "追踪中游存储芯片如何在高价期同步放大未来产能供给弹性。"
      },
      "title": "Micron Technology, Inc.：FY2026 Form 10-K（截至 2026-09-03）",
      "authors": [
        "Micron Technology, Inc."
      ],
      "version": "2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-d06-cmi-10q-q326",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/26172/000002617226000037/cmi-20260930.htm"
      },
      "required_unit": {
        "locator": "分部披露（Power Systems、Engine、Components、Accelera）与积压 RPO（2026-09-30）。",
        "scope": "核对动力系统 26.3% 前 9 个月 EBITDA 利润率与 81 亿美元 RPO，对照重卡周期萎缩与数据中心环保许可瓶颈。",
        "purpose": "与 CAT 共同展示单家工业企业内部多条业务线的周期反向错位。"
      },
      "title": "Cummins Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）",
      "authors": [
        "Cummins Inc."
      ],
      "version": "2026-11-28 核对 SEC EDGAR"
    },
    {
      "source_id": "nb-d06-fred-z1-nfc",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://fred.stlouisfed.org/series/BOGZ1FU104122005Q"
      },
      "required_unit": {
        "locator": "美国非金融企业公司债净发行季度序列（截至 2026-06-30）。",
        "scope": "核对 3,654.56 亿美元总净发行基数与五家核心 AI 买方 2,259.77 亿美元净发债（占比 61.8%）的挤出比例。",
        "purpose": "把微观公司资本开支周期与宏观信用市场容量限制直接对账。"
      },
      "title": "Federal Reserve / FRED（BOGZ1FU104122005Q）：美国非金融企业债券净发行",
      "authors": [
        "Board of Governors of the Federal Reserve System",
        "Federal Reserve Bank of St. Louis"
      ],
      "version": "2026-11-28 核对 FRED"
    },
    {
      "source_id": "nb-d06-fred-baa10y",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://fred.stlouisfed.org/series/BAA10Y"
      },
      "required_unit": {
        "locator": "Moody's Baa 企业债对 10 年期美国国债利差日频序列。",
        "scope": "核对 1.538% 紧利差读数与 >= 2.134% 紧缩阈值的对照基准。",
        "purpose": "建立跨周期融资窗口收紧的可观测宏观证伪边界。"
      },
      "title": "Moody's / FRED（BAA10Y）：Moody's Seasoned Baa 企业债与 10 年期国债利差",
      "authors": [
        "Moody's",
        "Federal Reserve Bank of St. Louis"
      ],
      "version": "2026-11-28 核对 FRED"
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


## Sources
- [ASML Holding N.V.：2026 年 Q3 Form 6-K（US GAAP 合并财务报表）](https://www.sec.gov/Archives/edgar/data/937966/000162828026065813/financial_statementsxusx.htm): ASML 2026 年第三季度 Form 6-K（2026-10-14 提交 SEC）：截至 2026-09-27 非流动合同负债增至 93.0 亿欧元（Q3 单季增加 57.3 亿欧元），营运资金流入占 Q3 经营现金流的 59.4%；Q3 TTM 自由现金流对利息及短期债务覆盖率升至 11.42 倍（高于 FY25 20-F 的 6.16 倍）。
- [Broadcom Inc.：FY2026 Q3 Form 10-Q（截至 2026-08-02）](https://www.sec.gov/Archives/edgar/data/1730168/000173016826000080/avgo-20260802.htm): Broadcom 2026 财年第三季度 Form 10-Q（2026-09-10 提交 SEC）：披露单一分销商占比 50%、前五大终端客户占比 55% 的客户集中度，以及 TTM 自由现金流对利息和 12 个月到期债务 7.34 倍的覆盖水平。
- [Dell Technologies Inc.：FY2027 Q2 Form 10-Q（截至 2026-07-31）](https://www.sec.gov/Archives/edgar/data/1571996/000157199626000046/dell-20260731.htm): Dell Technologies 2027 财年第二季度 Form 10-Q（2026-09-08 提交 SEC）：披露 DFS 净融资应收款 6 个月内跳升 43.1% 至 204.30 亿美元（短期 128.05 亿美元、长期 76.25 亿美元），因销售型租赁前置确认收入与利润、现金跨年回收，拖累前 6 个月经营现金流 64.04 亿美元（Q2 单季拖累 66.67 亿美元）。
- [NVIDIA Corporation：FY2027 Q2 Form 10-Q（截至 2026-07-26）](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm): NVIDIA 2027 财年第二季度 Form 10-Q（2026-08-26 提交 SEC）：披露表外担保合计 1,085 亿美元（含 1,050 亿美元 Portsmouth 担保与 35 亿美元 AI 云租赁担保）、额外云协议与第三方租赁承诺 560 亿美元、供应与产能承诺 2,790 亿美元，以及现金及等价物 224.43 亿美元加流动有价债务证券 341.43 亿美元（合计 565.86 亿美元，净现金 +232.20 亿美元）。
- [Taiwan Semiconductor Manufacturing Company Limited：2026 年 Q2 Form 6-K（合并财报与附注 20c）](https://www.sec.gov/Archives/edgar/data/1046179/000104617926000541/a2026q2consolidatedreport-.htm): TSMC 2026 年第二季度 Form 6-K（2026-08-14 提交 SEC）：Note 20c 披露截至 2026-06-30 客户产能预付款（暂收客户款）达 2,342.3 亿新台币（流动 1,418.5 亿、非流动 923.7 亿，非流动项半年翻倍以上），同时明确写明经双方同意可退回或抵扣应收账款。
- [Cummins Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/26172/000002617226000037/cmi-20260930.htm): Cummins 2026 年第三季度 Form 10-Q（2026-11-05 提交 SEC）：披露动力系统分部前 9 个月 EBITDA 利润率 26.3%、在手 RPO 81 亿美元（数据中心业务收入由 35 亿美元迈向约 50 亿美元），同时记录北美 Class 8 重卡需求放缓、Accelera 年度亏损及多州数据中心环保许可对 L5 交付时滞的约束。
- [CoreWeave, Inc.：2026-09-22 Form 8-K（2033 年可转债与融资更新）](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000432/crwv-20260917.htm): CoreWeave 2026-09-22 提交的 Form 8-K：披露 41.37 亿美元净募资规模的 2033 年可转债，展示高杠杆算力买方在 2.0 个月严苛跑道约束下如何借助资本市场融资延展至 5.0–5.1 个月防守跑道。
- [Moody's / FRED（BAA10Y）：Moody's Seasoned Baa 企业债与 10 年期国债利差](https://fred.stlouisfed.org/series/BAA10Y): Moody's Baa 级企业债对 10 年期美国国债信用利差日频指标（2026-11-28 研究中处于 1.538% 低分位），与 CoreWeave 2032 债约 15.0% 收益率形成信用分层对照，并作为触发紧缩边界（如 >= 2.134%）的观测锚点。
- [Federal Reserve / FRED（BOGZ1FU104122005Q）：美国非金融企业债券净发行](https://fred.stlouisfed.org/series/BOGZ1FU104122005Q): 美联储 Z.1 金融账户季度序列（BOGZ1FU104122005Q）：统计美国非金融企业公司债净发行总额，截至 2026-06-30 单季/滚动统计基数达 3,654.56 亿美元，用以衡量五家核心 AI 买方 2,259.77 亿美元净发债（占比 61.8%）对宏观信用市场的挤占程度。
- [Meta Platforms, Inc.：2026-10-29 Form 8-K（资本与融资补充披露）](https://www.sec.gov/Archives/edgar/data/1326801/000119312526438017/d183592d8k.htm): Meta Platforms 2026-10-29 提交的 Form 8-K：披露季后 125.0 亿美元优先股融资安排，用于对照防守方口径下买方现金流跑道（从严苛冻结口径 59.5–60.7 个月延展至 82.0–84.2 个月）与资本窗口依赖。
- [Micron Technology, Inc.：FY2026 Form 10-K（截至 2026-09-03）](https://www.sec.gov/Archives/edgar/data/723125/000072312526000023/mu-20260903.htm): Micron Technology 2026 财年 Form 10-K（2026-10-09 提交 SEC）：记录 HBM 与存储景气高峰期的高毛利率与扩产承诺，配合约 1,340 亿美元 RPO 及 FY27 超 500 亿美元资本开支计划，说明 L3 存储层在 1–4 季传导时滞下的盈利与资本开支剧烈摆动。
- [Microsoft Corporation：FY2027 Q1 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/789019/000119312526436133/msft-20260930.htm): Microsoft 2027 财年第一季报（截至 2026 年 9 月 30 日）：期末应收账款由 2026-06-30 的 80,876 回落至 62,084 M 美元，单季经营现金流因应收回款流入 +17,104 M 美元；Note 11 披露未实现收入当季新增递延 44,007、确认 50,156，验证企业级软件年末集中开票与次季回款的季节性结构。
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
    "from": "zh-demand-inventory-capacity-cycles",
    "relation": "part_of",
    "to": "topic-D",
    "reason": "主要 topic 归属"
  }
]
```

## Related entries
- [收入增长与市场预期](https://ou-liu-red-sugar.github.io/zh/notebook/revenue-growth-expectations/)
- [成本结构与经营杠杆](https://ou-liu-red-sugar.github.io/zh/notebook/cost-structure-operating-leverage/)
- [收入、回款与营运资本](https://ou-liu-red-sugar.github.io/zh/notebook/revenue-collections-working-capital/)
- [上下游分工与利润分配](https://ou-liu-red-sugar.github.io/zh/notebook/value-chain-profit-allocation/)
- [索取权桥接、Minsky 融资姿态与普通股所得](https://ou-liu-red-sugar.github.io/zh/notebook/claims-bridge-minsky-posture/)
