---
title: "原始凭证到试算平衡：记账循环与账簿链条"
description: "承接 AC-02 起步账本，走通原始凭证、明细账与总账并行过账至调整前试算平衡表的完整循环，拆解试算表配平仍藏错的五大隐形盲区与留痕更正规则，再横向对照香港、中国大陆与美国三地证据链、单据实务摩擦与台账总账管理体系。"
ac_id: "AC-03"
difficulty: "入门"
depth: "详解"
study_time: "阅读与练习 · 约 25–35 分钟"
revised: "2026-12-09"
period: "准则与法规口径截至 2026-12（含 2026-01-01 施行《增值税法》、财会〔2025〕9 号及香港 IRD 电子报税路线图）；真实案例取自 SEC 公开披露"
math: true
draft: false
---

上一篇 [AC-02](/zh/accounting/double-entry-debits-credits-coa/) 解决了单笔业务如何译成左右配平的会计分录。放到真实企业里，一个月往往发生数百上千笔收付、开票与出入库，分录只是日常账簿流水线中的一站：业务先留原始单据，再编凭证入账，随后同步分拣进明细账与总账，月末拉出调整前试算平衡表做第一道算术安检。

## 记账循环四站流水线：单据落账与总账明细咬合 {#ac-03-posting-chain}

日常记账循环好比医院的病历归档：先有化验单与处方（原始凭证），再由分诊台按时间登记当日接诊流水（记账凭证与日记账）。随后单据同时进入两处——每位病人的独立病历夹（明细分类账）和全院科室汇总表（总分类账），月底再把各科室汇总拼成一张全院核对清单（调整前试算平衡表）。下面四站图直接标出每站的任务，以及真实上市公司曾失守的环节。

<figure class="flow-figure ac-widget" id="ac-03-fig-cycle-map">
<div class="ff-head"><p class="ff-title">日常记账循环四站地图与控制锚点</p><span class="ff-sub">四站依次推进、互为制衡 · 下方红框标出真实上市公司在对应站点失守的案例</span></div>
<div class="ac-cycle-strip">
<article class="ac-cycle-node">
<div class="ac-cycle-step"><span>STATION 01</span><span>证据起点</span></div>
<h4>原始凭证<br>Source Documents</h4>
<p>合同、采购订单（PO）、商业或增值税发票、验收单、银行回单与获批工资表。无有效单据不得入账。</p>
<div class="ac-cycle-foot is-warn"><strong>失守例 · Luckin Coffee（LKNCY）</strong>：伪造银行流水与第三方收据虚构逾 3 亿美元收入，下游账簿照样配平。</div>
</article>
<article class="ac-cycle-node">
<div class="ac-cycle-step"><span>STATION 02</span><span>时间流水</span></div>
<h4>记账凭证与日记账<br>Vouchers &amp; Journals</h4>
<p>按时间顺序把单据译成 Dr / Cr 分录，编连续凭证号并附挂单据，是追溯历史修改的起点。</p>
<div class="ac-cycle-foot">云财务软件（Xero、金蝶等）在单据过审瞬间自动生成底层分录并锁定连续编号。</div>
</article>
<article class="ac-cycle-node is-accent">
<div class="ac-cycle-step"><span>STATION 03</span><span>双轨过账</span></div>
<h4>明细账 ＋ 总账<br>Sub-ledger &amp; GL</h4>
<p>过账（Posting）把时间流水按科目与对象分拣：总账管一级总额，明细账拆到各客户、供应商管账龄（Aging）。</p>
<div class="ac-cycle-foot is-warn"><strong>失守例 · Archer-Daniels-Midland（ADM）</strong>：分部间错记零影响合并总额，却扭曲 Nutrition 分部利润被迫重述。</div>
</article>
<article class="ac-cycle-node">
<div class="ac-cycle-step"><span>STATION 04</span><span>月末安检</span></div>
<h4>调整前试算平衡表<br>Unadjusted TB</h4>
<p>月末汇总全部总账科目期末余额，校验 Σ Dr ＝ Σ Cr；此刻尚未提折旧、减值与税项，留交 AC-04 调整。</p>
<div class="ac-cycle-foot is-ok"><strong>核心约束</strong>：总账统驭科目余额 ≡ 对应明细账逐户余额之和。</div>
</article>
</div>
<figcaption>复式记账只保证算术自洽，不保证业务真实或归属无误：第一站守住单据真伪，第三站守住统驭与明细咬合，第四站只完成算术安检并交棒 AC-04 期末调整。</figcaption>
</figure>

把四站放进真实资本市场，就能看清“账簿配平”与“数据可信”之间的距离。第一站失守的典型案例是 **Luckin Coffee**（LKNCY）：2019 年 4 月至 2020 年 1 月期间，公司通过搭建虚假运营数据库、伪造银行对账单与第三方收据，虚构逾 3 亿美元（约 21.2 亿元）零售收入并同步虚增逾 1.90 亿美元费用。公司最终于 2020 年 12 月向美国证券交易委员会（SEC）支付 1.80 亿美元民事和解金。[^luckin-sec]源头单据一旦造假，下游整套分录与试算表照样左右相等。

<span data-text-versions id="ac-03-text-posting-controls">如果说 LKNCY 倒在第一站的源头造假，第三站的统驭与明细咬合同样容不得松动。总账只放 1120 应收账款、2010 应付账款这类一级统驭科目，明细账则把余额拆到每家客户与供应商以追踪逾期账龄（Aging，即各笔往来款已挂账多少天），任意时点两者合计必须相等<span data-text-detail>（手工与特种日记账体制下，明细账逐笔登记而总账月末汇总过账；现代 ERP 与云端会计软件在发票或收付款过审时同步写入明细表与总账表，并保留按凭证号钻取至原始附件的追踪链）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

一旦明细或分部维度归属错位，总账总额照样纹丝不动。**Archer-Daniels-Midland**（ADM）在 2024 至 2025 年间因 Nutrition 营养业务与其他分部之间的内部交易错记，被迫重述多期财报。尽管重述对集团合并三表总额零影响，却扭曲了核心分部的真实盈利，公司于 2026 年 1 月与 SEC 达成 4,000 万美元民事和解。[^adm-restatement]

下面承接 AC-02 的香港公司首月账本：保留原 #1 至 #8 全部数字，顺延补入 #9（向第二家供应商东岸配件赊购）与 #10（向客户甲维港物流赊销，使应收明细扩展至两户，户名均为教学虚构）。在单屏里逐笔翻看，能直接看到原始单据如何过账到客户与供应商明细，并与右栏调整前试算平衡表实时咬合。

<figure class="flow-figure ac-widget" id="ac-03-fig-ledger-pipeline" data-ac-pipeline>
<div class="ff-head"><p class="ff-title">记账循环一屏联动：单据、分录、明细账与调整前试算表</p><span class="ff-sub">延续 AC-02 香港公司首月账本并顺延至 10 笔交易 · 逐笔切换观察双客户／双供应商明细与总账试算表实时咬合</span></div>
<div class="ac-pipe-bench-shell" data-pipe-shell hidden>
<div class="ac-pipe-topbar">
<div class="ac-pipe-steps" data-pipe-steps role="group" aria-label="选择过账交易步骤"></div>
<div class="ac-pipe-nav-ctrl">
<button type="button" class="ac-booklet-nav-btn" data-pipe-prev>← 上一步</button>
<button type="button" class="ac-booklet-nav-btn" data-pipe-next>下一步 →</button>
<span class="ac-pipe-counter" data-pipe-counter>已过账 10 / 10 笔</span>
</div>
</div>
<div class="ac-pipe-grid">
<div class="ac-pipe-left" data-pipe-left></div>
<div class="ac-pipe-right" data-pipe-right></div>
</div>
</div>
<div data-pipe-fallback>
<p>香港公司首月 10 笔连续交易过账与调整前试算平衡表汇总（单位：港元）：#1 股东注资 1,000,000（Dr 1010 银行存款 / Cr 3010 实收股本）；#2 现购办公设备 180,000（Dr 1600 办公设备 / Cr 1010 银行存款）；#3 向供应商甲联创硬件赊购商品 300,000（Dr 1400 库存商品 / Cr 2010 应付账款）；#4 预收客户甲维港物流咨询定金 160,000（Dr 1010 银行存款 / Cr 2210 合同负债）；#5 向客户乙启德工业售货 450,000［现收 200,000、赊销 250,000］并结转成本 210,000；#6 客户甲咨询首期验收确收 160,000（Dr 2210 合同负债 / Cr 4010 主营业务收入）；#7 偿还联创硬件货款 200,000（Dr 2010 应付账款 / Cr 1010 银行存款）；#8 付月租 40,000 并计提月薪 110,000（Dr 6010 运营及薪酬费用 150,000 / Cr 1010 银行存款 40,000 ＋ 2220 应付薪酬 110,000）；#9 向供应商乙东岸配件赊购硬件 120,000（Dr 1400 库存商品 / Cr 2010 应付账款）；#10 向客户甲维港物流赊销硬件 150,000 并结转成本 70,000（Dr 1120 应收账款 150,000 ＋ 5010 主营业务成本 70,000 / Cr 4010 主营业务收入 150,000 ＋ 1400 库存商品 70,000）。调整前试算平衡表期末余额：Debit 栏（1010 银行存款 940,000 ＋ 1120 应收账款 400,000 ＋ 1400 库存商品 140,000 ＋ 1600 办公设备 180,000 ＋ 5010 主营业务成本 280,000 ＋ 6010 运营及薪酬费用 150,000 ＝ 2,090,000）＝ Credit 栏（2010 应付账款 220,000 ＋ 2220 应付薪酬 110,000 ＋ 3010 实收股本 1,000,000 ＋ 4010 主营业务收入 760,000 ＝ 2,090,000）。明细统驭核对：应收明细（启德工业 250,000 ＋ 维港物流 150,000）＝ 400,000；应付明细（联创硬件 100,000 ＋ 东岸配件 120,000）＝ 220,000。</p>
</div>
<script type="application/json">
{
  "unit": "港元",
  "accounts": [
    {"code": "1010", "name": "银行存款", "normal": "dr"},
    {"code": "1120", "name": "应收账款", "normal": "dr", "control": "ar"},
    {"code": "1400", "name": "库存商品", "normal": "dr"},
    {"code": "1600", "name": "办公设备", "normal": "dr"},
    {"code": "2010", "name": "应付账款", "normal": "cr", "control": "ap"},
    {"code": "2210", "name": "合同负债", "normal": "cr"},
    {"code": "2220", "name": "应付薪酬", "normal": "cr"},
    {"code": "3010", "name": "实收股本", "normal": "cr"},
    {"code": "4010", "name": "主营业务收入", "normal": "cr"},
    {"code": "5010", "name": "主营业务成本", "normal": "dr"},
    {"code": "6010", "name": "运营及薪酬费用", "normal": "dr"}
  ],
  "subledgers": {
    "ar": [
      {"id": "ar_B", "name": "启德工业"},
      {"id": "ar_A", "name": "维港物流"}
    ],
    "ap": [
      {"id": "ap_A", "name": "联创硬件"},
      {"id": "ap_B", "name": "东岸配件"}
    ]
  },
  "steps": [
    {
      "short": "#1 注资",
      "voucher": "JV-001",
      "date": "1 月 2 日",
      "cashFlag": "涉及银行资金",
      "docs": ["股份配发决议", "股东电汇水单", "银行入账回单"],
      "narrative": "股东认缴并电汇 1,000,000 港元初始股本入对公账户（香港无面值股份全额记实收股本）。",
      "entries": [
        {"code": "1010", "side": "dr", "amount": 1000000},
        {"code": "3010", "side": "cr", "amount": 1000000}
      ],
      "subMoves": []
    },
    {
      "short": "#2 设备",
      "voucher": "JV-002",
      "date": "1 月 5 日",
      "cashFlag": "涉及银行资金",
      "docs": ["PO 采购订单", "商业发票 Invoice", "设备验收单", "网银回单"],
      "narrative": "电汇 180,000 港元购入服务器与办公设备（预计使用 3 年，折旧留待期末调整）。",
      "entries": [
        {"code": "1600", "side": "dr", "amount": 180000},
        {"code": "1010", "side": "cr", "amount": 180000}
      ],
      "subMoves": []
    },
    {
      "short": "#3 赊购",
      "voucher": "JV-003",
      "date": "1 月 8 日",
      "cashFlag": "非现金 · 三单匹配",
      "docs": ["PO 采购订单", "商业发票 Invoice", "仓库验收入库单"],
      "narrative": "向供应商甲（联创硬件）赊购转售硬件 300,000 港元，30 天账期，同步写入应付明细。",
      "entries": [
        {"code": "1400", "side": "dr", "amount": 300000},
        {"code": "2010", "side": "cr", "amount": 300000, "sub": "联创硬件"}
      ],
      "subMoves": [{"group": "ap", "id": "ap_A", "delta": 300000}]
    },
    {
      "short": "#4 定金",
      "voucher": "JV-004",
      "date": "1 月 12 日",
      "cashFlag": "涉及银行资金",
      "docs": ["咨询服务合同", "收款通知书", "银行入账回单"],
      "narrative": "预收客户甲（维港物流）咨询定金 160,000 港元；尚未交付履约，先挂流动负债。",
      "entries": [
        {"code": "1010", "side": "dr", "amount": 160000},
        {"code": "2210", "side": "cr", "amount": 160000, "sub": "维港物流"}
      ],
      "subMoves": []
    },
    {
      "short": "#5 赊销",
      "voucher": "JV-005",
      "date": "1 月 18 日",
      "cashFlag": "部分收现 · 复合分录",
      "docs": ["销售发票", "客户签收送货单", "出库单", "银行回单"],
      "narrative": "向客户乙（启德工业）交付商品售 450,000（现收 200,000、挂应收 250,000），结转成本 210,000。",
      "entries": [
        {"code": "1010", "side": "dr", "amount": 200000},
        {"code": "1120", "side": "dr", "amount": 250000, "sub": "启德工业"},
        {"code": "5010", "side": "dr", "amount": 210000},
        {"code": "4010", "side": "cr", "amount": 450000},
        {"code": "1400", "side": "cr", "amount": 210000}
      ],
      "subMoves": [{"group": "ar", "id": "ar_B", "delta": 250000}]
    },
    {
      "short": "#6 确收",
      "voucher": "JV-006",
      "date": "1 月 24 日",
      "cashFlag": "非现金 · 履约验收",
      "docs": ["客户签章阶段验收单", "服务交付报告"],
      "narrative": "客户甲（维港物流）签收首阶段咨询交付，冲销合同负债并确认服务收入 160,000。",
      "entries": [
        {"code": "2210", "side": "dr", "amount": 160000, "sub": "维港物流"},
        {"code": "4010", "side": "cr", "amount": 160000}
      ],
      "subMoves": []
    },
    {
      "short": "#7 还账",
      "voucher": "JV-007",
      "date": "1 月 28 日",
      "cashFlag": "涉及银行资金",
      "docs": ["付款审批单", "网银电汇回单"],
      "narrative": "网银转账偿还供应商甲（联创硬件）货款 200,000，冲减应付明细，余款 100,000 下月付。",
      "entries": [
        {"code": "2010", "side": "dr", "amount": 200000, "sub": "联创硬件"},
        {"code": "1010", "side": "cr", "amount": 200000}
      ],
      "subMoves": [{"group": "ap", "id": "ap_A", "delta": -200000}]
    },
    {
      "short": "#8 租薪",
      "voucher": "JV-008",
      "date": "1 月 31 日",
      "cashFlag": "付现＋应计复合",
      "docs": ["办公租约与收据", "银行回单", "获批月度工资表"],
      "narrative": "现付当月房租 40,000，并按工资表计提 1 月薪酬 110,000（次月 5 日发放）。",
      "entries": [
        {"code": "6010", "side": "dr", "amount": 150000},
        {"code": "1010", "side": "cr", "amount": 40000},
        {"code": "2220", "side": "cr", "amount": 110000}
      ],
      "subMoves": []
    },
    {
      "short": "#9 补货",
      "voucher": "JV-009",
      "date": "1 月 31 日",
      "cashFlag": "非现金 · 三单匹配",
      "docs": ["PO 采购订单", "商业发票 Invoice", "仓库入库单"],
      "narrative": "月末向第二家供应商（东岸配件）赊购转售硬件 120,000，应付明细增至两家共 220,000。",
      "entries": [
        {"code": "1400", "side": "dr", "amount": 120000},
        {"code": "2010", "side": "cr", "amount": 120000, "sub": "东岸配件"}
      ],
      "subMoves": [{"group": "ap", "id": "ap_B", "delta": 120000}]
    },
    {
      "short": "#10 补销",
      "voucher": "JV-010",
      "date": "1 月 31 日",
      "cashFlag": "非现金 · 赊销出库",
      "docs": ["销售发票", "客户签收送货单", "仓库出库单"],
      "narrative": "月末向客户甲（维港物流）赊销硬件 150,000（30 天账期）并结转成本 70,000；两户应收合计 400,000。",
      "entries": [
        {"code": "1120", "side": "dr", "amount": 150000, "sub": "维港物流"},
        {"code": "5010", "side": "dr", "amount": 70000},
        {"code": "4010", "side": "cr", "amount": 150000},
        {"code": "1400", "side": "cr", "amount": 70000}
      ],
      "subMoves": [{"group": "ar", "id": "ar_A", "delta": 150000}]
    }
  ]
}
</script>
<figcaption>翻至 #10 后，右栏调整前试算平衡表汇总为 Debit 2,090,000 ＝ Credit 2,090,000；左下方两张明细卡分别核平总账 1120 应收账款（400,000）与 2010 应付账款（220,000），此时尚未计提折旧、坏账与利得税。</figcaption>
</figure>

## 试算平衡表的五大隐形盲区与错账更正规则 {#ac-03-blind-spots-and-corrections}

顺着刚拉出的调整前试算平衡表往下走，月末算术安检只会出现两种结果：失衡（$\sum \text{Dr} \neq \sum \text{Cr}$）或配平。失衡通常源于单边抄写或跨系统接口错位，用“除以 2”（查单边方向贴反）与“除以 9”（查两位写反或多打／少打 0）两把尺子很快能缩小范围。更隐蔽的情形是试算表正常配平，账里却依然藏着重大错漏。

<span data-text-versions id="ac-03-text-macys">美国零售商 **Macy's**（M）在 2024 年底披露了一起持续三年的内部错报。一名负责小包裹配送费核算的员工为掩盖最初记错的一笔账，在 2021 Q4 至 2024 Q3 间连续手工录入错误应计分录（未收账单前预估挂账的费用分录）并篡改底层文档，累计少计配送费用约 **1.51 亿美元**。[^macys-sec]<span data-text-detail>（公司于 2024 年 11 月初查估为 1.32 至 1.54 亿美元，12 月独立法务调查最终锁定该数。）</span>三年间公司每一张试算平衡表都左右配平，银行与承运商结款也照常进行——配平只代表算术及格，远不代表账务正确。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure ac-widget" id="ac-03-fig-tb-triage">
<div class="ff-head"><p class="ff-title">试算平衡表诊断分流：失衡速查 vs 配平五大隐形盲区</p><span class="ff-sub">左右平行对照 · 左侧靠算术规律拦住单边抄写错误，右侧五类错账完全绕开 Σ Dr ＝ Σ Cr 校验</span></div>
<div class="ac-split-subgrid">
<article class="ac-split-card is-dr">
<header class="ac-split-head">
<h4>试算表不平 · 算术速查三步</h4>
<span class="ac-dir-chip is-dr">Σ Dr ≠ Σ Cr · 可拦截</span>
</header>
<p class="ac-split-lead">单边漏过账、手工抄表或系统导入错位会打破左右配平，按差额 Δ 特征定向排查：</p>
<ul class="ac-split-list">
<li><strong>Δ 能被 2 整除</strong>：查 Δ ÷ 2 金额是否单边贴反方向（如 40,000 本应记 Cr 却贴到 Dr，一正一反拉出 80,000 差额）。</li>
<li><strong>Δ 能被 9 整除 · 查滑位错（Slide Error）</strong>：若 Δ ÷ 9 的商像一笔具体金额，往往是多打或少打了一个 0——例如 18,000 输成 180,000，差额 162,000 除以 9 正好得原数 18,000。</li>
<li><strong>Δ 能被 9 整除 · 查数字易位（Transposition）</strong>：若 Δ ÷ 9 仅含一位非零数字，常是相邻两位写反——例如 72,000 抄成 27,000，差额 45,000 除以 9 得 5,000，直接指向万千位相差 5。</li>
<li><strong>无法被 2 或 9 整除</strong>：优先按 Δ 原数反查单边漏过账、抄错行或加总失误。</li>
</ul>
<div class="ac-split-foot">现代 ERP 已在过账前强制拦截单边不平凭证，失衡如今多见于手工汇总表或跨系统汇算接口。</div>
</article>
<article class="ac-split-card is-cr">
<header class="ac-split-head">
<h4>试算表配平 · 五大隐形盲区</h4>
<span class="ac-dir-chip is-cr">Σ Dr ＝ Σ Cr · 照样藏错</span>
</header>
<p class="ac-split-lead">以下五类错账同时作用于左右两栏（或同栏互换），总账平衡表毫无警报：</p>
<ul class="ac-split-list">
<li><strong>① 整笔遗漏（Omission）</strong>：已入库发票压抽屉未制单，资产与负债同步少计。</li>
<li><strong>② 重复入账（Duplication）</strong>：同一供应商账单扫两遍，费用与应付同步虚增。</li>
<li><strong>③ 串户或原则错记（Commission / Principle）</strong>：收款冲错客户，或把设备误记管理费用。</li>
<li><strong>④ 双向完全颠倒（Complete Reversal）</strong>：收款错记 Dr 应收 ／ Cr 银行存款，两账户各偏离 <strong>2 倍</strong>。</li>
<li><strong>⑤ 同额错记或相互抵消（Original Entry）</strong>：120,000 两边同输 210,000，或两笔错额碰巧轧平。</li>
</ul>
<div class="ac-split-foot is-warn"><strong>破局要点</strong>：凡双边同步出错都不触发配平警报，必须靠银行余额调节、明细对账与三单匹配截获。</div>
</article>
</div>
<figcaption>试算表只能挡住“左右不等”的机械错误，挡不住漏记、重记、放错抽屉或两栏同步贴反——发现后也不得删改原凭证。</figcaption>
</figure>

查出已过账的错账后，三地会计遵循同一条**留痕原则**：严禁直接删除、覆盖或涂改原凭证，必须通过新凭证留存完整**审计线索**（Audit Trail）。下面以“一张 40,000 费用账单重复入账”为例，横向对照港美主流的蓝字反向冲正与大陆惯用的红字负号冲销——两者算出的期末余额分毫不差，区别落在**本期发生额**（Turnover，当期单边累计记账总额）上。

<figure class="flow-figure ac-widget" id="ac-03-fig-correction-compare">
<div class="ff-head"><p class="ff-title">错账留痕更正法平行对照：港美反向冲正 vs 大陆红字负号</p><span class="ff-sub">以“40,000 费用赊账发票重复录两遍”为例 · 两者期末余额完全一致，但本期发生额形态不同</span></div>
<div class="ac-split-subgrid">
<article class="ac-split-card is-dr">
<header class="ac-split-head">
<h4>港美主流 · 蓝字反向冲正／重分类</h4>
<span class="ac-dir-chip is-dr">反向冲正 ／ Credit Note（冲销通知单）</span>
</header>
<p class="ac-split-lead">做一张方向相反的常规正数凭证（附注冲销原凭证号）；若仅科目放错，也可一步净额重分类（如 Dr 办公设备 ／ Cr 管理费用）。</p>
<div class="ac-split-codebox">
<span>Dr 2010 应付账款　　　　 40,000</span>
<span class="is-ind">Cr 6010 运营及薪酬费用　 40,000</span>
</div>
<div class="ac-split-foot"><strong>期末余额</strong>：费用净余 <strong>40,000</strong>（Dr）；本期累计发生额呈现 80,000 Dr 与 40,000 Cr，Xero / QuickBooks / NetSuite 普遍默认此法。</div>
</article>
<article class="ac-split-card is-cr">
<header class="ac-split-head">
<h4>中国大陆惯例 · 红字负号冲销</h4>
<span class="ac-dir-chip is-cr">同向负号 · 不放大发生额</span>
</header>
<p class="ac-split-lead">用与原错账<strong>方向相同、金额带负号</strong>（红字）的凭证直接冲回；若方向与科目都对、仅金额少记，则按差额补录同向蓝字凭证（补充登记法）。</p>
<div class="ac-split-codebox">
<span class="is-red">Dr 6010 运营及薪酬费用　 −40,000</span>
<span class="is-ind is-red">Cr 2010 应付账款　　　　 −40,000</span>
</div>
<div class="ac-split-foot"><strong>期末余额</strong>：费用净余同样为 <strong>40,000</strong>（Dr），且本月 Dr 发生额直接还原为真实 40,000，便于国内财务软件按发生额自动取数编表。</div>
</article>
</div>
<figcaption>无论采用蓝字反冲还是红字负号，都严禁后台物理删除原错误凭证，新凭证必须交叉索引原凭证编号与审批记录。</figcaption>
</figure>

下方排雷工作台承接前文的 10 笔基准账本，补入月末广告账单、补货与客户回款并埋入五类隐形错账，生成一张**表面配平**（2,260,000 ＝ 2,260,000）的疑点试算平衡表。逐项核验左侧五条线索并点击「应用更正」，可以看到净利如何从虚低的 190,000 港元一路回正至真实的 290,000 港元，而左右两栏差额自始至终保持为零（总计由 2,260,000 同步降至 2,175,000）。

<figure class="flow-figure ac-widget" id="ac-03-fig-tb-audit" data-ac-tb-audit>
<div class="ff-head"><p class="ff-title">试算平衡五大盲区排雷工作台：账面 Dr ＝ Cr，错账藏在哪里？</p><span class="ff-sub">表面试算表已配平（2,260,000 ＝ 2,260,000）· 逐项核验审计线索并应用更正分录，观察余额与净利实时回正</span></div>
<div class="ac-tba-shell" data-tba-shell hidden>
<div class="ac-tba-bar">
<div class="ac-tba-status">
<span class="ac-tba-chip is-balanced" data-tba-parity>试算校验：Σ Dr ＝ Σ Cr（配平）</span>
<span class="ac-tba-progress" data-tba-progress>已修复 0 / 5 处隐形错账</span>
</div>
<div class="ac-tba-actions">
<button type="button" class="ac-booklet-nav-btn" data-tba-fix-all>一键全部修复</button>
<button type="button" class="ac-booklet-nav-btn" data-tba-reset>重置疑点账</button>
</div>
</div>
<div class="ac-tba-grid">
<div class="ac-tba-left" data-tba-left></div>
<div class="ac-tba-right" data-tba-right></div>
</div>
</div>
<div data-tba-fallback>
<p>五大隐形错账更正汇总（疑点试算表表面配平 2,260,000 ＝ 2,260,000，表面净利 190,000 港元；全部修复后真实调整前试算表配平 2,175,000 ＝ 2,175,000，真实净利 290,000 港元）：① 整笔遗漏（漏录东岸配件 45,000 赊购发票）：更正 Dr 1400 库存商品 45,000 / Cr 2010 应付账款 45,000；② 重复入账（40,000 广告外包赊账发票录两遍）：更正 Dr 2010 应付账款 40,000 / Cr 6010 运营及薪酬费用 40,000（大陆红字同向 −40,000）；③ 科目原则错记（60,000 服务器误入运营费用）：更正 Dr 1600 办公设备 60,000 / Cr 6010 运营及薪酬费用 60,000；④ Dr / Cr 双向颠倒（收到启德工业回款 50,000 错记 Dr 应收 / Cr 银行存款，形成 2 倍 100,000 偏离）：更正 Dr 1010 银行存款 100,000 / Cr 1120 应收账款 100,000；⑤ 同额数字易位（120,000 赊购硬件两边错输 210,000，多记 90,000）：更正 Dr 2010 应付账款 90,000 / Cr 1400 库存商品 90,000。</p>
</div>
<script type="application/json">
{
  "unit": "港元",
  "accounts": [
    {"code": "1010", "name": "银行存款", "normal": "dr", "polluted": 890000},
    {"code": "1120", "name": "应收账款", "normal": "dr", "polluted": 450000},
    {"code": "1400", "name": "库存商品", "normal": "dr", "polluted": 230000},
    {"code": "1600", "name": "办公设备", "normal": "dr", "polluted": 120000},
    {"code": "2010", "name": "应付账款", "normal": "cr", "polluted": 390000},
    {"code": "2220", "name": "应付薪酬", "normal": "cr", "polluted": 110000},
    {"code": "3010", "name": "实收股本", "normal": "cr", "polluted": 1000000},
    {"code": "4010", "name": "主营业务收入", "normal": "cr", "polluted": 760000},
    {"code": "5010", "name": "主营业务成本", "normal": "dr", "polluted": 280000},
    {"code": "6010", "name": "运营及薪酬费用", "normal": "dr", "polluted": 290000}
  ],
  "errors": [
    {
      "id": "e1",
      "num": "01",
      "kind": "整笔遗漏",
      "short": "漏记 45,000 赊购发票",
      "evidence": "仓库 1 月 30 日已签收东岸配件 45,000 港元硬件入库，商业发票压在经办人抽屉未送财务，整笔未入账。",
      "wrongEntry": "账面：未生成任何凭证（资产与负债同步少计 45,000）",
      "fixEntry": "Dr 1400 库存商品 45,000 ／ Cr 2010 应付账款 45,000",
      "prcNote": "三地均直接按补录蓝字凭证入账，并补挂供应商乙明细。",
      "caughtBy": "防线：月末入库单流水断号核对 ＋ 供应商月结对账单",
      "deltas": {"1400": 45000, "2010": 45000}
    },
    {
      "id": "e2",
      "num": "02",
      "kind": "重复入账",
      "short": "40,000 广告账单录两遍",
      "evidence": "供应商发来一张 40,000 港元市场推广赊账发票，经办人邮件与纸质各提交一次，系统重复过账两张凭证。",
      "wrongEntry": "账面：重复记了两次 Dr 6010 运营费用 40,000 ／ Cr 2010 应付账款 40,000",
      "fixEntry": "Dr 2010 应付账款 40,000 ／ Cr 6010 运营及薪酬费用 40,000",
      "prcNote": "大陆软件可用红字同向冲销（Dr 6010 −40,000 ／ Cr 2010 −40,000）避免虚增本期发生额。",
      "caughtBy": "防线：ERP 发票号防重校验 ＋ 供应商对账单核对",
      "deltas": {"2010": -40000, "6010": -40000}
    },
    {
      "id": "e3",
      "num": "03",
      "kind": "原则错记",
      "short": "60,000 服务器误入费用",
      "evidence": "1 月 5 日购入的 180,000 港元 3 年期服务器中，有一台 60,000 港元主机被误归入 6010 运营费用，导致资产与当期净利双双少计 60,000。",
      "wrongEntry": "账面：将 60,000 资本性支出错记为 Dr 6010 运营费用 ／ Cr 1010 银行存款",
      "fixEntry": "Dr 1600 办公设备 60,000 ／ Cr 6010 运营及薪酬费用 60,000",
      "prcNote": "净额重分类一步调回固定资产；大陆亦可红字冲原费用再补蓝字固定资产。",
      "caughtBy": "防线：大额费用明细抽查 ＋ 固定资产卡片台账核对",
      "deltas": {"1600": 60000, "6010": -60000}
    },
    {
      "id": "e4",
      "num": "04",
      "kind": "双向颠倒",
      "short": "50,000 客户回款记反方向",
      "evidence": "1 月 28 日收到客户乙（启德工业）电汇回款 50,000 港元，制单时把 Dr 与 Cr 贴反，导致银行存款少计 100,000、应收虚高 100,000（原额 2 倍）。",
      "wrongEntry": "账面：错记成 Dr 1120 应收账款 50,000 ／ Cr 1010 银行存款 50,000",
      "fixEntry": "Dr 1010 银行存款 100,000 ／ Cr 1120 应收账款 100,000",
      "prcNote": "等价于先反冲 50,000 归零再补录正确 50,000（合计净调 2 倍 100,000）。",
      "caughtBy": "防线：银行余额调节表（AC-05）＋ 客户应收账龄对账",
      "deltas": {"1010": 100000, "1120": -100000}
    },
    {
      "id": "e5",
      "num": "05",
      "kind": "同额易位",
      "short": "120,000 赊购误输 210,000",
      "evidence": "1 月 31 日东岸配件硬件商业发票实价 120,000 港元，录入凭证时两边同时发生十万与万位数字易位，输成 210,000（两边同多记 90,000）。",
      "wrongEntry": "账面：Dr 1400 库存商品 210,000 ／ Cr 2010 应付账款 210,000",
      "fixEntry": "Dr 2010 应付账款 90,000 ／ Cr 1400 库存商品 90,000",
      "prcNote": "按多记差额 90,000 冲回；大陆软件多做红字 Dr 1400 −90,000 ／ Cr 2010 −90,000。",
      "caughtBy": "防线：三单匹配金额自动校验 ＋ 月末盘点与供应商对账",
      "deltas": {"2010": -90000, "1400": -90000}
    }
  ]
}
</script>
<figcaption>五类错账都不破坏 Σ Dr ＝ Σ Cr：疑点表内 2,260,000 表面配平，但净利实际压低了 100,000、银行存款压低了 100,000；只有依靠银行对账、明细核对与三单匹配才能逐一剥离。</figcaption>
</figure>

走完这五处排雷可以发现，算术配平只能拦住机械笔误。真正挡住漏记、重记、串户与虚假交易的，是上游的原始单据证据链，以及日常把台账、明细账与总账锁在一起的管理体系。下面两节就把这两道上游防线落到香港、中国大陆与美国三地实务里。

## 三地原始凭证证据链、电子凭证与法定保管期限 {#ac-03-three-jurisdictions-evidence}

同一笔采购或服务开支，在香港、中国大陆与美国三套体制下盯紧的证据杠杆截然不同：香港靠商业单据与银行流水自证闭环，中国大陆以数电发票与价外增值税“四流合一”为主轴，美国则靠三单匹配（Three-Way Match）与州销售税豁免证明把关。下方三列直接对照三地核心凭证、法定保管年限与 2026–2028 年电子化节点。[^hk-cap622-51c]<sup>，</sup>[^prc-accounting-law]<sup>，</sup>[^prc-efapiao]<sup>，</sup>[^prc-vat-2026]<sup>，</sup>[^prc-28-notice]<sup>，</sup>[^prc-edocs-2025]<sup>，</sup>[^us-irs-583]

<figure class="flow-figure ac-widget" id="ac-03-fig-evidence-matrix">
<div class="ff-head"><p class="ff-title">三地原始凭证证据链、保存年限与电子化新规平行对照</p><span class="ff-sub">按证据组合、法定保存时钟与 2026–2028 电子化节点三行平行对齐（口径截至 2026-12）</span></div>
<div class="ac-ev-grid">
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>香港 · HKFRS / Cap. 622</h4>
<span class="ac-dir-chip is-dr">商业证据链闭环</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">核心原始凭证组合</span>
<p>无增值税发票；凭 <strong>合同／PO ＋ 商业发票 ＋ 签收／物流单 ＋ 银行回单 ＋ 审批记录</strong> 闭环印证。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">法定保存年限与起算</span>
<p><strong>至少 7 年</strong>双时钟：Cap. 622 自财年终结日起算，Cap. 112 自交易完成日起算，取较晚日；存境外须每 6 个月送回账目。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">电子化动态与高危坑</span>
<p>IRD 自 <strong>2025/26 课税年度起</strong>对大型跨国集团（营收 ≥ 7.5 亿欧元）强制电子报税与 <strong>iXBRL</strong>（机读财报格式），2030 年全面铺开；切忌仅留单张发票无流水验收。</p>
</div>
</article>
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>中国大陆 · PRC CAS / 增值税法</h4>
<span class="ac-dir-chip is-cr">数电票 ＋ 四流合一</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">核心原始凭证组合</span>
<p><strong>数电发票（专／普票）＋ 合同 ＋ 物流验收单 ＋ 银行回单</strong>四流合一；一般纳税人专票分拆价外进项税（2221）抵扣。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">法定保存年限与起算</span>
<p>依第 79 号令，凭证、总账与明细账保存 <strong>30 年</strong>（年报永久，月／季报 10 年）；合规电子会计档案免打印。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">电子化动态与高危坑</span>
<p><strong>2026-01-01</strong>《增值税法》施行；财会〔2025〕9 号推广 9 类 <strong>XML / XBRL</strong> 结构化电子凭证（软件最晚 <strong>2028-01-01</strong> 适配）；汇算清缴前缺合规凭证不得税前扣除。</p>
</div>
</article>
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>美国 · US GAAP / IRC § 6001</h4>
<span class="ac-dir-chip is-flip">三单匹配 ＋ 州销售税</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">核心原始凭证组合</span>
<p>采购严守 <strong>PO ＋ 供应商账单 ＋ 收货单</strong> 三单匹配；无联邦增值税，批发免税销售须留州<strong>转售豁免证（Resale Certificate）</strong>。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">法定保存年限与起算</span>
<p>依 IRS Pub. 583 按风险分档：一般 <strong>3 年</strong>、雇佣税 <strong>4 年</strong>、漏报超 25% <strong>6 年</strong>、坏账与 SOX 底稿 <strong>7 年</strong>；资产单据存至处置追诉期满。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">电子化动态与高危坑</span>
<p>电子账须符 <strong>Rev. Proc. 98-25</strong> 机读线索规范；跨州触及经济连结（Economic Nexus）门槛而缺客户转售豁免证，稽查时卖方须自补州销售税。</p>
</div>
</article>
</div>
<figcaption>三地同守“可验证、可追溯、不可篡改”底线，但发力点不同：香港重商业闭环，大陆重数电发票与 30 年电子归档，美国重三单匹配与州销售税豁免证据。</figcaption>
</figure>

<span data-text-versions id="ac-03-text-juris-nuances">跨法域运作时，最容易踩空的三条细则落在档案期限、电子原件和机读线索上。香港销毁旧档必须同时越过公司法（财年终结日起 7 年）与税法（交易完成日起 7 年）的较晚到期日。大陆取得数电票与电子回单后，若丢弃原始结构化电文只留纸质打印件，会破坏电子签章验真效力。美国电子账务即便留有纸质汇总表，只要软件在追诉期内还原不出机读明细线索，照样通不过税务检查。<span data-text-detail> 具体补充条款：香港依 Cap. 622 ss. 373/374/377 与 Cap. 112 s. 51C，账簿若存境外须至少每 6 个月送回账目至香港。中国大陆依 2024 修订《会计法》第 14 条、财会〔2020〕6 号与 DA/T 94-2022，须完整留存原始 XML / OFD（国家标准版式电子文件）而非纸质扫描件。美国另依 Rev. Proc. 97-22 规范纸质单据电子化扫描影像，州转售豁免证通常须留存 3–7 年。</span><button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

真实执行中，原始单据很少按理想节奏齐备：供应商拒开票或走逃失联、稀缺作坊“要票就不做”、货已入库发票跨月未到、向个人零星采购无票，以及私卡垫付公费，都是每天撞见的硬摩擦。处理所有单据缺口前先守住一条底线——**会计入账按权责发生制看经济实质，不得因未拿到发票就拒绝记账或把真实负债藏到表外**。缺票真正影响的是税务扣除、采购税后比价与审计替代证据链。切换下方五类高频困境，直接对照三地最新实务解法。[^prc-2026-10]<sup>，</sup>[^us-w9-cohan]

<figure class="flow-figure ac-widget" id="ac-03-fig-doc-frictions" data-ac-tabs>
<div class="ff-head"><p class="ff-title">实务执行高频摩擦排查：拒开票、要票不做、暂估、个人无票与私卡垫付</p><span class="ff-sub">切换五类真实摩擦场景 · 先定会计入账底线与税后比价，再按三地 2026 年现行法规核对破局与救济路径</span></div>
<div class="ac-tablist is-compact" role="tablist" aria-label="选择实务单据执行困境">
<button type="button" class="ac-tab" role="tab" id="ac03-fr-tab-1" aria-selected="true" focusgroupstart>01 拒开票／失联</button>
<button type="button" class="ac-tab" role="tab" id="ac03-fr-tab-2" aria-selected="false">02 要票就不做</button>
<button type="button" class="ac-tab" role="tab" id="ac03-fr-tab-3" aria-selected="false">03 货到票未到</button>
<button type="button" class="ac-tab" role="tab" id="ac03-fr-tab-4" aria-selected="false">04 零星／海外无票</button>
<button type="button" class="ac-tab" role="tab" id="ac03-fr-tab-5" aria-selected="false">05 私卡与代付</button>
</div>
<div class="ac-panels">
<div class="ac-panel" role="tabpanel" aria-labelledby="ac03-fr-tab-1" tabindex="0">
<div class="ac-panel-inner">
<p class="ac-friction-banner"><strong>会计底线</strong>：货已验收或服务已交付时，无论对方开不开票，先按合同价如实入账（Dr 存货或费用 ／ Cr 应付或银行存款）；严禁无票不记账，更不得买假票顶账。</p>
<div class="ac-ev-grid">
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>香港 · 保留意见与 82A 链条</h4>
<span class="ac-dir-chip is-dr">Cap. 112 s. 16(1) / 82A</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">为什么不能只靠流水？</span>
<p>银行回单只证明付过钱，无法证明属业务开支而非私费或资本支出；大额缺票常引致<strong>保留意见</strong>。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">重建替代证据链</span>
<p>留存书面催票记录（构成 s. 51C 合理辩解），并用<strong>合同报价 ＋ 提单验收 ＋ 邮件沟通 ＋ 水单与审批</strong>重建闭环。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">一线稽查教训</span>
<p>重大保留意见是 IRD 启动<strong>实地审核</strong>的高危信号，无证成本被剔除后依第 82A 条最高罚<strong>少征税款 3 倍</strong>。</p>
</div>
</article>
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>中国大陆 · 正常户 vs 非正常户</h4>
<span class="ac-dir-chip is-cr">28 号公告 ＋ 民法典 599 条</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">正常户不适用第 14 条</span>
<p>28 号公告第 14 条仅救济对方<strong>注销、吊销或非正常户</strong>；供应商仍属正常户却拒开时，直接替代扣除会被稽查剔除。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">正常户拒开三招</span>
<p>① 合同写死“见票付款”扣尾款；② 携合同、非现金流水与沟通记录打 <strong>12366 举报</strong>；③ 依《民法典》第 599 条诉请开票或赔税损。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">非正常户与 5 年追补</span>
<p>非正常户凭<strong>原因证明 ＋ 合同 ＋ 非现金付款凭证 ＋ 入库单</strong>扣除；未取票先调增，<strong>5 年内追补</strong>（稽查告知后 <strong>60 日内</strong>补齐）。</p>
</div>
</article>
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>美国 · 付款筹码与稽查现实</h4>
<span class="ac-dir-chip is-flip">IRC § 3406 / § 274(d)</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">见 W-9 再放款</span>
<p>2026 年起付独立服务商满 <strong>2,000 美元</strong>须报 1099-NEC；拒交 W-9 须扣 <strong>24% 备用预扣税</strong>。美企铁律是“未收 W-9 不放款”。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">已付款后的稽查现实</span>
<p>已付款而对方失联时，留存转账、合同与邮件通常仍可保住商业费用扣除，风险主要转向漏报 1099 行政罚金。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">Cohan 规则边界</span>
<p>Cohan 判例仅允许真实遗失小票时旁证推估；差旅、餐饮、车辆与礼品受 <strong>IRC § 274(d)</strong> 约束，<strong>不得估算</strong>。</p>
</div>
</article>
</div>
</div>
</div>
<div class="ac-panel" role="tabpanel" aria-labelledby="ac03-fr-tab-2" hidden="until-found">
<div class="ac-panel-inner">
<p class="ac-friction-banner"><strong>商业现实与底线</strong>：对稀缺小作坊威胁举报只会令对方停工。破局顺序是<strong>先算税后比价，再靠补小额税点或换合规通道化解，实在无可替代则“账照记、税照调、绝不买假票”</strong>。</p>
<div class="ac-ev-grid">
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>先算真实账 · 无票未必便宜</h4>
<span class="ac-dir-chip is-dr">税后现金流比价</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">表面省 13%，实际多掏约 2.6 万</span>
<p>一般纳税人（25% 所得税）对比“含 13% 专票 <strong>113,000</strong>”与“无票 <strong>100,000</strong>”：少抵 13,000 进项（加约 1,560 附加税），再多交 <strong>25,000 所得税</strong>。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">盈亏平衡折扣线</span>
<p>全税种算清后，100,000 无票税后流出反比 113,000 专票<strong>高 25,000–26,170 元</strong>；对方不降到不含税价 7.5 折以下，买方是在倒贴。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">小规模补税点更划算</span>
<p>2026–2027 年小规模征收率继续减按 <strong>1%</strong>（季 30 万内免增值税）；花 1,000–3,000 补税点换票，远低于 5%–25% 所得税代价。</p>
</div>
</article>
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>谈判与通道破局 · 三地实操</h4>
<span class="ac-dir-chip is-cr">正和博弈换合规</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">大陆：补税点 ／ 平台下单</span>
<p>主动<strong>加价 1%–3%</strong> 承担小作坊开票税负，或请自然人线上代开数电票；高频零散件改走含票采购或灵活用工平台。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">美国：公司卡走 1099-K</span>
<p>个体师傅拒交 W-9 时，改用<strong>公司卡或 Stripe／PayPal 商业通道</strong>付款——依 <strong>IRC § 6050W</strong> 由通道报 1099-K，买方免报 1099-NEC。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">香港：邮件确认 ＋ 对公电汇</span>
<p>对方不出正式 Invoice 时，要求在邮件中载明品名、金额与收款户，走<strong>对公电汇</strong>配物流验收单，大幅降低保留意见风险。</p>
</div>
</article>
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>无可替代时 · 诚实调增红线</h4>
<span class="ac-dir-chip is-flip">账照记 · 税照调</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">第一步：财务与管理账如实记</span>
<p>全城独一份且加税点也绝不开票时，仍须按权责发生制记入成本费用，保住真实毛利与项目盈亏。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">第二步：多交的税算进比价</span>
<p>大陆汇算清缴老实<strong>纳税调增</strong>，香港提前评估是否调作不可扣税项；只要“无票价＋税负”仍更低，就堂堂正正买工期。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">高压红线</span>
<p><strong>严禁买假票或用餐票、油票顶账</strong>——老实调增只是商业成本，虚开发票则直接升级为税务违法与刑事风险。</p>
</div>
</article>
</div>
</div>
</div>
<div class="ac-panel" role="tabpanel" aria-labelledby="ac03-fr-tab-3" hidden="until-found">
<div class="ac-panel-inner">
<p class="ac-friction-banner"><strong>会计底线</strong>：月末货物已验收入库但发票未到时，必须按合同价或 PO 价<strong>暂估入账</strong>（Dr 存货 ／ Cr 应付—暂估），防止出库形成负库存并漏记负债。</p>
<div class="ac-ev-grid">
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>香港 · GRNI 暂估核销</h4>
<span class="ac-dir-chip is-dr">收货未开票负债</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">入库暂估动作</span>
<p>凭签收单与 PO 计提 <strong>GRNI（货到未开票暂估负债）</strong>，同步确认存货资产。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">次月到票核销</span>
<p>收到商业发票后 Dr 冲销 GRNI ／ Cr 正式应付账款；细微价差调整存货或 COGS。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">审计重点</span>
<p>年审必抽结账日前后 5–10 天收货单做截止测试（Cutoff Test），防止把今年入库压到明年入账。</p>
</div>
</article>
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>中国大陆 · 不含税暂估与冲回</h4>
<span class="ac-dir-chip is-cr">禁提前挂进项税</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">入库暂估动作</span>
<p>按不含税价记 Dr 1405 库存商品 ／ Cr 2202 应付—暂估；<strong>取得数电专票前严禁提前挂 2221 进项税</strong>。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">次月到票核销</span>
<p>次月初红字冲回暂估，待专票勾选确认抵扣后再按不含税价与 2221 进项税蓝字正式入账。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">跨年死线</span>
<p>12 月暂估至次年 <strong>5 月 31 日汇算清缴前</strong>仍未取票的须先调增，日后 5 年内补票再追补扣除。</p>
</div>
</article>
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>美国 · ERP GR/IR 清算</h4>
<span class="ac-dir-chip is-flip">Three-Way Match</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">入库暂估动作</span>
<p>扫码入库瞬间系统自动 Dr Inventory ／ Cr <strong>GR/IR Clearing（收货开票中转负债）</strong>，实时对齐实物与总账。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">次月到票核销</span>
<p>账单通过三单匹配后自动 Dr 清零 GR/IR ／ Cr Accounts Payable，价差转采购差异科目。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">高危排查点</span>
<p>挂账超 60–90 天未清零的 GR/IR 余额是红旗，常藏着供应商漏开票、重复收货或虚假库存。</p>
</div>
</article>
</div>
</div>
</div>
<div class="ac-panel" role="tabpanel" aria-labelledby="ac03-fr-tab-4" hidden="until-found">
<div class="ac-panel-inner">
<p class="ac-friction-banner"><strong>会计底线</strong>：个人零星劳务或境外云服务（SaaS）常无本地税控发票，按实入账并留存对应替代凭证，绝不拿餐票顶替。</p>
<div class="ac-ev-grid">
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>香港 · 境外账单与小票</h4>
<span class="ac-dir-chip is-dr">无票种壁垒</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">境外 SaaS 与采购</span>
<p>境外英文账单配公司卡月结单或电汇水单，即可直接入账并税前扣除。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">本地零星支出</span>
<p>留存机打收据或签字收条（含日期、事由、金额与审批签字）；零用金（Petty Cash）定期汇总入账。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">境外服务提醒</span>
<p>向非香港居民支付境内服务费或特许权使用费（Royalties），须另查是否触发预提利得税申报。</p>
</div>
</article>
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>中国大陆 · 2026 千元起征点</h4>
<span class="ac-dir-chip is-cr">2026 年第 10 号公告</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">自然人零星（2026 新标）</span>
<p>2026-01-01 起按次起征点升至<strong>每次（日）1,000 元</strong>；付未登记个人不超千元，凭身份证号收据＋审批单即可扣除。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">超千元与境外支出</span>
<p>超 1,000 元须由个人线上代开发票；境外采购凭合同＋境外 Invoice＋付汇水单入账（境内消费服务另查增值税代扣）。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">稽查红线</span>
<p>严禁把大额采购或长期劳务人为拆成多张低于千元收据；已登记个体户或企业不适用千元免票。</p>
</div>
</article>
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>美国 · W-8 与 1099-NEC</h4>
<span class="ac-dir-chip is-flip">2026 年 2,000 美元线</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">海外供应商／SaaS</span>
<p>境外云账单配对公扣款直接入账；付海外劳务费前须收 <strong>Form W-8BEN / W-8BEN-E</strong> 防 30% 预扣争议。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">本土独立承包商</span>
<p>2026 年起年累计付满 <strong>2,000 美元</strong>（旧标准 600 美元）须报 Form 1099-NEC，付款前须先收 W-9。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">小额差旅留痕</span>
<p>IRS 对非住宿类单笔低于 75 美元差旅放宽纸质小票，但仍须保留同期行程、金额与商业事由日志。</p>
</div>
</article>
</div>
</div>
</div>
<div class="ac-panel" role="tabpanel" aria-labelledby="ac03-fr-tab-5" hidden="until-found">
<div class="ac-panel-inner">
<p class="ac-friction-banner"><strong>会计底线</strong>：个人或关联方垫付公费，须先经报销或往来科目记入费用与负债（Dr 费用 ／ Cr 应付报销或股东往来），再由对公户原额清偿。</p>
<div class="ac-ev-grid">
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>香港 · 董事／员工往来清账</h4>
<span class="ac-dir-chip is-dr">守住主体边界</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">垫付报销链路</span>
<p>填报销单附原始票据与个人卡截屏，记 Dr 费用 ／ Cr 应付董事款或应付报销，再由对公户按实归还。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">第三方代收代付</span>
<p>关联方或客户指定第三方收付款的，须留存各方签字的书面代付指示函以通过银行 AML 与审计核查。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">往来方向红线</span>
<p>公司欠董事款（Cr）合规无碍；反过来董事占款（Dr 应收董事款）会触发 Cap. 622 第 11 部限制与 s. 383 强制披露。</p>
</div>
</article>
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>中国大陆 · 报销与三方协议</h4>
<span class="ac-dir-chip is-cr">防“四流”断裂</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">员工小额垫付</span>
<p>差旅与紧急垫付须开<strong>公司全称与税号抬头</strong>数电票，附支付记录与审批单，经 2241 其他应付款对公打款归还。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">大额三方代付</span>
<p>大额货款忌由个人卡或非合同方付款；确需三方代付的须补签<strong>三方委托付款协议</strong>证明债权债务闭环。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">私卡公用风险</span>
<p>长期用股东个人户收付货款极易触发银行可疑交易预警与税务核查，进项抵扣亦可能被质疑“资金与发票不符”。</p>
</div>
</article>
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>美国 · 实报实销计划</h4>
<span class="ac-dir-chip is-flip">Accountable Plan</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">报销合规三要件</span>
<p>依 IRS Accountable Plan，须同时满足<strong>商业目的、合理期限交凭据、多领退还</strong>，报销款才免计入员工 W-2 应税工资。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">大额采购与法人隔离</span>
<p>大额采购应走公司 AP 流程；股东频繁私卡垫付又拿对公户刷私费，诉讼中易触发“刺破公司面纱”风险。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">无凭据补贴后果</span>
<p>报销须同时留存消费小票与审批记录；发给员工的无凭据固定补贴须并入薪酬代扣工资税。</p>
</div>
</article>
</div>
</div>
</div>
</div>
<figcaption>实务里没有“没发票就不入账”的捷径：先按权责发生制如实记账保护报表完整，再按法域补建替代证据、执行纳税调增或预扣税来守住税务与审计底线。</figcaption>
</figure>

## 台账与总账的搭建和管理体系 {#ac-03-ledger-architecture-management}

单据摩擦处理得再细致，如果业务自己记一套 Excel、财务另按发票做总账，月底还是会断链——成长型公司最常栽的跟头正是“**业务台账与财务总账两张皮**”。拖上半年，两边应收、库存和利润完全对不上，换代账时连客户期初欠款明细都拿不出来。要让账簿长期不烂尾，必须把**业务台账、明细分类账与总分类账**搭成三层咬合闭环，并守住软件最高权限与月结锁期纪律。

<figure class="flow-figure ac-widget" id="ac-03-fig-ledger-system" data-ac-tabs>
<div class="ff-head"><p class="ff-title">台账与总账实战搭建蓝图：三层架构、系统选型与月结锁期治理</p><span class="ff-sub">切换三张蓝图 · 明确五张必建业务台账、三地云端软件避坑点与日／月关账交接防线</span></div>
<div class="ac-tablist is-compact" role="tablist" aria-label="选择台账与总账管理维度">
<button type="button" class="ac-tab" role="tab" id="ac03-sys-tab-1" aria-selected="true" focusgroupstart>01 五张台账与总账咬合</button>
<button type="button" class="ac-tab" role="tab" id="ac03-sys-tab-2" aria-selected="false">02 三地系统选型与交接坑</button>
<button type="button" class="ac-tab" role="tab" id="ac03-sys-tab-3" aria-selected="false">03 日常归档、月结锁期与权限</button>
</div>
<div class="ac-panels">
<div class="ac-panel" role="tabpanel" aria-labelledby="ac03-sys-tab-1" tabindex="0">
<div class="ac-panel-inner">
<p class="ac-friction-banner"><strong>架构原则</strong>：业务台账追单据与实物、不强求复式；总账只放精简一级统驭科目、严守复式平衡；两层靠<strong>明细账、维度标签与月末四条核对线</strong>咬合，不拿手工 Excel 当总账。</p>
<div class="ac-ev-grid">
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>第一层 · 五张必建业务台账</h4>
<span class="ac-dir-chip is-dr">业务／出纳维护</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">① 合同订单 ＋ ② 资金流水</span>
<p><strong>合同台账</strong>记签约额、交付节点与收付款条件；<strong>资金台账</strong>逐笔登记银行收付对应合同号与齐单状态。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">③ 进销存 ＋ ④ 资产卡片</span>
<p><strong>库存台账</strong>按料号记出入库与批次结存；<strong>固定资产卡片</strong>记原值、保管人与折旧年限，防止设备“买完失踪”。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">⑤ 发票与税务凭证台账</span>
<p>大陆盯数电票抵扣与无票清单；香港盯商业发票与离岸证据包；美国盯 W-9 / W-8 与豁免证到期日。</p>
</div>
</article>
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>第二层 · 明细账与维度承接</h4>
<span class="ac-dir-chip is-cr">财务软件自动挂载</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">往来明细（AR / AP 账龄）</span>
<p>客户应收、供应商应付、报销与股东往来一律挂明细账，按 30 / 60 / 90 天追踪账龄，不混成一锅糊涂账。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">管理维度（Dimensions）</span>
<p>部门、产品线、项目与地区交给软件维度标签切管理损益，保持总账一级科目表稳定精简。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">两张皮的常见病灶</span>
<p>业务按发货收款记 Excel，财务只按发票记总账，再把说不清的流水塞进“其他应收／应付”凑平，半年必然脱节。</p>
</div>
</article>
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>第三层 · 月末四条核对线</h4>
<span class="ac-dir-chip is-flip">台账 ≡ 明细 ≡ 总账</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">资金与往来双核平</span>
<p><strong>资金台账 ≡ 银行月结单 ≡ 总账银行存款</strong>（差额出调节表）；<strong>往来明细合计 ≡ 总账应收／应付</strong>，逐月清反向余额。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">实物与长期资产双核平</span>
<p><strong>仓库库存台账 ≡ 抽盘实物 ≡ 总账库存商品</strong>；<strong>资产卡片原值合计 ≡ 总账固定资产</strong>，采购报废同步更新。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">总账唯一真源原则</span>
<p>禁止绕开明细账直接对统驭总账做无往来对象的手工调账；四条核对线任一条不平不得关账出表。</p>
</div>
</article>
</div>
</div>
</div>
<div class="ac-panel" role="tabpanel" aria-labelledby="ac03-sys-tab-2" hidden="until-found">
<div class="ac-panel-inner">
<p class="ac-friction-banner"><strong>选型与交接底线</strong>：起步选轻量化云财务软件直连银行与单据，成长再接 ERP；<strong>无论是否外包代账，云端账套最高权限与凭证云盘必须归公司掌控</strong>。</p>
<div class="ac-ev-grid">
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>香港 · 拒做年底突击补账</h4>
<span class="ac-dir-chip is-dr">Xero / QBO ＋ 月度核对</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">主流软件组合</span>
<p>中小港企多选 <strong>Xero</strong> 或 <strong>QuickBooks Online</strong>，接银行流水同步（Bank Feed）配 Dext / Hubdoc 抓单，设好港币多币种并清理默认 GST/VAT 税码。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">年底补账硬伤</span>
<p>拖到年底补账易漏银行手续费与汇率、丢离岸证据，更常把说不清的公私流水一股脑塞进<strong>董事往来账（DCA）</strong>引致核数质询。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">账套权属红线</span>
<p>用公司邮箱注册持有<strong>主管理员（Subscriber）</strong>权限，只给代账授<strong>顾问（Advisor）</strong>权限；换代账须同步交接试算表、账龄与资产清单。</p>
</div>
</article>
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>中国大陆 · 业财直连与交接</h4>
<span class="ac-dir-chip is-cr">金蝶／用友 ＋ 电子凭证标准</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">分阶段选型</span>
<p>小微起步选金蝶云星辰、畅捷通好会计等（直连数电票池，留意 <strong>2028-01-01 前</strong>适配财会〔2025〕9 号标准）；多仓制造升级云星空或 YonSuite。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">代账转自建交接清单</span>
<p>须书面签收<strong>含版本号的完整备份账套、逐月对账单、客商账龄明细、存货资产清单、历年汇算报告与税局权限</strong>。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">清旧账再建期初</span>
<p>建新账前先核银行、对往来、盘实物，书面切割历史代账责任，切勿闭眼继承陈年“其他应收／应付”烂账。</p>
</div>
</article>
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>美国 · 付款前置与系统演进</h4>
<span class="ac-dir-chip is-flip">QBO / NetSuite ＋ AP 控制</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">起步与成长工具链</span>
<p>初创用 <strong>QuickBooks Online</strong> 配 <strong>Ramp / Bill.com</strong> 管报销、公司卡与应付审批；多实体或拟审计升级 <strong>Oracle NetSuite</strong>。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">系统前置风控</span>
<p>在供应商准入流把 <strong>W-9 / W-8 与收款信息</strong>设为必填门槛，未齐自动锁死付款按钮，把付后追票僵局挡在付款前。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">机读档案留存</span>
<p>更换或退订 SaaS 前须导出完整机读总账明细、凭证附件与试算表归档，满足 <strong>Rev. Proc. 98-25</strong> 追诉期要求。</p>
</div>
</article>
</div>
</div>
</div>
<div class="ac-panel" role="tabpanel" aria-labelledby="ac03-sys-tab-3" hidden="until-found">
<div class="ac-panel-inner">
<p class="ac-friction-banner"><strong>运维纪律</strong>：用<strong>单据上云、次月 5–10 日月结锁期、最小职责分离</strong>三条硬机制，就能拦住中小企业八成以上的账务失控。</p>
<div class="ac-ev-grid">
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>日／周节奏 · 单据不落地</h4>
<span class="ac-dir-chip is-dr">防止碎片散落微信</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">统一电子命名入库</span>
<p>自有云盘按年月建档，按 <strong>YYYYMMDD-单据类型-对手方-金额</strong> 命名并与凭证号挂钩，避免单据散落在个人聊天记录里。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">付款前最后一道闸</span>
<p>打款前核三项：审批齐全、开票条款或 W-9 落实、收款户名与合同主体一致，把拒票与私卡代付挡在付款前。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">出纳日清周核</span>
<p>银行日记账至少每周核对网银流水一次，即时补录手续费与利息，杜绝月末积压数百笔找不到出处。</p>
</div>
</article>
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>月末节奏 · 5–10 日月结锁期</h4>
<span class="ac-dir-chip is-cr">Period Lock 硬锁账期</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">标准月结五步</span>
<p>① 编银行调节表；② 核平 AR/AP、库存与资产卡片；③ 补暂估、预提与折旧（详接 AC-04）；④ 审试算表异常余额；⑤ 出管理月报。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">强制锁期留痕</span>
<p>月报定稿即开启<strong>锁期（Period Lock）</strong>；锁期后发现旧月错账，须在新账期做更正分录留痕，严禁无审批偷改历史月。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">不锁期的代价</span>
<p>不锁期会导致“今天看 3 月赚 20 万、下月再看悄悄变成 14 万”，直接摧毁管理层信任并成倍拉长年审排查。</p>
</div>
</article>
<article class="ac-ev-col">
<header class="ac-ev-head">
<h4>最小职责分离与归档备份</h4>
<span class="ac-dir-chip is-flip">低成本防内控盲区</span>
</header>
<div class="ac-ev-block">
<span class="ac-ev-label">小团队三条底线</span>
<p>即便仅 2 人或“出纳＋外包”：① <strong>制单 ≠ 审核</strong>；② <strong>管钱不兼管总账与银行调节</strong>；③ 网银经办录入＋管理层双签复核。</p>
</div>
<div class="ac-ev-block">
<span class="ac-ev-label">权限分层与异地备份</span>
<p>业务仅开放台账或只读报表，总账过账与锁期归财务负责人；每月异地加密备份账套与电子单据，对齐 7 年／30 年保存钟。</p>
</div>
<div class="ac-ev-block is-warn">
<span class="ac-ev-label">进阶延伸</span>
<p>规模扩大后升级为 COSO 内控五要素、系统权限日志与跨科目异常监控，详见卷四 <strong>AC-15</strong>。</p>
</div>
</article>
</div>
</div>
</div>
</div>
<figcaption>账簿体系长期运转顺畅依赖三个支点：五张台账分工清晰、总账最高权限始终归公司掌控，以及月末拉齐四条核对线后强制锁期。</figcaption>
</figure>

把单据留证、日常台账、双轨过账与试算排雷串成闭环之后，整个日常记账循环就立住了。

## 基础练习与真实案例演练 {#ac-03-exercises}

下面三道练习结合 M、LKNCY、ADM 与 **Kweichow Moutai**（600519.SH）等真实案例分级演练：第一道做 6 组账簿与试算诊断，第二道亲手落印过账、暂估与错账更正分录，第三道完整走通 10 笔中国大陆一般纳税人含增值税过账并对照香港口径。前两道支持在香港（HKICPA / ACCA）、中国大陆（CPA）与美国（US CPA FAR）三考区间切换，按需挑选一个最关注的法域练熟即可，其余两地可随时切标签对照。

<div class="ac-problem ac-widget" id="ac-03-ex-diag" data-ac-coa-sim>
<div class="ac-ex-head"><span class="ac-ex-tag">01 · 三法域真题 × 真实案例互动诊断（6 题 × 3 考区）</span><span class="ac-ex-source">HKICPA / ACCA · 中国大陆 CPA · US CPA (FAR) · 结合 M、LKNCY、ADM 真例</span></div>
<p class="ac-ex-prompt">先在顶部选定考区，再按题号逐题作答，核对试算失衡、统驭明细、配平盲区、截止暂估、凭证摩擦与留痕更正六组核心考点。</p>
<div class="ac-sim-shell" data-sim-shell hidden>
<div class="ac-sim-juris-bar" data-sim-juris hidden></div>
<div class="ac-sim-bar">
<div class="ac-sim-nav" data-sim-nav role="group" aria-label="选择三法域账簿与试算诊断考题"></div>
<div class="ac-sim-progress" data-sim-progress>已完成 0 / 6</div>
</div>
<div class="ac-sim-prompt" data-sim-prompt></div>
<fieldset class="ac-sim-choices" data-sim-choices>
<legend class="ac-sr-only">选择该考题的正确判断</legend>
</fieldset>
<div class="ac-sim-result" data-sim-result aria-live="polite">
<p class="ac-sim-placeholder">先在顶部切换考区，再选定上方判断，即刻查看考点拆解、陷阱提示与三地准则平行对照。</p>
</div>
</div>
<div data-sim-fallback>
<p>三法域真题 × 真实案例 6 组核心考点速查（共 18 组改编）：① <strong>失衡与暂记</strong>：香港 ACCA 暂记账户 Dr 24,000 源于 12,000 付应付错贴 Cr 栏，更正后暂记归零且不改利润，另补漏记 30,000 赊销后净利由 200,000 升至 230,000；大陆 CPA 试算 Dr 高出 54,000 源自应付 82,000 错抄 Cr 28,000（易位差 54,000），而 27,000 折旧双向颠倒不打破配平；美国 FAR Cr 高出 72,000 源自 36,000 折旧单边贴进 Cr 栏。② <strong>统驭与分部</strong>：香港 ACCA 应收统驭 400,000 减日记账多加 10,000 得 390,000，与客户明细 398,000 减漏记 8,000 Credit Note（冲销通知单）核平于 390,000；大陆 CPA 应收总账 1,200,000 含客户乙 Cr 150,000 预收，编报须重分类列报应收 1,350,000 与合同负债 150,000；美国 FAR ADM（2026 年 1 月 4,000 万美元 SEC 和解）合并抵销零影响仍构成重大错报，因扭曲 Nutrition 分部利润率。③ <strong>配平藏错</strong>：香港 80,000 收款双向颠倒使试算配平但两账户各偏离 160,000（2 倍）；大陆审计对照 LKNCY 伪造源头收据与对账单，须靠绕过公司的独立银行／支付函证与终端直连截断；美国 FAR 对照 Macy's（M）三年少计 1.51 亿美元配送费却期期配平，因每笔手工应计 Dr ＝ Cr，缺的是手工凭证独立复核与承运商对账。④ <strong>截止与暂估</strong>：香港 12 月 29 日入库 120,000 计入期末盘点但漏记 GRNI，致负债低估 120,000 且当年毛利与净利虚增 120,000；大陆一般纳税人货到票未到按不含税价 200,000 暂估，不得提前挂 2221 进项税；美国 FOB Shipping Point 12 月 30 日发货在途 150,000 双双漏记库存与应付，致资产与负债同步低估 150,000、当年净利润不受影响。⑤ <strong>凭证法规与摩擦</strong>：香港 2024-08-15 交易（3 月 31 日财年）按双法 7 年钟孰晚留至 2032-03-31 后；大陆一般纳税人遇正常户拒开 13% 专票，不得套 28 号公告第 14 条，无票 100,000 税后现金流出反比含票 113,000 高约 2.5–2.6 万元；美国 2026 年付顾问 3,500 美元（超 2,000 门槛）拒交 W-9 须扣 24% 备用预扣税（840 美元）或改走公司卡／商业平台报 1099-K。⑥ <strong>更正留痕与内控</strong>：香港已关账重复费用禁删改，应在开放期做反向冲正；大陆多记 36,000 差额做红字负号 −36,000 冲回，且 XML 数电档案留存 30 年免打印；美国年初 120,000（4 年直线）设备误记费用且未提 30,000 折旧，当年税前净利净低估 90,000 美元。</p>
</div>
<script type="application/json">
{
  "jurisLabel": "选择考试法域",
  "defaultJurisdiction": "hk",
  "placeholder": "先在顶部切换考区，再选定上方判断，即刻查看考点拆解、陷阱提示与三地准则平行对照。",
  "jurisdictions": [
    {
      "id": "hk",
      "label": "香港 · HKICPA / ACCA",
      "short": "香港 · HKICPA / ACCA",
      "badge": "香港考区 · HKFRS / Cap. 622",
      "currency": "港元"
    },
    {
      "id": "prc",
      "label": "中国大陆 · 注册会计师 CPA",
      "short": "大陆 · CPA",
      "badge": "中国大陆考区 · PRC CAS / 税法",
      "currency": "元"
    },
    {
      "id": "us",
      "label": "美国 · US CPA (FAR)",
      "short": "美国 · US CPA (FAR)",
      "badge": "美国考区 · US GAAP / SEC",
      "currency": "美元"
    }
  ],
  "scenarios": [
    {
      "num": "01",
      "short": "失衡与暂记",
      "variants": {
        "hk": {
          "short": "暂记与净利",
          "tag": "HKICPA / ACCA FA 真题改编 · Suspense Account",
          "prompt": "试算平衡表 Credit 合计高出 Debit 合计 <strong class=\"ac-hl-amt\">24,000 港元</strong>，先挂入<strong class=\"ac-hl-key\">暂记账户（Suspense Account，临时找平差额的过渡科目）Dr 24,000</strong>。查明两处错误：① 支付供应商货款 12,000 时银行存款已正确记 Cr，应付账款却误贴进 <strong>Cr 栏</strong>；② 漏记一笔 30,000 赊销收入。调整前净利为 200,000，更正后暂记余额与修正净利各为多少？",
          "correct": "b",
          "options": [
            {
              "id": "a",
              "title": "暂记归零，修正净利为 206,000 港元",
              "desc": "先扣 24,000 应付差错，再补加 30,000 赊销",
              "why": "偿还供应商应付账款仅影响负债与现金，完全不涉及损益表，不应从调整前净利里扣减 24,000。"
            },
            {
              "id": "b",
              "title": "暂记归零，修正净利为 230,000 港元",
              "desc": "付应付更正清零暂记但不动净利，补赊销增利 30,000",
              "why": "项① 须做 Dr 应付账款 24,000 ／ Cr 暂记账户 24,000，刚好清零暂记且零影响利润；项② 补录 Dr 应收 30,000 ／ Cr 收入 30,000 不动暂记，净利由 200,000 增至 230,000。"
            },
            {
              "id": "c",
              "title": "暂记剩 Dr 12,000，修正净利 230,000 港元",
              "desc": "应付贴反仅冲掉 12,000 暂记，赊销推高利润",
              "why": "本应记 Dr 12,000 却错贴 Cr 12,000，单边差额正是原数 2 倍（24,000），因此清零全额 24,000 暂记账户。"
            },
            {
              "id": "d",
              "title": "暂记剩 Cr 6,000，修正净利 200,000 港元",
              "desc": "30,000 赊销转入暂记轧差，净利暂维持不变",
              "why": "整笔漏记 30,000 赊销两边同步缺失，根本不引起试算表失衡，不能用暂记账户对冲。"
            }
          ]
        },
        "prc": {
          "short": "易位与颠倒",
          "tag": "中国大陆 CPA《会计》模拟 · 除 9 与除 2 辨析",
          "prompt": "手工编制试算平衡表时发现 <strong class=\"ac-hl-amt\">Debit 合计比 Credit 合计高出 54,000 元</strong>。核查发现两笔差错：① 应付账款余额原为 82,000 元，抄入试算表 Credit 栏时错抄成 <strong class=\"ac-hl-key\">28,000 元</strong>；② 一笔 27,000 元的月度折旧凭证 Dr 与 Cr 完全记反。哪项制造了 54,000 元试算差额？",
          "correct": "c",
          "options": [
            {
              "id": "a",
              "title": "两项各贡献一半差额，合起来刚好 54,000 元",
              "desc": "数字易位与折旧贴反共同把左栏推高 54,000",
              "why": "仅项① 的易位差（82,000 − 28,000）就已经等于 54,000；整笔凭证双向颠倒完全不破坏试算配平。"
            },
            {
              "id": "b",
              "title": "仅项② 折旧颠倒导致差额，因 27,000 × 2 ＝ 54,000",
              "desc": "双向颠倒带来两倍试算差额，易位不破坏配平",
              "why": "恰好弄反了两类错误的特征：整笔凭证 Dr / Cr 同时记反时左右合计相等；只有单边抄错才打破配平。"
            },
            {
              "id": "c",
              "title": "仅项① 易位抄错制造 54,000 失衡，项② 仍配平",
              "desc": "Cr 栏少抄致不平，折旧颠倒另作更正",
              "why": "82,000 抄成 28,000 令 Cr 栏单边少计 54,000（万千位差 6 × 9,000），精准解释试算不平；项② 折旧双向颠倒不影响试算平衡，但须单独更正 54,000（2 倍）。"
            },
            {
              "id": "d",
              "title": "两项均不破坏试算表配平，须继续排查漏记凭证",
              "desc": "应付抄表差额与折旧贴反都会在总账内部自动抵销",
              "why": "抄表时只抄错应付账款这一边并不会在另一边自动补偿，必然令 Credit 栏单边短缺 54,000。"
            }
          ]
        },
        "us": {
          "short": "单边反贴法",
          "tag": "US CPA (FAR) 模拟 · Trial Balance Discrepancy",
          "prompt": "某美企手工汇总调整前试算表时发现 <strong class=\"ac-hl-amt\">Credit 合计比 Debit 合计高出 72,000 美元</strong>。下列哪一项差错<strong class=\"ac-hl-key\">单独存在</strong>即可精准造成“Cr 栏高出 Dr 栏 72,000”？",
          "correct": "a",
          "options": [
            {
              "id": "a",
              "title": "把 36,000 折旧费用余额单边误贴进 Credit 栏",
              "desc": "左少 36,000 且右多 36,000，合计相差 72,000",
              "why": "折旧费用本位余额在 Debit 栏；单边误贴入 Credit 栏导致 Dr 少 36,000 同时 Cr 多 36,000，Cr 合计恰好高出 Dr 合计 72,000（除以 2 速查经典考法）。"
            },
            {
              "id": "b",
              "title": "把一笔 72,000 的赊购商品发票整笔遗漏未记账",
              "desc": "存货与应付账款漏记 72,000，直接形成 Cr 差额",
              "why": "整笔遗漏同时减少 Dr 存货与 Cr 应付各 72,000，试算表左右两栏依然相等。"
            },
            {
              "id": "c",
              "title": "把 36,000 客户回款整笔做成了 Dr / Cr 双向颠倒",
              "desc": "现金与应收整笔反向记账制造两倍 72,000 失衡",
              "why": "双向颠倒使现金与应收各偏离 72,000，但该分录 Dr 36,000 ＝ Cr 36,000，不会让试算表失衡。"
            },
            {
              "id": "d",
              "title": "把 72,000 应收账款在 Debit 栏滑位错抄成 7,200",
              "desc": "少抄一个零刚好让 Credit 栏高出 72,000 美元",
              "why": "72,000 少抄一个零变成 7,200，Dr 栏少计的差额是 64,800（9 × 7,200），并非 72,000。"
            }
          ]
        }
      },
      "cards": {
        "hk": {
          "codes": "Suspense Clearing: Dr AP 24,000 / Cr Suspense 24,000",
          "role": "HKICPA / ACCA 必考",
          "tone": "dr",
          "note": "暂记账户只承接破坏试算配平的单边错账，调整利润表时仅计入真正触及损益科目的差错。"
        },
        "prc": {
          "codes": "Δ ÷ 9 查易位滑位 · Δ ÷ 2 查单边反贴",
          "role": "除 9 与除 2 双尺",
          "tone": "cr",
          "note": "当差额同时被 2 和 9 整除（如 54,000），先分清“单边抄错”还是“整笔双向颠倒”，后者不造成失衡。"
        },
        "us": {
          "codes": "TB Discrepancy ÷ 2 = 36,000 (Single-Side Reversal)",
          "role": "US CPA FAR 基础",
          "tone": "flip",
          "note": "单边反贴把本该记左栏的余额扔进右栏，一减一加正好制造 2 倍差额；现代 ERP 过账时自动拦断单边不平。"
        }
      }
    },
    {
      "num": "02",
      "short": "统驭与分部",
      "variants": {
        "hk": {
          "short": "统驭对账",
          "tag": "HKICPA / ACCA FA 经典题 · Control Account Reconciliation",
          "prompt": "月末应收账款<strong class=\"ac-hl-key\">总账统驭科目（AR Control Account）</strong>余额为 <strong class=\"ac-hl-amt\">400,000 港元</strong>，客户明细账清单合计为 <strong class=\"ac-hl-amt\">398,000 港元</strong>。核查发现：① 销售日记账汇总加总多算了 10,000（已过入总账，但各客户明细逐笔正确）；② 一张退货<strong class=\"ac-hl-key\">Credit Note（冲减客户应收的退货冲销单）</strong>8,000 已过入总账，但漏记客户明细。核平后的真实应收总额是多少？",
          "correct": "d",
          "options": [
            {
              "id": "a",
              "title": "核平金额为 408,000 港元，调增明细 10,000",
              "desc": "把退货单加回总账并补齐销售日记账的 10,000",
              "why": "销售日记账多算 10,000 应从总账减去而非加上，且退货Credit Note（冲销通知单）是减少应收款项。"
            },
            {
              "id": "b",
              "title": "核平金额为 398,000 港元，直接以明细账为准",
              "desc": "只需调减总账 2,000 即可与明细账清单对齐",
              "why": "明细账本身也漏扣了一张 8,000 退货Credit Note（冲销通知单），两边各有独立差错，不能直接拿明细账原数当基准。"
            },
            {
              "id": "c",
              "title": "核平金额为 406,000 港元，两边同步补增退货",
              "desc": "客户明细账加上 8,000 即可与调整后总账一致",
              "why": "Credit Note（冲销通知单）代表客户退货或折让，入账方向是减少客户欠款（−8,000），而非增加。"
            },
            {
              "id": "d",
              "title": "核平为 390,000 港元，双方各自扣减漏错项",
              "desc": "日记账多加只调总账，漏记退货单只调客户明细",
              "why": "总账统驭：400,000 − 10,000（日记账多加）＝ 390,000；明细账清单：398,000 − 8,000（补扣漏记退货Credit Note（冲销通知单））＝ 390,000，双方严密咬合。"
            }
          ]
        },
        "prc": {
          "short": "反向重分类",
          "tag": "中国大陆 CPA《会计》· 统驭明细与重分类列报",
          "prompt": "年末“1122 应收账款”一级总账余额为 <strong class=\"ac-hl-amt\">1,200,000 元</strong>（Dr），与辅助核算明细合计完全相等；但展开明细发现：客户甲 Dr 余额 <strong class=\"ac-hl-amt\">1,350,000 元</strong>，客户乙为 <strong class=\"ac-hl-key\">Cr 余额 150,000 元</strong>（系客户预付定金直接挂入应收明细）。编制资产负债表时应如何处理？",
          "correct": "b",
          "options": [
            {
              "id": "a",
              "title": "直接按总账余额 1,200,000 元列示应收账款",
              "desc": "总账与明细合计一致，无需拆开单户反向余额",
              "why": "同一往来科目下不同客户的应收与预收性质不能直接轧差抵销，直接列 1,200,000 会同时低估资产与负债 150,000。"
            },
            {
              "id": "b",
              "title": "重分类列示应收 1,350,000 与合同负债 150,000",
              "desc": "单户 Cr 属预收义务，不得正负抵销",
              "why": "PRC CAS 要求应收账款按明细账 Dr 余额合计列报（1,350,000），客户乙的 Cr 余额 150,000 属预收货款，须重分类列示至流动负债“合同负债”（或预收款项）。"
            },
            {
              "id": "c",
              "title": "把客户乙的 150,000 元直接转入营业外收入",
              "desc": "应收明细出现反向余额代表已收款无需再履约",
              "why": "客户预付定金在商品或服务交付前属于履约负债，严禁直接确认收入或营业外收入。"
            },
            {
              "id": "d",
              "title": "仅调整应收账款至 1,350,000，负债端暂不动",
              "desc": "先还原资产端全额，待次月发货再补记负债",
              "why": "只调增资产 150,000 而不重分类增加流动负债 150,000，会直接打破资产负债表恒等式。"
            }
          ]
        },
        "us": {
          "short": "ADM 分部错记",
          "tag": "US CPA (FAR) × Archer-Daniels-Midland (ADM) 真例",
          "prompt": "2024–2025 年 <strong class=\"ac-hl-key\">ADM</strong> 因 Nutrition 营养分部与其他分部间的内部交易错记重述多期财报，并于 2026 年 1 月与 SEC 以 <strong class=\"ac-hl-amt\">4,000 万美元</strong>和解；公司明确重述对集团合并利润表、资产负债表与现金流量表总额<strong class=\"ac-hl-key\">零影响</strong>。合并总账与合并净利丝毫不差为何仍构成重大错报？",
          "correct": "c",
          "options": [
            {
              "id": "a",
              "title": "因为内部交易错记必然导致合并试算表长期不平",
              "desc": "分部间结算差额会让集团 Dr 与 Cr 无法相等",
              "why": "分部间交易在各分部均按复式入账，合并抵销时左右同步消除，合并试算平衡表一分不差。"
            },
            {
              "id": "b",
              "title": "因为分部间销售必须计入合并现金流量表经营流入",
              "desc": "重述虽不动净利，却改变了集团对外现金余额",
              "why": "集团内部买卖不会给整体集团带来对外现金流入，重述同样对合并现金流量表总额零影响。"
            },
            {
              "id": "c",
              "title": "分部维度过账与定价偏离扭曲了核心板块盈利表现",
              "desc": "合并抵销掩盖局部失真，直接误导分部估值判断",
              "why": "依 US GAAP 分部报告准则（ASC 280），高增长板块营业利润是投资人定价核心；内部交易错记在合并层抵销归零，却把其他分部利润挪进 Nutrition 板块，构成重大信息误导。"
            },
            {
              "id": "d",
              "title": "因为 US GAAP 严禁集团内部不同业务分部发生交易",
              "desc": "所有分部间划拨原料都违反 SEC 合并会计规定",
              "why": "集团内部跨分部调拨完全合法常见，违规的是转移定价与维度归属偏离公开披露的定价政策。"
            }
          ]
        }
      },
      "cards": {
        "hk": {
          "codes": "AR Control (400k−10k) ≡ Sub-ledger (398k−8k) = 390k",
          "role": "双边独立调节",
          "tone": "dr",
          "note": "汇总过账错只调总账统驭，单户漏记或串户只调明细清单，核平后的数字才可进报表。"
        },
        "prc": {
          "codes": "应收 1,350,000（Dr） ／ 合同负债 150,000（Cr）",
          "role": "期末重分类列报",
          "tone": "cr",
          "note": "总账数等于明细代数和不够，还须排查单户反向余额，严禁拿预收款直接抵减其他客户应收。"
        },
        "us": {
          "codes": "ADM (ASC 280) · 2026-01 SEC 和解 4,000 万美元",
          "role": "维度统驭红线",
          "tone": "flip",
          "note": "合并总额配平不代表管理维度干净：控制必须下沉到分部、项目与往来户层级。"
        }
      }
    },
    {
      "num": "03",
      "short": "配平藏错",
      "variants": {
        "hk": {
          "short": "2 倍颠倒",
          "tag": "HKICPA / ACCA · Complete Reversal of Entries",
          "prompt": "客户电汇偿还欠款 <strong class=\"ac-hl-amt\">80,000 港元</strong>，出纳制单时错做成 <strong class=\"ac-hl-key\">Dr 1120 应收账款 80,000 ／ Cr 1010 银行存款 80,000</strong>。这份错误对试算平衡表与两账户余额造成什么后果？",
          "correct": "a",
          "options": [
            {
              "id": "a",
              "title": "试算表配平，但银行存款与应收各偏离 160,000",
              "desc": "方向完全颠倒使两账户均偏离真实余额原额 2 倍",
              "why": "银行存款本应 +80,000 却被记成 −80,000（低估 160,000），应收账款本应 −80,000 却被记成 +80,000（高估 160,000）；而 Dr / Cr 合计零变化，试算表毫无警报。"
            },
            {
              "id": "b",
              "title": "试算表失衡 160,000，过账前立刻弹出差额报错",
              "desc": "两倍偏离会直接暴露在 Dr 与 Cr 合计差额里",
              "why": "该凭证内部 Dr 80,000 ＝ Cr 80,000，试算平衡表不会出现任何失衡，须靠银行调节或客户对账单发现。"
            },
            {
              "id": "c",
              "title": "试算表配平，只需按 80,000 反向补录即可修好",
              "desc": "再记一笔 80,000 的 Dr 银行 ／ Cr 应收即可复原",
              "why": "只做 80,000 反向分录仅把错账清零，还没录进真实 80,000 收款；一步净额更正须写 160,000。"
            },
            {
              "id": "d",
              "title": "试算表配平，且银行存款期末余额不受此错影响",
              "desc": "网银已真实入账，公司账面余额会自动对齐银行",
              "why": "银行真实资金确已增加 80,000，但公司账本里的银行存款被减了 80,000，月末银行余额调节表会立即爆出 160,000 差异。"
            }
          ]
        },
        "prc": {
          "short": "LKNCY 源头防线",
          "tag": "中国大陆 CPA《审计》× Luckin Coffee (LKNCY) 真例",
          "prompt": "<strong class=\"ac-hl-key\">LKNCY</strong> 涉案期间虚构逾 3 亿美元（约 21.2 亿元）零售收入并同步虚增费用，手法是伪造运营数据库、第三方收据与银行对账单，下游复式分录与试算平衡表<strong class=\"ac-hl-key\">全部严密配平</strong>。哪项审计程序能有效揭露此类“第一站系统性造假”？",
          "correct": "d",
          "options": [
            {
              "id": "a",
              "title": "反复验算总账试算平衡表与报表勾稽是否相等",
              "desc": "只要三表平衡关系异常即可立刻锁定虚假收入",
              "why": "复式记账只保证算术守恒，源头单据与对账单造假后，整套总账、试算表与三表勾稽仍会严密配平。"
            },
            {
              "id": "b",
              "title": "仅核对企业财务部门递交的银行对账单 PDF 扫描件",
              "desc": "只要凭证后附有盖章流水扫描件即可确认回款真实",
              "why": "经过管理层之手的纸质或 PDF 银行对账单极易伪造，审计准则严禁把企业转交的复印件等同于独立外部证据。"
            },
            {
              "id": "c",
              "title": "检查记账凭证编号是否连续且均有财务主管签字",
              "desc": "内部凭证审批链条完整即可排除管理层凌驾风险",
              "why": "管理层凌驾于内控之上时，内部审批签字与凭证连续编号都能做到滴水不漏，无法验证外部交易真实性。"
            },
            {
              "id": "d",
              "title": "审计师独立向银行与支付机构发函，叠加终端直查",
              "desc": "绕过企业获取第三方独立证实并交叉比对物理客流",
              "why": "击穿第一站伪造单据必须依赖审计师直接控制收发的独立银行／第三方支付函证、收银终端原始收单直连核验以及门店客流与消耗品的独立抽查。"
            }
          ]
        },
        "us": {
          "short": "Macy's 应计盲区",
          "tag": "US CPA (FAR / AUD) × Macy's (M) 1.51 亿美元真例",
          "prompt": "2024 年底 <strong class=\"ac-hl-key\">Macy's（M）</strong> 独立调查确认：单名员工连续 12 个季度手工录入错误应计分录并篡改支持文档，累计少计 <strong class=\"ac-hl-amt\">1.51 亿美元</strong> 小包裹配送费，但向承运商实际付款完全正常。为何连续三年未被试算平衡表拦住？",
          "correct": "b",
          "options": [
            {
              "id": "a",
              "title": "因为小包裹配送费属于表外事项，不进总账核算",
              "desc": "快递费用仅在管理账记录，不会出现在试算表里",
              "why": "配送费属于正常经营费用与应计负债，全程在总账核算，不存在“表外配送费”一说。"
            },
            {
              "id": "b",
              "title": "每笔错误手工分录 Dr ＝ Cr，且缺独立复核与账单核对",
              "desc": "左右配平绕过试算表，缺的是手工审批与物流商对账",
              "why": "该员工录入的错误调整分录均满足 Dr ＝ Cr，且对物流商的真实付款如期完成；失守在于对非常规手工应计凭证缺乏独立复核，以及未把第三方承运商账单与应计负债明细逐季拉通核对。"
            },
            {
              "id": "c",
              "title": "因为银行余额调节表发现差额后被系统自动冲平",
              "desc": "银行少付了 1.51 亿美元快递费导致账实刚好一致",
              "why": "Macy's 公告明确指出对现金流与供应商付款零影响——银行按实付了全额快递费，错的是费用应计与归类分录。"
            },
            {
              "id": "d",
              "title": "因为 US GAAP 允许零售商跨三年延迟确认物流成本",
              "desc": "配送费满三年集中结转符合权责发生制配比原则",
              "why": "权责发生制要求配送费在包裹发出履约当期如实计提确认，人为延迟三年少计 1.51 亿美元属重大错报。"
            }
          ]
        }
      },
      "cards": {
        "hk": {
          "codes": "Complete Reversal: 2× Balance Distortion (160,000)",
          "role": "银行调节表截获",
          "tone": "dr",
          "note": "双向颠倒会绕开试算表，但在月末银行余额调节表与客户账龄对账中立刻暴露。"
        },
        "prc": {
          "codes": "LKNCY（SEC 罚款 1.80 亿美元）· 第一站独立函证",
          "role": "源头单据验真",
          "tone": "cr",
          "note": "内部单据与账簿可以做到完全自洽，防舞弊必须向银行、支付通道与业务现场取独立第三方证据。"
        },
        "us": {
          "codes": "Macy's（1.51 亿美元，FY21 Q4–FY24 Q3）· 手工凭证复核",
          "role": "手工分录 ＋ 明细对账",
          "tone": "flip",
          "note": "配平只代表算术及格；非常规手工应计凭证的双人独立复核与外部账单核对才是真防线。"
        }
      }
    },
    {
      "num": "04",
      "short": "截止与暂估",
      "variants": {
        "hk": {
          "short": "GRNI 截止错",
          "tag": "HKICPA / ACCA · Year-End Cutoff & GRNI",
          "prompt": "香港公司财年截至 <strong class=\"ac-hl-key\">12 月 31 日</strong>。12 月 29 日仓库已签收入库一批 <strong class=\"ac-hl-amt\">120,000 港元</strong> 转售商品，供应商商业发票次年 1 月 6 日才寄达。财务因“未见发票”未作入账，但盘点组把该批货计入了期末存货。对当年报表造成什么错报？",
          "correct": "c",
          "options": [
            {
              "id": "a",
              "title": "存货与应付账款同低估 120,000，利润不受影响",
              "desc": "进货与期末盘点同步漏记，当期成本正好互相抵销",
              "why": "看清题干关键细节：盘点组<strong>已经</strong>把该批货算进了期末存货，只有采购入账（GRNI 负债）漏记，两边并未抵销。"
            },
            {
              "id": "b",
              "title": "应付账款高估 120,000，当年净利低估 120,000",
              "desc": "提前计入期末盘点会把销货成本人为抬高 120,000",
              "why": "方向恰好相反：销货成本 ＝ 期初存货 ＋ 本期采购 − 期末存货；本期采购漏记 120,000 而期末存货照常计入，会压低成本、虚增利润。"
            },
            {
              "id": "c",
              "title": "流动负债低估 120,000，当年毛利与净利虚增 120,000",
              "desc": "货进期末盘点未提 GRNI，直接压低销货成本",
              "why": "期末存货实盘已含该批货，但本期采购与 GRNI 负债漏记 120,000，导致销货成本被压低 120,000、当年毛利与税前净利虚增 120,000，同时流动负债低估 120,000。"
            },
            {
              "id": "d",
              "title": "仅令试算平衡表失衡 120,000，利润表丝毫不受影响",
              "desc": "盘点数字与进货凭证差额会直接触发试算表警报",
              "why": "漏记整笔 GRNI 不破坏试算平衡表配平，且直接虚增 120,000 利润，须靠年末截止测试（Cutoff Test）截获。"
            }
          ]
        },
        "prc": {
          "short": "不含税暂估",
          "tag": "中国大陆 CPA《会计》· 2026《增值税法》暂估口径",
          "prompt": "中国大陆增值税一般纳税人 12 月 28 日验收入库一批商品，合同<strong class=\"ac-hl-key\">不含税价 200,000 元</strong>（适用 13% 增值税，价税合计 226,000 元），截至 12 月 31 日尚未取得数电专票。年末会计分录应如何合规入账？",
          "correct": "a",
          "options": [
            {
              "id": "a",
              "title": "按不含税 200,000 暂估入库与应付，不挂进项",
              "desc": "Dr 库存商品 200,000 ／ Cr 应付—暂估",
              "why": "取得并勾选认证合规数电专票前，严禁提前挂 2221 进项税额，也不应把可抵扣增值税塞进暂估库存成本；年末按不含税合同价 200,000 暂估，次月初冲回待到票再正式入账。"
            },
            {
              "id": "b",
              "title": "按 226,000 含税全额暂估，提前挂 26,000 进项税",
              "desc": "先按合同价税合计拆出进项税以提前抵减销项税",
              "why": "未取得法定扣税凭证前严禁提前计入可抵扣进项税额，否则增值税申报表与账面 2221 会直接失衡并引发税务预警。"
            },
            {
              "id": "c",
              "title": "按含税价 226,000 全部计入 1405 库存商品暂估",
              "desc": "无专票时先把 13% 税额计入存货成本，次月再冲",
              "why": "一般纳税人明确将取得 13% 专票抵扣时，把 26,000 税额混进存货会扭曲 12 月末存货单价与出库结转成本。"
            },
            {
              "id": "d",
              "title": "遵循“以票控账”，等明年 1 月拿到专票再记入库",
              "desc": "没有数电专票不得确认存货资产与供应商应付账款",
              "why": "不得无票不记账。货已入库不暂估会漏记流动负债，一旦当月对外销售还会出现“账面负库存”与成本倒挂。"
            }
          ]
        },
        "us": {
          "short": "FOB 在途截止",
          "tag": "US CPA (FAR) 高频真题 · FOB Shipping Point Cutoff",
          "prompt": "美国公司财年截至 12 月 31 日，按 <strong class=\"ac-hl-key\">FOB Shipping Point（装运港船上交货，货离卖方仓库即转移控制权）</strong> 采购 <strong class=\"ac-hl-amt\">150,000 美元</strong>商品。卖方 12 月 30 日装车发运、货于次年 1 月 3 日抵达买方；买方<strong class=\"ac-hl-key\">既未计入年末存货也未挂应付账款</strong>。对当年报表有何影响？",
          "correct": "b",
          "options": [
            {
              "id": "a",
              "title": "存货低估 150,000，当年净利同步低估 150,000",
              "desc": "少记在途存货会直接拉高销货成本、压低净利",
              "why": "因为本期采购（应付）与期末存货同步少记了 150,000，在销货成本公式里一增一减完全抵销，当年净利润不受影响。"
            },
            {
              "id": "b",
              "title": "总资产与流动负债同低估 150,000，净利不受影响",
              "desc": "采购与期末存货同步漏记相互抵销，资产负债双低估",
              "why": "FOB Shipping Point 下 12 月 30 日控制权已归买方；买方同步漏记在途存货与应付账款 150,000，令总资产与总负债双双低估 150,000，但对销货成本与当年净利润零影响（流动比率若非 1 则会失真）。"
            },
            {
              "id": "c",
              "title": "完全合规无错报，货未进买方仓库前控制权未转移",
              "desc": "必须等到次年 1 月 3 日签收后才应确认资产与负债",
              "why": "等到到达买方仓库才转移控制权的是 FOB Destination（目的地交货）；FOB Shipping Point 发运日即归买方。"
            },
            {
              "id": "d",
              "title": "流动负债低估 150,000，当年净利润虚增 150,000",
              "desc": "漏记供应商应付账款直接把当期利润多算 150,000",
              "why": "只有“存货已计入盘点、但应付账款漏记”才会虚增利润；本题存货与应付双双漏记，净利不受影响。"
            }
          ]
        }
      },
      "cards": {
        "hk": {
          "codes": "Dr Inventory 120,000 / Cr GRNI 120,000",
          "role": "年末 Cutoff 测试",
          "tone": "dr",
          "note": "期末盘点与采购入账必须严格对齐同一截止日：进盘点未同步计提 GRNI 会直接虚增利润。"
        },
        "prc": {
          "codes": "Dr 1405 库存商品 200,000 / Cr 2202 应付—暂估 200,000",
          "role": "不含税暂估 · 5/31 汇算线",
          "tone": "cr",
          "note": "不得无票不入账，也不得无专票提前挂进项；已结转当期成本费用的 12 月暂估若至次年 5 月 31 日仍无票须纳税调增。"
        },
        "us": {
          "codes": "FOB Shipping Point: In-Transit Inv + AP (0 NI Impact)",
          "role": "US CPA FAR 必考区分",
          "tone": "flip",
          "note": "双漏记（存货＋应付）不动净利但压低资产负债总额并扭曲流动比率；单漏应付才虚增净利。"
        }
      }
    },
    {
      "num": "05",
      "short": "法规与摩擦",
      "variants": {
        "hk": {
          "short": "香港双 7 年钟",
          "tag": "HKICPA QP · Cap. 622 s. 377 & Cap. 112 s. 51C",
          "prompt": "香港有限公司财年结算日为 <strong class=\"ac-hl-key\">每年 3 月 31 日</strong>，一笔货款交易于 <strong class=\"ac-hl-amt\">2024 年 8 月 15 日</strong>完成并入账。按香港《公司条例》与《税务条例》规定，该批原始单据与账簿最早何时可安全销毁？",
          "correct": "b",
          "options": [
            {
              "id": "a",
              "title": "2027 年 8 月 15 日以后（参照 3 年一般税期）",
              "desc": "商业采购凭证保存满 3 年即可合规清理归档空间",
              "why": "3 年是美国联邦一般税务凭证起点；香港公司法与税法均强制要求保存不少于 7 年。"
            },
            {
              "id": "b",
              "title": "2032 年 3 月 31 日以后（双法 7 年取较晚届满日）",
              "desc": "兼顾财年终结日与交易完成日两只 7 年时钟",
              "why": "Cap. 112 s. 51C 自交易完成日算满 7 年至 2031-08-15；Cap. 622 s. 377 自所属财年终结日（2025-03-31）算满 7 年至 2032-03-31，安全合规须取较晚届满日。"
            },
            {
              "id": "c",
              "title": "2031 年 8 月 15 日以后（交易完成日起算满 7 年）",
              "desc": "达到税务条例 s. 51C 7 年下限即可安全销毁",
              "why": "2031-08-15 仅满足税法 s. 51C，但距离公司法 Cap. 622 s. 377（2032-03-31）仍差逾 7 个月。"
            },
            {
              "id": "d",
              "title": "2055 年 3 月 31 日以后（比照 30 年档案期限）",
              "desc": "香港法定会计凭证与账簿保存期同为 30 年",
              "why": "30 年是中国大陆财政部 79 号令的期限；香港法定底线为 7 年（未决税案或长期资产税基另计）。"
            }
          ]
        },
        "prc": {
          "short": "拒票税后算账",
          "tag": "中国大陆 CPA《税法》· 28 号公告与税后现金流",
          "prompt": "大陆一般纳税人（25% 企业所得税率）向一家<strong class=\"ac-hl-key\">正常经营供应商（正常户）</strong>采购辅料，对方报价“开 13% 专票 <strong class=\"ac-hl-amt\">113,000 元</strong>”或“不开票 <strong class=\"ac-hl-amt\">100,000 元</strong>，要票就不做”。关于直接按 100,000 无票成交，哪项判断准确？",
          "correct": "d",
          "options": [
            {
              "id": "a",
              "title": "无票立省 13,000 元现金，且可凭合同按 28 号公告扣税",
              "desc": "保留付款流水与入库单即可套用第 14 条税前扣除",
              "why": "28 号公告第 14 条替代扣除仅限对方注销、吊销或沦为非正常户；对方仍是正常户时税局通常不认替代扣除。"
            },
            {
              "id": "b",
              "title": "因拿不到专票，该笔采购直接不入账即可避免多缴税",
              "desc": "账面不记成本费用就不触发汇算清缴纳税调增",
              "why": "不得无票不入账。真实花掉 100,000 不记成本，账面利润虚高 100,000 照样多交 25,000 所得税，还直接破坏账实相符。"
            },
            {
              "id": "c",
              "title": "可去市场找等额餐饮或加油票顶账，帮企业省下 25,000",
              "desc": "只要发票真伪查验通过，拿日常消费票冲账完全合规",
              "why": "拿无关发票顶账属于虚开与违规税前扣除，一旦稽查面临补税、滞纳金、罚款乃至刑事风险。"
            },
            {
              "id": "d",
              "title": "无票少抵 13,000 进项且无法扣除，税后反多掏约 2.5–2.6 万",
              "desc": "正常户不适用第 14 条，先比税后总成本再定谈判底线",
              "why": "无票省付 13,000 却少抵 13,000 进项税（叠加约 1,560 附加税），且正常户无票汇算须调增成本多交约 25,000 所得税，税后现金流出反比含票 113,000 高约 25,000–26,170 元；谈判应先补小额税点换票或寻找合规渠道。"
            }
          ]
        },
        "us": {
          "short": "W-9 与 1099-K",
          "tag": "US CPA (REG / FAR) · 2026 年 2,000 美元门槛与 § 6050W",
          "prompt": "2026 年美企拟向一名本地独立软件顾问支付 <strong class=\"ac-hl-amt\">3,500 美元</strong>服务费（高于 2026 年起 <strong class=\"ac-hl-key\">2,000 美元</strong> Form 1099-NEC 申报门槛），对方拒交 Form W-9 并扬言“要签表就不干”。哪种处理既合规又可实务破局？",
          "correct": "c",
          "options": [
            {
              "id": "a",
              "title": "按银行支票照常全额打 3,500 美元，免报任何税表",
              "desc": "只要保留合同邮件，即可合法免除 W-9 与 1099 义务",
              "why": "无 W-9 直接用支票／美国银行电子转账（ACH）付超门槛服务费会触发 IRC § 3406 未执行 24% 备用预扣税与漏报 1099 罚金风险。"
            },
            {
              "id": "b",
              "title": "把 3,500 美元拆成两笔 1,750 美元支票以避开 2,000 门槛",
              "desc": "单笔低于 2,000 美元就不触发年度 1099-NEC 申报",
              "why": "1099-NEC 门槛按同一纳税年度累计支付总额计算（3,500 ≥ 2,000），拆笔支付毫无免报效果。"
            },
            {
              "id": "c",
              "title": "走支票须扣 24% 备用预扣税，或改刷公司卡走 1099-K",
              "desc": "依 § 3406 扣留 840 美元，或改用信用卡通道免报 1099-NEC",
              "why": "若用支票／ACH 付款而对方拒交 W-9，依法须扣缴 24% 备用预扣税（840 美元）；实务可行解法是改用公司信用卡或 Stripe / PayPal 商业通道支付，依 IRC § 6050W 由支付机构报 Form 1099-K，买方免报 1099-NEC。"
            },
            {
              "id": "d",
              "title": "让顾问改签 Form W-8BEN，按免税海外采购直接入账",
              "desc": "W-8BEN 适用于所有不愿提供社会安全号的本地个人",
              "why": "Form W-8BEN 仅限非美国税务居民使用，本地美国纳税人填写属于虚假税务声明。"
            }
          ]
        }
      },
      "cards": {
        "hk": {
          "codes": "Cap. 622 s. 377 (2032-03-31) vs Cap. 112 s. 51C (2031-08-15)",
          "role": "香港双轨 7 年钟",
          "tone": "dr",
          "note": "两只 7 年钟起算点不同，安全销毁取较晚者；另留意账簿放境外须每 6 个月送回账目（s. 374）。"
        },
        "prc": {
          "codes": "100k 无票 vs 113k 专票：税后反多掏 25,000–26,170",
          "role": "税后比价 ＋ 28 号公告",
          "tone": "cr",
          "note": "正常户不适用第 14 条替代扣除；2026–2027 小规模 1% 征收率与个人按次 1,000 元免票是合规降本杠杆。"
        },
        "us": {
          "codes": "IRC § 3406（24% 预扣 840 美元）／ § 6050W（刷卡走 1099-K）",
          "role": "2026 门槛 2,000 美元",
          "tone": "flip",
          "note": "付款前锁死 W-9 是美企 AP 硬规则；遇小商户僵局改刷公司卡可把 1099 申报合规转给发卡通道。"
        }
      }
    },
    {
      "num": "06",
      "short": "更正与留痕",
      "variants": {
        "hk": {
          "short": "锁期反向冲正",
          "tag": "HKICPA / ACCA · Audit Trail & Period Lock",
          "prompt": "核数前复核发现，两个月前已<strong class=\"ac-hl-key\">锁期关账（Period Locked）</strong>的 JV-042 凭证将一张 <strong class=\"ac-hl-amt\">30,000 港元</strong>顾问费账单重复过账了两遍。合规且不破坏审计线索的更正方式是什么？",
          "correct": "d",
          "options": [
            {
              "id": "a",
              "title": "请管理员后台直接删掉重复的 JV-042 凭证",
              "desc": "删完后余额立刻准确，且不会在账里留下多余分录",
              "why": "后台删除已过账凭证会留下断号并破坏审计线索，在法定核数中直接被视为严重内控缺陷。"
            },
            {
              "id": "b",
              "title": "临时解锁两月前账期，把 JV-042 金额改成 0",
              "desc": "既保留凭证连续编号，又无需在本月另做冲销分录",
              "why": "解锁静默修改已报出历史月数据会破坏管理报表基数，违背锁期纪律与修改留痕原则。"
            },
            {
              "id": "c",
              "title": "先搁置不管，等年底核数师出审计调整分录再改",
              "desc": "金额不大拖到年末一次性调账可省去月度审批流程",
              "why": "已查明的明确重复记账应及时在开放账期更正，拖延会导致各月管理账与应付明细持续失真。"
            },
            {
              "id": "d",
              "title": "保留原凭证，在当前开放账期录入反向冲正凭证",
              "desc": "附注交叉索引 JV-042 与审批记录，守住完整留痕",
              "why": "港美软件（Xero / QBO / NetSuite）与法定核数均要求锁期后不得偷改旧账，须在开放期新录反向冲正凭证（Dr 应付 30,000 ／ Cr 费用 30,000）或Credit Note（冲销通知单）并交叉索引原号。"
            }
          ]
        },
        "prc": {
          "short": "红字与电子档",
          "tag": "中国大陆 CPA · 红字冲销法与财会〔2025〕9 号",
          "prompt": "大陆企业 2026 年月末复核已过账凭证，发现“科目与方向全对，但把 <strong class=\"ac-hl-amt\">48,000 元</strong>存货采购误输成 <strong class=\"ac-hl-amt\">84,000 元</strong>（多记 36,000 元）”，且已收到供应商数电专票 <strong class=\"ac-hl-key\">XML 原件</strong>。如何更正与归档最规范？",
          "correct": "c",
          "options": [
            {
              "id": "a",
              "title": "用补充登记法补录蓝字 36,000，并把专票打印后删原件",
              "desc": "科目方向正确套用补充登记法，纸质打印件具最高效力",
              "why": "补充登记法仅用于“少记”补差，多记须用红字冲销；且丢弃含电子签章的 XML 原件只留打印纸破坏验真效力。"
            },
            {
              "id": "b",
              "title": "直接覆盖原凭证改为 48,000，电子专票存云盘满 7 年",
              "desc": "月末未跨年可直接改数，电子发票保存 7 年即合规",
              "why": "已过账凭证严禁涂改覆盖；且财政部 79 号令规定原始凭证与账簿无论电子或纸质均须保存 30 年。"
            },
            {
              "id": "c",
              "title": "红字负号同向冲销 −36,000，XML 电子归档存 30 年免打印",
              "desc": "同向负号不放大发生额，合规电子档案与纸质等效",
              "why": "科目方向正确而金额多记时，用红字负号同向冲销多记差额 −36,000 元即可还原真实发生额；依财会〔2025〕9 号与第 79 号令，验签解析后合规电子档案保存 30 年可免打印。"
            },
            {
              "id": "d",
              "title": "红字全额冲销 −84,000 后不再补录，留 PDF 截图即可",
              "desc": "冲掉错账即完成更正，截屏留存足以满足税务查验",
              "why": "只冲 −84,000 不补录正确 48,000 会把真实采购整笔抹掉；且单靠 PDF 截图不含结构化验签数据。"
            }
          ]
        },
        "us": {
          "short": "原则错记净利",
          "tag": "US CPA (FAR) 经典陷阱 · Error of Principle + Depr.",
          "prompt": "美企年初花 <strong class=\"ac-hl-amt\">120,000 美元</strong>购入预计使用 <strong class=\"ac-hl-key\">4 年</strong>（直线法、无残值）的生产检测设备，制单时却整笔误记为当年<strong class=\"ac-hl-key\">维修费用</strong>，且年末未计提折旧。该错账令当年税前净利润产生多少净错报？",
          "correct": "b",
          "options": [
            {
              "id": "a",
              "title": "当年税前净利润低估 120,000 美元",
              "desc": "120,000 资产全额挤进维修费，净利同步少计 120,000",
              "why": "高频考试易错点：即便正确资本化入账，年初购入的 4 年期设备当年也应计提 30,000 折旧费用，故当年费用净多计 120,000 − 30,000 ＝ 90,000。"
            },
            {
              "id": "b",
              "title": "当年税前净利润低估 90,000 美元",
              "desc": "多记 120,000 维修费抵扣少提 30,000 折旧，净压低 90,000",
              "why": "正确处理当年应确认折旧费用 120,000 ÷ 4 ＝ 30,000；错记维修费 120,000 使费用净高估 90,000，因此税前净利与固定资产账面净值双双低估 90,000 美元。"
            },
            {
              "id": "c",
              "title": "当年税前净利润高估 90,000 美元",
              "desc": "资本支出错入费用把本年盈利多抬高了 90,000",
              "why": "方向弄反：把资本支出误作费用会压低当年利润（把日常费用误作资本支出——如 WorldCom 案——才会虚增当年利润）。"
            },
            {
              "id": "d",
              "title": "试算表失衡 90,000，且现金余额低估 120,000",
              "desc": "设备与费用分属不同栏位，直接拉出 90,000 差额",
              "why": "固定资产与维修费用同属 Debit 增科目，试算平衡表照样配平，银行存款付款 120,000 也完全真实无误。"
            }
          ]
        }
      },
      "cards": {
        "hk": {
          "codes": "Reversing Entry in Open Period (Audit Trail Intact)",
          "role": "锁期后不改旧账",
          "tone": "dr",
          "note": "Xero / QBO / NetSuite 均靠反向冲正或Credit Note（冲销通知单）更正，严禁无痕删除已过账凭证。"
        },
        "prc": {
          "codes": "红字 −36,000 ＋ 财会〔2025〕9 号 XML 存 30 年",
          "role": "红字差额 ＋ 电子档案",
          "tone": "cr",
          "note": "多记用红字负号、少记用蓝字补充登记；软件须不晚于 2028-01-01 完成 9 类电子凭证数据标准适配。"
        },
        "us": {
          "codes": "120k Expensed − 30k Depr = 90k Net Understatement",
          "role": "资本支出（CapEx）错入费用净影响",
          "tone": "flip",
          "note": "计算原则错记对年末净利的净影响时，务必扣减本年原本应当计提的折旧费用。"
        }
      }
    }
  ]
}
</script>
</div>

<div class="ac-problem ac-widget" id="ac-03-ex-stamp" data-ac-stamp>
<div class="ac-ex-head"><span class="ac-ex-tag" id="ac03-stamp-heading">02 · 三法域真题过账与更正落印操练（5 题 × 3 考区）</span><span class="ac-ex-source">HKICPA / ACCA · 中国大陆 CPA · US CPA (FAR) · 实操落印</span></div>
<p class="ac-ex-prompt">先在顶部切换考区，再按题号亲手填入 Debit / Credit 科目与准确金额并点击「落印校验」。部分考题（如 2 倍颠倒更正、不含税暂估、易位差额冲回与 24% 备用预扣）特意隐藏快捷填额按钮，需自行算准金额落印。</p>
<div class="ac-stamp-shell" data-stamp-shell hidden>
<div class="ac-sim-juris-bar" data-stamp-juris hidden></div>
<div class="ac-stamp-bar">
<div class="ac-stamp-tasks" data-stamp-tasks role="group" aria-label="选择过账与更正落印题号"></div>
<div class="ac-stamp-meta">
<span class="ac-stamp-progress" data-stamp-progress>已完成 0 / 5</span>
<button type="button" class="ac-stamp-glossary-btn" data-stamp-glossary-toggle aria-expanded="false">科目说明</button>
</div>
</div>
<div class="ac-stamp-glossary" data-stamp-glossary hidden></div>
<div class="ac-stamp-prompt" data-stamp-prompt></div>
<form class="ac-stamp-form" data-stamp-form aria-labelledby="ac03-stamp-heading" novalidate>
<div class="ac-stamp-grid">
<fieldset class="ac-stamp-fieldset is-dr">
<legend>Debit (Dr) · 左栏</legend>
<div class="ac-stamp-field">
<label for="ac03-dr-acct">Debit 科目 *</label>
<select id="ac03-dr-acct" name="dr_account" required data-error="ac03-dr-acct-err"></select>
<p class="ac-stamp-error" id="ac03-dr-acct-err" hidden>错误：请选择 Debit 科目。</p>
<div class="ac-stamp-acct-info is-empty" data-stamp-dr-info></div>
</div>
<div class="ac-stamp-field">
<div class="ac-stamp-label-row"><label for="ac03-dr-amt">Debit 金额（<span data-stamp-unit>港元</span>）*</label><button type="button" class="ac-stamp-quick-btn" data-stamp-fill-amount>填入金额</button></div>
<input id="ac03-dr-amt" name="dr_amount" type="text" inputmode="numeric" pattern="[0-9,]+" required autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="next" data-error="ac03-dr-amt-err">
<p class="ac-stamp-error" id="ac03-dr-amt-err" hidden>错误：请输入大于 0 的数字金额。</p>
</div>
</fieldset>
<fieldset class="ac-stamp-fieldset is-cr">
<legend>Credit (Cr) · 右栏</legend>
<div class="ac-stamp-field">
<label for="ac03-cr-acct">Credit 科目 *</label>
<select id="ac03-cr-acct" name="cr_account" required data-error="ac03-cr-acct-err"></select>
<p class="ac-stamp-error" id="ac03-cr-acct-err" hidden>错误：请选择 Credit 科目。</p>
<div class="ac-stamp-acct-info is-empty" data-stamp-cr-info></div>
</div>
<div class="ac-stamp-field">
<div class="ac-stamp-label-row"><label for="ac03-cr-amt">Credit 金额（<span data-stamp-unit>港元</span>）*</label><span class="ac-stamp-mirror-hint">默认同步 Dr，可单独改写</span></div>
<input id="ac03-cr-amt" name="cr_amount" type="text" inputmode="numeric" pattern="[0-9,]+" required autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="done" data-error="ac03-cr-amt-err">
<p class="ac-stamp-error" id="ac03-cr-amt-err" hidden>错误：请输入大于 0 的数字金额。</p>
</div>
</fieldset>
</div>
<div class="ac-stamp-actions">
<button type="submit" class="ac-stamp-submit">落印校验</button>
<button type="button" class="ac-stamp-swap" data-stamp-swap>⇄ 互换 Dr / Cr</button>
<button type="button" class="ac-stamp-reset" data-stamp-reset>清空本题</button>
</div>
</form>
<p class="ac-quiz-feedback" data-stamp-feedback role="status" aria-live="polite" hidden></p>
<div class="ac-stamp-next-wrap" data-stamp-next-wrap hidden><button type="button" class="ac-stamp-next" data-stamp-next>下一题 →</button></div>
<div class="ac-stamp-preview" data-stamp-preview hidden></div>
</div>
<script type="application/json">
{
  "jurisLabel": "选择考试法域",
  "defaultJurisdiction": "hk",
  "jurisdictions": [
    {
      "id": "hk",
      "label": "香港 · HKICPA / ACCA",
      "short": "香港",
      "badge": "香港考区 · HKICPA / ACCA",
      "unit": "港元",
      "accounts": [
        {"id": "cash", "label": "1010 银行存款", "group": "资产", "shortKind": "银行存款", "normal": "dr", "desc": "公司对公银行账户可用资金，属流动资产。"},
        {"id": "ar", "label": "1120 应收账款", "group": "资产", "shortKind": "应收账款", "normal": "dr", "desc": "客户赊销尚未收回的款项，属流动资产。"},
        {"id": "inv", "label": "1400 库存商品", "group": "资产", "shortKind": "库存商品", "normal": "dr", "desc": "验收入库待售的商品存货，属流动资产。"},
        {"id": "ppe", "label": "1600 办公设备", "group": "资产", "shortKind": "办公设备", "normal": "dr", "desc": "长期使用的服务器与测试设备，属非流动资产。"},
        {"id": "ap", "label": "2010 应付账款", "group": "负债", "shortKind": "应付账款", "normal": "cr", "desc": "已取得正式发票、尚未支付给供应商的欠款。"},
        {"id": "grni", "label": "2090 货到未开票暂估（GRNI）", "group": "负债", "shortKind": "GRNI 暂估负债", "normal": "cr", "desc": "货已验收入库但尚未收到商业发票时的月末暂估流动负债。"},
        {"id": "opex", "label": "6010 运营及薪酬费用", "group": "费用", "shortKind": "运营费用", "normal": "dr", "desc": "当期消耗的广告推广、租金及日常办公期间费用。"},
        {"id": "suspense", "label": "9999 暂记账户（Suspense）", "group": "过渡科目", "shortKind": "暂记账户", "normal": "dr", "desc": "试算表失衡时临时挂账找平差额的过渡科目，本身无固定本位方向（本题因原表 Cr 偏高暂挂 Dr 余额），查清错账后必须清零。"}
      ],
      "tasks": [
        {
          "num": "01",
          "group": "HKICPA / ACCA · 2× 反向更正",
          "short": "双向颠倒",
          "prompt": "收到客户启德工业电汇回款 <strong class=\"ac-hl-amt\">50,000 港元</strong>，出纳错记成 <strong class=\"ac-hl-key\">Dr 1120 应收账款 50,000 ／ Cr 1010 银行存款 50,000</strong>。请录入<strong class=\"ac-hl-key\">一步净额更正分录</strong>（提示：想想只填 50,000 会怎样）。",
          "amount": 100000,
          "hideQuickAmount": true,
          "dr": "cash",
          "cr": "ar",
          "amountTraps": {
            "50000": "50,000 仅把原来的错误分录冲回归零，还没把真实的 50,000 回款录进账本；一步净额更正须填原额 2 倍（100,000 港元）。"
          },
          "note": "双向颠倒令两个账户各偏离 2 倍，一步净额更正按 100,000 落印，等价于先冲 50,000 归零再补录正确 50,000。"
        },
        {
          "num": "02",
          "group": "HKICPA / ACCA · Suspense 清零",
          "short": "清空暂记",
          "prompt": "试算表不平，先挂出 <strong class=\"ac-hl-key\">9999 暂记账户 Debit 余额 24,000 港元</strong>。查明系偿还供应商货款 <strong class=\"ac-hl-amt\">12,000 港元</strong>时银行存款已正确记 Cr，应付账款却被误贴进了 <strong class=\"ac-hl-key\">Cr 栏 12,000</strong>。请录入清空暂记账户的更正分录。",
          "amount": 24000,
          "hideQuickAmount": true,
          "dr": "ap",
          "cr": "suspense",
          "amountTraps": {
            "12000": "应付账款本应 Dr 12,000 却错贴 Cr 12,000，单边差额是原数 2 倍（24,000），须用 24,000 才能把应付还原且将暂记账户清零。"
          },
          "traps": {
            "ap|cash": "银行存款当初已经正确记入了 Credit 栏，切勿重复动银行存款；本次应 Cr 清零 9999 暂记账户。"
          },
          "note": "只调出错的单边账户（Dr 应付账款 24,000），另一边 Cr 清零暂记账户 24,000，银行存款保持不动。"
        },
        {
          "num": "03",
          "group": "HKICPA / ACCA · 原则错记重分类",
          "short": "设备归位",
          "prompt": "本月购入一台使用寿命 3 年的测试服务器 <strong class=\"ac-hl-amt\">60,000 港元</strong>，银行付款无误，但 Debit 栏误记进了 <strong class=\"ac-hl-key\">6010 运营及薪酬费用</strong>。请录入一步净额重分类分录（折旧留待期末调整）。",
          "amount": 60000,
          "dr": "ppe",
          "cr": "opex",
          "traps": {
            "ppe|cash": "购置款早已从银行付清且 1010 银行存款记账正确，重分类只需从费用调回设备，不动现金。"
          },
          "note": "同在左端的错误重分类不触及现金，一步把 60,000 从运营费用抽屉转回办公设备资产。"
        },
        {
          "num": "04",
          "group": "HKICPA / ACCA · 审计留痕反冲",
          "short": "重复账单",
          "prompt": "核对供应商对账单发现，一张 <strong class=\"ac-hl-amt\">40,000 港元</strong>广告外包赊账发票被重复过账两遍（Dr 运营费用 ／ Cr 应付账款）。按港美主流留痕做法，录入蓝字反向冲正分录。",
          "amount": 40000,
          "dr": "ap",
          "cr": "opex",
          "traps": {
            "ap|cash": "该广告账单系赊账尚未付款，重复记的是费用与应付账款，冲销应 Cr 6010 运营及薪酬费用。"
          },
          "note": "保留原错误凭证不动，新录一张反向凭证并交叉索引原凭证号，冲减多记的应付账款与费用。"
        },
        {
          "num": "05",
          "group": "HKICPA / ACCA · 截止测试暂估",
          "short": "年末 GRNI",
          "prompt": "12 月 30 日仓库已验收入库东岸配件发来的转售硬件 <strong class=\"ac-hl-amt\">45,000 港元</strong>，但商业发票次年 1 月 8 日才寄达。请录入年末<strong class=\"ac-hl-key\">货到未开票暂估</strong>分录。",
          "amount": 45000,
          "dr": "inv",
          "cr": "grni",
          "traps": {
            "inv|ap": "尚未取得供应商正式发票前，规范的香港与国际实务先挂 2090 货到未开票暂估（GRNI），待次月到票再清算转入正式应付账款。"
          },
          "note": "货已入库必须按截止日确认库存商品与 GRNI 暂估负债，防止盘点与进货错位虚增毛利。"
        }
      ]
    },
    {
      "id": "prc",
      "label": "中国大陆 · 注册会计师 CPA",
      "short": "大陆",
      "badge": "中国大陆考区 · 注册会计师 CPA",
      "unit": "元",
      "accounts": [
        {"id": "cash", "label": "1002 银行存款", "group": "资产", "shortKind": "银行存款", "normal": "dr", "desc": "企业对公基本户或一般户银行存款。"},
        {"id": "ar_a", "label": "1122-A 应收账款—客户甲", "group": "资产", "shortKind": "应收—客户甲", "normal": "dr", "desc": "客户甲的往来应收明细账。"},
        {"id": "ar_b", "label": "1122-B 应收账款—客户乙", "group": "资产", "shortKind": "应收—客户乙", "normal": "dr", "desc": "客户乙的往来应收明细账。"},
        {"id": "inv", "label": "1405 库存商品", "group": "资产", "shortKind": "库存商品", "normal": "dr", "desc": "验收入库待售的库存商品成本（一般纳税人按不含税价核算）。"},
        {"id": "ppe", "label": "1601 固定资产", "group": "资产", "shortKind": "固定资产", "normal": "dr", "desc": "使用寿命超一个会计年度的设备与仪器原值。"},
        {"id": "ap", "label": "2202 应付账款", "group": "负债", "shortKind": "应付账款", "normal": "cr", "desc": "采购商品或接受劳务应付给供应商的款项。"},
        {"id": "ap_est", "label": "2202-暂估 应付账款—暂估入库", "group": "负债", "shortKind": "应付—暂估", "normal": "cr", "desc": "月末货到票未到时按不含税合同价暂估挂账的应付明细。"},
        {"id": "contract_liab", "label": "2205 合同负债", "group": "负债", "shortKind": "合同负债", "normal": "cr", "desc": "已收客户货款或定金、尚未转移商品控制权的履约义务（不含税）。"},
        {"id": "rev", "label": "6001 主营业务收入", "group": "损益", "shortKind": "主营业务收入", "normal": "cr", "desc": "商品或服务控制权转移时确认的日常经营收入。"},
        {"id": "admin_exp", "label": "6602 管理费用", "group": "损益", "shortKind": "管理费用", "normal": "dr", "desc": "企业行政管理部门发生的日常期间费用。"}
      ],
      "tasks": [
        {
          "num": "01",
          "group": "中国大陆 CPA · 2026 增值税法暂估",
          "short": "不含税暂估",
          "prompt": "一般纳税人月末验收入库商品，合同<strong class=\"ac-hl-key\">不含税价 100,000 元</strong>（适用 13% 增值税，价税合计 <strong class=\"ac-hl-amt\">113,000 元</strong>），截至月底数电专票尚未到达。请做月末暂估入库分录。",
          "amount": 100000,
          "hideQuickAmount": true,
          "dr": "inv",
          "cr": "ap_est",
          "amountTraps": {
            "113000": "取得数电专票确认抵扣前既不能提前挂进项税，也不应把 13% 可抵扣税额塞进暂估库存成本；一般纳税人须按不含税价 100,000 元暂估。"
          },
          "traps": {
            "inv|ap": "货到票未到应挂入“2202-暂估 应付账款—暂估入库”明细，便于次月初红字冲回并与正式专票对账。"
          },
          "note": "按不含税合同价 100,000 暂估入库，严禁无专票提前挂 2221 进项税；次月初冲回待专票到齐再正式入账。"
        },
        {
          "num": "02",
          "group": "中国大陆 CPA · 明细账串户重分类",
          "short": "应收串户",
          "prompt": "收到客户甲电汇回款 <strong class=\"ac-hl-amt\">80,000 元</strong>时，原凭证 1002 银行存款记账无误，但 Credit 栏误冲减了<strong class=\"ac-hl-key\">应收账款—客户乙</strong>。请录入一步跨户重分类更正分录。",
          "amount": 80000,
          "dr": "ar_b",
          "cr": "ar_a",
          "traps": {
            "cash|ar_a": "银行存款当初已经正确增加了 80,000，不动 1002 银行存款；只需恢复被错冲的客户乙（Dr）、补冲实际付款的客户甲（Cr）。"
          },
          "note": "串户完全绕开总账试算平衡表，须 Dr 恢复客户乙应收 80,000、Cr 冲减客户甲应收 80,000，使往来账龄与对账单回正。"
        },
        {
          "num": "03",
          "group": "中国大陆 CPA · 固定资产归位",
          "short": "设备重分类",
          "prompt": "当月外购研发检测仪器（不含税价 <strong class=\"ac-hl-amt\">60,000 元</strong>，进项税已合规单列），误将 60,000 元本金记入了 <strong class=\"ac-hl-key\">6602 管理费用</strong>。请录入当期净额重分类分录。",
          "amount": 60000,
          "dr": "ppe",
          "cr": "admin_exp",
          "traps": {
            "ppe|cash": "设备货款已由银行付清且银行存款无误，重分类只需从 6602 管理费用调回 1601 固定资产。"
          },
          "note": "把资本支出从期间费用调回固定资产；实务中大陆软件也可先红字冲原费用再补蓝字固定资产以保持发生额整洁。"
        },
        {
          "num": "04",
          "group": "中国大陆 CPA · 同额易位差额冲回",
          "short": "易位冲差",
          "prompt": "赊购不含税 <strong class=\"ac-hl-amt\">120,000 元</strong>库存商品入库，录单时两边同时易位输成 <strong class=\"ac-hl-key\">210,000 元</strong>（Dr 库存商品 ／ Cr 应付账款，暂不涉税）。若用蓝字反向差额法更正，请填入差额冲回分录。",
          "amount": 90000,
          "hideQuickAmount": true,
          "dr": "ap",
          "cr": "inv",
          "amountTraps": {
            "120000": "120,000 是原始正确采购价；账面已经录了 210,000，只需冲回多记差额 210,000 − 120,000 ＝ 90,000 元。",
            "210000": "冲回 210,000 会把整批真实入库商品全部抹零；只需按多记差额 90,000 冲回即可回到 120,000。"
          },
          "note": "两边同步多记 90,000 不触发试算表警报；蓝字反向冲差 90,000（或大陆惯用红字同向 −90,000）将存货与应付还原至 120,000。"
        },
        {
          "num": "05",
          "group": "中国大陆 CPA · 参照 600519.SH 履约确收",
          "short": "合同负债确收",
          "prompt": "参照 Kweichow Moutai（600519.SH）先款后货模式：此前预收经销商货款并挂入 <strong class=\"ac-hl-key\">2205 合同负债</strong>不含税额 <strong class=\"ac-hl-amt\">100,000 元</strong>，本月商品已发货并获签收（教学简化不含增值税流转）。请录入履约确收分录。",
          "amount": 100000,
          "dr": "contract_liab",
          "cr": "rev",
          "traps": {
            "cash|rev": "货款早在预收日已进银行，发货确收日无新现金流；Debit 栏应冲销 2205 合同负债。"
          },
          "note": "控制权转移瞬间，2205 合同负债由原 Credit 栏翻入 Debit 栏冲减清零，同步确认 6001 主营业务收入。"
        }
      ]
    },
    {
      "id": "us",
      "label": "美国 · US CPA (FAR)",
      "short": "美国",
      "badge": "美国考区 · US CPA (FAR / REG)",
      "unit": "美元",
      "accounts": [
        {"id": "cash", "label": "1010 银行存款（Cash）", "group": "Assets", "shortKind": "银行存款", "normal": "dr", "desc": "公司对公支票账户可用资金。"},
        {"id": "inv", "label": "1400 库存商品（Inventory）", "group": "Assets", "shortKind": "库存商品", "normal": "dr", "desc": "已取得控制权待售存货。"},
        {"id": "ppe", "label": "1600 机器设备（Equipment）", "group": "Assets", "shortKind": "机器设备", "normal": "dr", "desc": "长期使用的生产与测试设备原值。"},
        {"id": "ap", "label": "2010 应付账款（Accounts Payable）", "group": "Liabilities", "shortKind": "应付账款", "normal": "cr", "desc": "完成三单匹配后的正式供应商应付账款。"},
        {"id": "grir", "label": "2090 GR/IR 中转负债（GR/IR Clearing）", "group": "Liabilities", "shortKind": "GR/IR 中转负债", "normal": "cr", "desc": "收货扫描后暂挂、等待供应商账单三单匹配清算的过渡负债。"},
        {"id": "accrued_exp", "label": "2230 应计费用负债（Accrued Expenses）", "group": "Liabilities", "shortKind": "应计费用负债", "normal": "cr", "desc": "期末已发生服务但尚未收到正式账单的应计流动负债。"},
        {"id": "wh_tax", "label": "2250 应交联邦预扣税（Backup Withholding Payable）", "group": "Liabilities", "shortKind": "应交联邦预扣税", "normal": "cr", "desc": "依 IRC § 3406 代扣待缴美国国税局的 24% 备用预扣税负债。"},
        {"id": "opex", "label": "6100 维修及管理费用（Repairs & G&A）", "group": "Expenses", "shortKind": "维修及管理费用", "normal": "dr", "desc": "日常维修、顾问及行政管理期间费用。"},
        {"id": "delivery_exp", "label": "6200 配送费用（Delivery Expense）", "group": "Expenses", "shortKind": "配送费用", "normal": "dr", "desc": "向客户配送包裹发生的第三方物流运输费用。"}
      ],
      "tasks": [
        {
          "num": "01",
          "group": "US CPA FAR · 参照 Macy's (M) 真例",
          "short": "补提配送费",
          "prompt": "参照 <strong class=\"ac-hl-key\">Macy's（M）</strong> 少计小包裹配送费教训：年末拉通承运商对账单，发现本季度已有 <strong class=\"ac-hl-amt\">150,000 美元</strong>已完成包裹配送尚未收到正式账单也未计提。请补录年末应计分录。",
          "amount": 150000,
          "dr": "delivery_exp",
          "cr": "accrued_exp",
          "traps": {
            "delivery_exp|cash": "物流商正式账单尚未寄达付款，银行未流出资金；Credit 栏应挂 2230 应计费用负债。",
            "delivery_exp|ap": "尚未取得正式发票完成三单匹配前，期末预提一般挂 2230 应计费用负债（Accrued Expenses）以与正式 AP 明细区分。"
          },
          "note": "及时核对外部物流商账单并补提应计配送费，是防止费用长期隐匿于试算表之外的关键防线。"
        },
        {
          "num": "02",
          "group": "US CPA FAR · 三单匹配自动清算",
          "short": "GR/IR 清算",
          "prompt": "12 月 29 日仓库扫码入库商品时系统已自动记 Dr Inventory 90,000 ／ Cr <strong class=\"ac-hl-key\">GR/IR 中转负债</strong> 90,000。次月 1 月 5 日收到金额吻合的供应商正式账单 <strong class=\"ac-hl-amt\">90,000 美元</strong>并通过三单匹配，请录入清算转入正式应付的分录。",
          "amount": 90000,
          "dr": "grir",
          "cr": "ap",
          "traps": {
            "inv|ap": "存货早在 12 月 29 日扫码入库时已记入 Dr 存货，本次只需 Dr 清零 GR/IR 中转负债，切勿重复记存货。"
          },
          "note": "到票匹配时 Dr 清空 GR/IR 中转负债、Cr 转入正式 Accounts Payable，避免存货重复入账。"
        },
        {
          "num": "03",
          "group": "US CPA FAR · CapEx 误入费用重分类",
          "short": "设备重分类",
          "prompt": "本月现购一台预计使用 4 年的生产检测设备 <strong class=\"ac-hl-amt\">60,000 美元</strong>，银行付款无误，但原凭证误将设备本金记入了 <strong class=\"ac-hl-key\">6100 维修及管理费用</strong>。请录入调整前一步重分类分录（折旧留待期末计提）。",
          "amount": 60000,
          "dr": "ppe",
          "cr": "opex",
          "traps": {
            "ppe|cash": "货款已从银行真实支付，无需再动 Cash；只需把 60,000 从维修及管理费用重分类至机器设备。"
          },
          "note": "重分类修正原则错记，还原固定资产原值与当期真实费用，后续再按使用年限计提折旧。"
        },
        {
          "num": "04",
          "group": "US CPA FAR · 重复账单留痕反冲",
          "short": "重复账单",
          "prompt": "月结对账发现，一张 <strong class=\"ac-hl-amt\">40,000 美元</strong>外部顾问赊账发票被邮件与系统各录一遍（Dr 维修及管理费用 ／ Cr 应付账款）。严禁删改原凭证，请录入反向冲正分录。",
          "amount": 40000,
          "dr": "ap",
          "cr": "opex",
          "traps": {
            "ap|cash": "该账单尚未付款，冲销重复入账应 Cr 6100 维修及管理费用而非银行存款。"
          },
          "note": "保留原错误凭证与时间戳，新录反向冲正分录交叉索引原编号，守住 SOX 审计线索。"
        },
        {
          "num": "05",
          "group": "US CPA REG / FAR · IRC § 3406 备用预扣",
          "short": "24% 备用预扣",
          "prompt": "2026 年美企已将一名本地独立顾问的 <strong class=\"ac-hl-amt\">10,000 美元</strong>账单挂入 2010 应付账款，因对方拒交 Form W-9，须依 <strong class=\"ac-hl-key\">IRC § 3406</strong> 从应付账款中扣留 <strong class=\"ac-hl-key\">24% 备用预扣税</strong>转挂应交联邦税局负债（余款 7,600 另付）。请录入该笔扣留转挂分录。",
          "amount": 2400,
          "hideQuickAmount": true,
          "dr": "ap",
          "cr": "wh_tax",
          "amountTraps": {
            "10000": "10,000 是顾问全额账单；依 IRC § 3406 扣留转挂 IRS 的备用预扣税仅占 24%（2,400 美元），余款 7,600 另付顾问。",
            "7600": "7,600 是扣除预扣税后付给顾问的净额；本题要求录入从应付账款转挂应交联邦预扣税的 24% 税额（2,400 美元）。"
          },
          "traps": {
            "opex|wh_tax": "顾问服务费 10,000 早前审核账单时已计入费用与应付账款，代扣预扣税是从应付给顾问的欠款中切出 2,400 转欠税局，不重复增加费用。"
          },
          "note": "右端负债内部转移：欠顾问的 2010 应付账款减少 2,400（Dr），同步转挂欠国税局的 2250 应交联邦预扣税（Cr）。"
        }
      ]
    }
  ]
}
</script>
<details class="ac-solution">
<summary>展开三法域全部 15 题完整分录与考点解析</summary>
<div class="ac-solution-body">
<p><strong>香港考区（HKICPA / ACCA · 单位：港元）</strong></p>
<ol>
<li><strong>双向颠倒一步 2× 更正 100,000</strong>：<code>Dr 1010 银行存款 100,000 ／ Cr 1120 应收账款 100,000</code>（50,000 仅归零，100,000 才一步修正）。</li>
<li><strong>清空暂记账户 24,000</strong>：<code>Dr 2010 应付账款 24,000 ／ Cr 9999 暂记账户 24,000</code>（12,000 应付贴反拉出 2 倍 24,000 差额，不动已正确的银行存款）。</li>
<li><strong>设备误入费用重分类 60,000</strong>：<code>Dr 1600 办公设备 60,000 ／ Cr 6010 运营及薪酬费用 60,000</code>（左端内部调回，不动现金）。</li>
<li><strong>重复广告账单反冲 40,000</strong>：<code>Dr 2010 应付账款 40,000 ／ Cr 6010 运营及薪酬费用 40,000</code>（保留原凭证、交叉索引留痕）。</li>
<li><strong>年末 GRNI 暂估入库 45,000</strong>：<code>Dr 1400 库存商品 45,000 ／ Cr 2090 货到未开票暂估（GRNI） 45,000</code>（守住年末截止线）。</li>
</ol>
<p><strong>中国大陆考区（注册会计师 CPA · 单位：元）</strong></p>
<ol>
<li><strong>货到票未到不含税暂估 100,000</strong>：<code>Dr 1405 库存商品 100,000 ／ Cr 2202-暂估 应付账款—暂估入库 100,000</code>（拿到专票认证前严禁提前挂 2221 进项税）。</li>
<li><strong>应收明细串户重分类 80,000</strong>：<code>Dr 1122-B 应收账款—客户乙 80,000 ／ Cr 1122-A 应收账款—客户甲 80,000</code>（不动总账银行存款，修正双户账龄）。</li>
<li><strong>固定资产误入管理费用 60,000</strong>：<code>Dr 1601 固定资产 60,000 ／ Cr 6602 管理费用 60,000</code>（还原资产与当期利润）。</li>
<li><strong>同额易位差额冲回 90,000</strong>：<code>Dr 2202 应付账款 90,000 ／ Cr 1405 库存商品 90,000</code>（210,000 − 120,000 ＝ 90,000；大陆软件亦可红字同向 −90,000）。</li>
<li><strong>合同负债履约确收 100,000</strong>：<code>Dr 2205 合同负债 100,000 ／ Cr 6001 主营业务收入 100,000</code>（对照 600519.SH 先款后货确收机理，无现金流）。</li>
</ol>
<p><strong>美国考区（US CPA FAR / REG · 单位：美元）</strong></p>
<ol>
<li><strong>Macy's 同类补提配送费 150,000</strong>：<code>Dr 6200 配送费用 150,000 ／ Cr 2230 应计费用负债 150,000</code>（年末对账补提，防止少计费用）。</li>
<li><strong>GR/IR 三单匹配清算 90,000</strong>：<code>Dr 2090 GR/IR 中转负债 90,000 ／ Cr 2010 应付账款 90,000</code>（避免重复记入存货）。</li>
<li><strong>设备误记维修费重分类 60,000</strong>：<code>Dr 1600 机器设备 60,000 ／ Cr 6100 维修及管理费用 60,000</code>（折旧留待期末计提）。</li>
<li><strong>重复顾问账单反冲 40,000</strong>：<code>Dr 2010 应付账款 40,000 ／ Cr 6100 维修及管理费用 40,000</code>（守住 SOX 审计线索）。</li>
<li><strong>拒交 W-9 24% 备用预扣 2,400</strong>：<code>Dr 2010 应付账款 2,400 ／ Cr 2250 应交联邦预扣税 2,400</code>（10,000 × 24% ＝ 2,400，由欠供应商转挂欠 IRS，不重复记费用）。</li>
</ol>
</div>
</details>
</div>

<div class="ac-problem ac-widget">
<div class="ac-ex-head"><span class="ac-ex-tag">03 · 跨境与一般纳税人过账实操</span><span class="ac-ex-source">教学设定 · 深圳一般纳税人 10 笔交易过账与香港无增值税对照</span></div>
<p class="ac-ex-prompt">一家中国大陆增值税一般纳税人科技贸易公司（教学设定，往来户名均为教学虚构，单位：人民币元；商品适用 13% 增值税，技术服务适用 6% 增值税，2026 年《增值税法》口径）首月发生以下 <strong>10 笔连续交易</strong>：</p>
<ol>
<li>1 月 2 日，股东电汇注资 800,000 元入公司基本结算户（股东会决议＋银行回单）；</li>
<li>1 月 4 日，现购办公服务器与电脑，取得 13% 数电专票（不含税价 100,000 元、进项税额 13,000 元），银行付讫 113,000 元；</li>
<li>1 月 7 日，向供应商甲（星河电子）赊购转售商品并验收入库，取得 13% 数电专票（不含税 200,000 元、进项税额 26,000 元，价税合计 226,000 元）；</li>
<li>1 月 10 日，与客户 A（前海数科）签技术咨询合同，预收含税服务款 106,000 元（尚未履约亦未开具发票，适用 6% 增值税）；</li>
<li>1 月 15 日，向客户 B（鹏城制造）赊销商品，开具 13% 数电专票（不含税 300,000 元、销项税额 39,000 元），同步结转该批库存商品成本 160,000 元；</li>
<li>1 月 20 日，完成客户 A 咨询项目并取得签章验收单，开具 6% 数电专票（不含税 100,000 元、销项税额 6,000 元）；</li>
<li>1 月 23 日，向供应商乙（粤港物流）赊购当月耗用完毕的行政办公耗材，取得增值税普通发票价税合计 20,000 元（不可抵扣进项）；</li>
<li>1 月 26 日，网银向供应商甲（星河电子）支付货款 126,000 元；</li>
<li>1 月 28 日，收到客户 B（鹏城制造）银行电汇回款 200,000 元；</li>
<li>1 月 31 日，按获批工资表计提当月管理团队薪酬 80,000 元（次月 5 日发放；教学简化暂不拆社保与个税代扣）。</li>
</ol>
<p class="ac-ex-prompt">请完成三项核验：（1）写出全部 10 笔会计分录（注意第 4、6 笔 CAS 14 合同负债不含税与待转销项税额处理）；（2）核平应收账款与应付账款明细账，并编出月末调整前试算平衡表（将 2221 应交增值税进销项轧差列示净余额）；（3）简述若第 2、3 笔发生在香港有限公司，账务与凭证有何区别。</p>
<details class="ac-solution">
<summary>查看分步分录、明细账核平、调整前试算平衡表与香港对照</summary>
<div class="ac-solution-body">
<p><strong>（1）10 笔规范记账分录（单位：元）</strong></p>
<ul>
<li><strong>#1 注资</strong>：Dr 1002 银行存款 800,000 ／ Cr 4001 实收资本 800,000</li>
<li><strong>#2 现购设备（专票抵扣）</strong>：Dr 1601 固定资产 100,000 ＋ 2221 应交税费—应交增值税（进项税额） 13,000 ／ Cr 1002 银行存款 113,000</li>
<li><strong>#3 赊购商品（专票抵扣）</strong>：Dr 1405 库存商品 200,000 ＋ 2221 应交税费—应交增值税（进项税额） 26,000 ／ Cr 2202 应付账款（—星河电子） 226,000</li>
<li><strong>#4 预收咨询款（不含税入合同负债）</strong>：Dr 1002 银行存款 106,000 ／ Cr 2205 合同负债 100,000 ＋ 2221 应交税费—待转销项税额（尚未达纳税义务发生时间、暂挂 2221 的预期税额） 6,000</li>
<li><strong>#5 赊销商品并结转成本</strong>：Dr 1122 应收账款（—鹏城制造） 339,000 ＋ 6401 主营业务成本 160,000 ／ Cr 6001 主营业务收入 300,000 ＋ 2221 应交税费—应交增值税（销项税额） 39,000 ＋ 1405 库存商品 160,000</li>
<li><strong>#6 验收确收并开专票</strong>：Dr 2205 合同负债 100,000 ＋ 2221 应交税费—待转销项税额 6,000 ／ Cr 6001 主营业务收入 100,000 ＋ 2221 应交税费—应交增值税（销项税额） 6,000</li>
<li><strong>#7 赊购耗材（普票不可抵扣）</strong>：Dr 6602 管理费用 20,000 ／ Cr 2202 应付账款（—粤港物流） 20,000</li>
<li><strong>#8 支付货款</strong>：Dr 2202 应付账款（—星河电子） 126,000 ／ Cr 1002 银行存款 126,000</li>
<li><strong>#9 收到回款</strong>：Dr 1002 银行存款 200,000 ／ Cr 1122 应收账款（—鹏城制造） 200,000</li>
<li><strong>#10 计提薪酬</strong>：Dr 6602 管理费用 80,000 ／ Cr 2211 应付职工薪酬 80,000</li>
</ul>
<p><strong>（2）明细统驭核对与调整前试算平衡表（单位：元）</strong></p>
<ul>
<li><strong>应收账款明细核对</strong>：鹏城制造 339,000 − 200,000 ＝ <strong>139,000</strong>；前海数科 0，合计 <strong>139,000 ≡ 总账 1122</strong>。</li>
<li><strong>应付账款明细核对</strong>：星河电子 226,000 − 126,000 ＝ <strong>100,000</strong>；粤港物流 <strong>20,000</strong>，合计 <strong>120,000 ≡ 总账 2202</strong>。</li>
<li><strong>增值税净额核对</strong>：销项税额 45,000（Cr） − 进项税额 39,000（Dr） ＝ <strong>6,000（Cr，本月应纳增值税净额）</strong>；待转销项税额已清零（6,000 − 6,000 ＝ 0）。</li>
<li><strong>调整前试算平衡表（净额列示 2221）</strong>：
  <ul>
  <li><strong>Debit 栏合计 1,406,000</strong>：1002 银行存款 867,000 ＋ 1122 应收账款 139,000 ＋ 1405 库存商品 40,000 ＋ 1601 固定资产 100,000 ＋ 6401 主营业务成本 160,000 ＋ 6602 管理费用 100,000。</li>
  <li><strong>Credit 栏合计 1,406,000</strong>：2202 应付账款 120,000 ＋ 2211 应付职工薪酬 80,000 ＋ 2221 应交税费（净） 6,000 ＋ 4001 实收资本 800,000 ＋ 6001 主营业务收入 400,000。</li>
  <li>若试算表在月末结转前把 2221 进项（Dr 39,000）与销项（Cr 45,000）分栏列示，则两栏合计为 <strong>1,445,000 ＝ 1,445,000</strong>，同样严密配平。</li>
  </ul>
</li>
</ul>
<p><strong>（3）香港有限公司口径对照</strong></p>
<p>香港不征收增值税，第 2 笔与第 3 笔不存在 13% 进项税分拆，商业发票总额直接进入固定资产或库存商品成本；凭证侧也无“专票可抵扣 vs 普票不可抵扣”之分，审核重心转向 PO、Commercial Invoice、仓库签收单与银行电汇水单的商业闭环。</p>
</div>
</details>
</div>

调整前试算平衡表只完成日常单据的算术检验；下一篇 AC-04《期末调整、关账结转与三张报表的生成》将承接这张试算表，补齐折旧、预提、递延摊销与损益结转，完整组装三张财务报表。

[^luckin-sec]: U.S. Securities and Exchange Commission (SEC), [Luckin Coffee Agrees to Pay \$180 Million Penalty to Settle Accounting Fraud Charges](https://www.sec.gov/newsroom/press-releases/2020-319)（Release 2020-319，2020 年 12 月 16 日；载明 2019 年 4 月至 2020 年 1 月虚构逾 3 亿美元零售收入、虚增逾 1.90 亿美元费用并伪造银行对账单与第三方收据）。
[^adm-restatement]: Archer-Daniels-Midland Company（ADM），[Form 10-K / Form 10-Q Restatement Filings](https://www.sec.gov/edgar/browse/?CIK=0000007084)（2024–2025 年关于 Nutrition 分部间交易重述及确认对合并利润表、合并资产负债表与合并现金流量表总额无影响的公开披露；2026 年 1 月 27 日 ADM 就该事项与 SEC 以 4,000 万美元达成民事和解，美国司法部同步结束刑事调查）。
[^hk-cap622-51c]: 香港法例第 622 章《公司条例》（Companies Ordinance, Cap. 622）ss. 373、374、377（[电子版香港法例](https://www.elegislation.gov.hk/hk/cap622)）及第 112 章《税务条例》（Inland Revenue Ordinance, Cap. 112）s. 51C（[香港税务局业务记录保存指引与电子报税路线图](https://www.ird.gov.hk/eng/tax/bus_e_filing.htm)）。
[^prc-accounting-law]: 全国人民代表大会常务委员会，《关于修改〈中华人民共和国会计法〉的决定》（2024 年 6 月 28 日通过，2024 年 7 月 1 日施行，第 8、13、14 条）。
[^prc-efapiao]: 国家税务总局，《关于推广应用全面数字化电子发票的公告》（国家税务总局公告 2024 年第 11 号，自 2024 年 12 月 1 日起全国正式推广应用）。
[^prc-vat-2026]: 全国人民代表大会常务委员会，《中华人民共和国增值税法》（2024 年 12 月 25 日通过，自 2026 年 1 月 1 日起施行）及国务院令第 826 号《实施条例》。
[^prc-28-notice]: 国家税务总局，《企业所得税税前扣除凭证管理办法》（国家税务总局公告 2018 年第 28 号）。
[^prc-edocs-2025]: 财政部、国家税务总局、国家档案局等九部门，《关于推广应用电子凭证会计数据标准的通知》（财会〔2025〕9 号），及财政部、国家档案局令第 79 号《会计档案管理办法》、财会〔2020〕6 号文与 DA/T 94-2022《电子会计档案管理规范》。
[^us-irs-583]: Internal Revenue Service (IRS), [Publication 583: Starting a Business and Keeping Records](https://www.irs.gov/publications/p583)（IRC § 6001、Rev. Proc. 98-25 与 Rev. Proc. 97-22）及 Sarbanes-Oxley Act § 802（18 U.S.C. § 1520 / SEC Rule 2-06）。
[^prc-2026-10]: 财政部、国家税务总局，《关于增值税法施行后增值税优惠政策衔接事项的公告》（财政部 税务总局公告 2026 年第 10 号，2026 年 1 月 1 日至 2027 年 12 月 31 日统一承接原 2023 年第 19 号公告小规模纳税人 3% 征收率减按 1% 及月 10 万／季 30 万元内免税政策，并将按次纳税起征点提高至每次／日销售额 1,000 元）；国家税务总局公告 2018 年第 28 号第 9、14、15、17 条、《中华人民共和国民法典》第 599 条及香港《税务条例》（Cap. 112）ss. 16(1)、51C、82A。
[^us-w9-cohan]: Internal Revenue Service (IRS), IRC § 3406（Form W-9 与 24% Backup Withholding，2026 纳税年度起 Form 1099-NEC 申报门槛提高至 2,000 美元）、IRC § 6050W（信用卡与第三方支付平台走 Form 1099-K 申报，买方免报 Form 1099-NEC）、*Cohan v. Commissioner*, 39 F.2d 540 (2d Cir. 1930) 及 IRC § 274(d) 严格凭据限制。
[^macys-sec]: Macy's, Inc.（M），[Form 8-K & Q3 FY2024 Independent Investigation Disclosures](https://www.sec.gov/edgar/browse/?CIK=0000794367)（2024 年 11 月 25 日初步披露 1.32–1.54 亿美元与 2024 年 12 月 11 日独立调查最终确认 2021 Q4 至 2024 Q3 累计少计约 1.51 亿美元小包裹配送费）。
