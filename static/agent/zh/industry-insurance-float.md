# 保险业：浮存金、综合成本率与准备金

以 BRK、CB 与 PGR 2025 年报实数拆解保险业原生机制：浮存金负成本杠杆、综合成本率与 CAY ex-Cat、短尾与长尾准备金开发周期，以及为何保险估值锚定 P/B 与 ROE。

Entry: zh-industry-insurance-float | Node: NB-N08 | Language: zh | Editorial revision: 2026-11-28

[网页原文](https://ou-liu-red-sugar.github.io/zh/notebook/industry-insurance-float/) · [纯正文与脚注](https://ou-liu-red-sugar.github.io/llms/zh/notebook/industry-insurance-float.md) · [Agent 索引](https://ou-liu-red-sugar.github.io/agent/zh/index.md)

## 按节读取

- [浮存金：先收钱的循环负债池](https://ou-liu-red-sugar.github.io/agent/zh/read/industry-insurance-float/nb-n08-float.md)
- [综合成本率：剥离天气运气与渠道结构](https://ou-liu-red-sugar.github.io/agent/zh/read/industry-insurance-float/nb-n08-combined.md)
- [准备金周期：短尾看快纠错，长尾防爆雷](https://ou-liu-red-sugar.github.io/agent/zh/read/industry-insurance-float/nb-n08-reserves.md)
- [估值尺子：为何看 `P/B` 与 `ROE` 而非单年 `P/E`](https://ou-liu-red-sugar.github.io/agent/zh/read/industry-insurance-float/nb-n08-valuation.md)

单节文件保留本节引用的脚注。下文收录原稿，文后列出核对资料。

## Supplied entry
普通企业借钱扩张要付利息，到期还得还本；保险公司却能先从成千上万名投保人手里收进保费，把钱投入债券等生息资产（受监管风险资本金 RBC 约束，险企投资组合通常以固定收益为主，大幅配置股票的 Berkshire Hathaway 属于少数），等到日后出险再赔付。Berkshire Hathaway（BRK.A／BRK.B）在 2025 年末手里握着约 **1,760 亿美元**保险浮存金，当年不但一分钱利息没付，还从承保端净赚 94.6 亿美元税前利润，再叠加 125.1 亿美元税后保险投资收益。[^brk]

前序主线[《客户、产品与收费方式》](/zh/notebook/customers-products-pricing/#nb-d01-finance-flow)和[《收入增长与市场预期》](/zh/notebook/revenue-growth-expectations/#nb-d02-fin-revenue)已经立住了保险账本的底线：签单保费要随保障期分摊确认，收进来的钱同时挂着巨额未来赔付负债。作为独立行业深潜专题，本篇拆解保险业独有的四套核心机制：**浮存金成本、综合成本率拆解、长短尾准备金周期，以及为何保险估值要盯 `P/B` 与 `ROE`**。

## 浮存金：先收钱的循环负债池 {#nb-n08-float}

保险业常说的**浮存金（Float）**，既属于负债而不属于股东自有资本，又因为老保单赔付的同时源源不断有新保单续费进账，在稳健经营的险企账上呈现出类似“循环永续资金池”的特征。按照 BRK 2025 年报的定义，浮存金主体由**未付赔款及理赔费用准备金**、**未赚保费**与寿险／年金给付负债构成，再减去应收保费、应收再保险赔款及递延保单获取成本（DAC）。[^brk] 需要划清子行业边界：下文围绕综合成本率、巨灾赔付率与准备金开发三角的分析，主要适用于**财产与意外险（P&C）及再保险公司**；寿险／年金公司重在利差管理、久期匹配与退保挤兑，健康险则盯紧医疗赔付率（MLR），不能混用同一套财险标尺。

<figure class="flow-figure" id="nb-n08-float-cycle">
<div class="ff-head"><p class="ff-title">保险双引擎闭环：先收保费沉淀浮存金，承保决定资金成本（BRK 2025）</p><span class="ff-sub">承保盈利 94.6 亿 ÷ 平均浮存金 1,735 亿 ≈ 负 5.5% 资金成本</span></div>
<div class="nb-fig-stage">
<div class="nb-fork">
  <div class="nb-step">
    <p class="nb-step-title">投保人预缴</p>
    <p class="nb-step-text">先收保费、后赔付</p>
  </div>
  <span class="nb-arrow" aria-hidden="true"></span>
  <div class="nb-step is-core">
    <p class="nb-step-title">浮存金负债池</p>
    <p class="nb-kpi-big">1,760 亿美元</p>
    <p class="nb-step-foot">未付赔款＋未赚保费</p>
  </div>
  <span class="nb-arrow" aria-hidden="true"></span>
  <div class="nb-branches">
    <div class="nb-step is-solid-core">
      <p class="nb-step-title">承保利润（成本 −5.5%）</p>
      <p class="nb-kpi-big">税前 94.6 亿美元</p>
    </div>
    <div class="nb-step is-warn">
      <p class="nb-step-title">保险投资收益</p>
      <p class="nb-kpi-big">税后 125.1 亿美元</p>
    </div>
  </div>
</div>
</div>
<figcaption>数据来自 BRK FY2025 Form 10-K（K-35、K-40）。平均浮存金取 2024 年末 1,710 亿与 2025 年末 1,760 亿均值 1,735 亿美元；一旦综合成本率突破 100%，浮存金成本即转正。</figcaption>
</figure>

看懂浮存金，千万不要把它误解成“白捡的无风险杠杆”。这笔钱到底便不便宜、安不安全，完全取决于**承保结果**与**留存稳定性**两条底线。<span data-text-versions id="nb-n08-float-text-1">浮存金成本由税前承保盈亏除以平均浮存金衡量；只有当综合成本率长期压在 100% 以下时，它才变成负成本资金<span data-text-detail>（以 BRK 2025 为例，税前承保盈利 94.6 亿美元除以 2024—2025 年末浮存金均值 1,735 亿美元，对应约 −5.5% 的负成本；同期 Chubb 账上未付赔款准备金 880.2 亿加未赚保费 262.8 亿支撑起 1,687 亿美元投资资产，在 85.7% 综合成本率下实现承保与投资双轮盈利。反过来，如果一家公司为冲规模乱降价、把综合成本率做到 105%，浮存金成本便转为正值（实际资金成本还取决于已赚保费与浮存金之比），且随时可能因客户流失或集中理赔骤然缩水）</span>。[^cb]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 综合成本率：剥离天气运气与渠道结构 {#nb-n08-combined}

衡量一家财险公司承保端到底赚不赚钱，行业通用尺子是**综合成本率（Combined Ratio, CR）**：

\[
\text{综合成本率} = \underbrace{\frac{\text{已发生赔款及理赔费用}}{\text{已赚保费}}}_{\text{赔付率（Loss Ratio）}} + \underbrace{\frac{\text{保单获取费} + \text{行政管理费}}{\text{已赚保费}}}_{\text{费用率（Expense Ratio）}}.
\]

综合成本率低于 100% 意味着承保盈利，高于 100% 则承保亏损。不过，直接拿两家公司的总综合成本率横向比高下，很容易掉进两个坑：**渠道费用结构不同**，以及**单年巨灾与往年准备金释放的噪音**。把全球商业财险龙头 Chubb（CB）与 BRK 旗下三大承保板块摆在同一张图上，差异立刻现形。[^cb]<sup>，</sup>[^brk]

<figure class="flow-figure" id="nb-n08-combined-ratio" data-ff-views>
<div class="ff-head"><p class="ff-title">综合成本率透视镜：剥离巨灾与渠道费用结构（2025）</p><div class="ff-switch" role="group" aria-label="切换保险公司视图" hidden><button type="button" data-ff-view-choice="cb" aria-pressed="true">CB 85.7% 拆解</button><button type="button" data-ff-view-choice="brk" aria-pressed="false">BRK 渠道对照</button></div></div>
<div class="nb-fig-stage" data-ff-only="cb">
<div class="nb-wf">
  <div class="nb-wf-row"><span class="nb-wf-lbl">当年正常赔付</span><span class="nb-wf-meta"><strong>55.3%</strong></span><div class="nb-wf-track" aria-hidden="true"><i class="nb-wf-mark" style="--x:95.24%;--mark-c:#b5483a"></i><i class="nb-wf-bar" style="--start:0%;--len:52.67%;--bar-c:#6b9f8c"></i></div></div>
  <div class="nb-wf-row"><span class="nb-wf-lbl" style="color:#b5483a">+ 巨灾赔付</span><span class="nb-wf-meta"><strong class="is-neg">+6.3%</strong></span><div class="nb-wf-track" aria-hidden="true"><i class="nb-wf-mark" style="--x:95.24%;--mark-c:#b5483a"></i><i class="nb-wf-bar" style="--start:52.67%;--len:6.00%;--bar-c:#c98878"></i></div></div>
  <div class="nb-wf-row"><span class="nb-wf-lbl">− 往年释放</span><span class="nb-wf-meta"><strong>−2.5%</strong><span>保守释放 · 报告赔付 59.1%</span></span><div class="nb-wf-track" aria-hidden="true"><i class="nb-wf-mark" style="--x:95.24%;--mark-c:#b5483a"></i><i class="nb-wf-bar" style="--start:56.29%;--len:2.38%;--bar-c:#23695a"></i></div></div>
  <div class="nb-wf-row"><span class="nb-wf-lbl" style="color:#8f6033">+ 费用率</span><span class="nb-wf-meta"><strong class="is-warn">26.6%</strong><span>佣金＋管理</span></span><div class="nb-wf-track" aria-hidden="true"><i class="nb-wf-mark" style="--x:95.24%;--mark-c:#b5483a"></i><i class="nb-wf-bar" style="--start:56.29%;--len:25.33%;--bar-c:#a8743f"></i></div></div>
  <div class="nb-wf-row"><span class="nb-wf-lbl">合计 85.7%</span><span class="nb-wf-meta"><strong>赚 14.3%</strong><span>距 100% 盈亏线</span></span><div class="nb-wf-track" aria-hidden="true"><i class="nb-wf-mark" style="--x:95.24%;--mark-c:#b5483a"></i><i class="nb-wf-bar" style="--start:0%;--len:81.62%;--bar-c:#23695a"></i><i class="nb-wf-bar" style="--start:81.62%;--len:13.62%;--bar-c:#d4e8de"></i></div></div>
  <div class="nb-wf-scale-wrap"><div class="nb-div-scale" aria-hidden="true"><span style="left:0%;transform:none">0%</span><span style="left:47.62%">50%</span><span class="is-warn" style="left:95.24%;transform:translateX(-100%)">100% 盈亏线</span></div></div>
</div>
</div>
<div class="nb-fig-stage" data-ff-only="brk" hidden>
<div class="nb-wf">
  <div class="nb-legend-row">
    <span class="nb-legend-item"><i class="nb-swatch" style="--c:#23695a"></i>赔付率</span>
    <span class="nb-legend-item"><i class="nb-swatch" style="--c:#a8743f"></i>费用率</span>
  </div>
  <div class="nb-wf-row"><span class="nb-wf-lbl">GEICO 直销车险</span><span class="nb-wf-meta"><strong>84.7%</strong><span>赔付 72.3% + 费用 12.4% · 赚 68.2 亿</span></span><div class="nb-wf-track" style="block-size:20px" aria-hidden="true"><i class="nb-wf-mark" style="--x:95.24%;--mark-c:#b5483a"></i><i class="nb-wf-bar" style="--start:0%;--len:68.86%;--bar-c:#23695a"></i><i class="nb-wf-bar" style="--start:69.1%;--len:11.81%;--bar-c:#a8743f"></i></div></div>
  <div class="nb-wf-row"><span class="nb-wf-lbl">BH Primary 商险</span><span class="nb-wf-meta"><strong class="is-warn">95.8%</strong><span>赔付 66.9% + 费用 28.9% · 赚 7.9 亿</span></span><div class="nb-wf-track" style="block-size:20px" aria-hidden="true"><i class="nb-wf-mark" style="--x:95.24%;--mark-c:#b5483a"></i><i class="nb-wf-bar" style="--start:0%;--len:63.71%;--bar-c:#23695a"></i><i class="nb-wf-bar" style="--start:64.0%;--len:27.52%;--bar-c:#a8743f"></i></div></div>
  <div class="nb-wf-scale-wrap"><div class="nb-div-scale" aria-hidden="true"><span style="left:0%;transform:none">0%</span><span style="left:47.62%">50%</span><span class="is-warn" style="left:95.24%;transform:translateX(-100%)">100% 盈亏线</span></div></div>
</div>
</div>
<figcaption>点击切换 CB 瀑布拆解与 BRK 渠道对照。CB 当年剔巨灾核心综合成本率（CAY ex-Cat）为 81.9%。数据来自 CB 2025 年报与 BRK FY2025 10-K。</figcaption>
</figure>

切换对比 CB 与 GEICO，就能看清为什么不能单看赔付率：GEICO 走互联网与电话直销，把费用率死死压在 12.4%，即便赔付率高达 72.3%，综合成本率依然只有 84.7%；CB 承保复杂的跨国商业财产与责任险，必须支付经纪人佣金并养专业核保团队，费用率高达 26.6%，所以它把赔付率控制在 59.1% 才拿下 85.7% 的综合成本率。

同样，评估一家险企当下的真实定价能力，不能只看报告综合成本率，还要盯住 **当年剔除巨灾的综合成本率（Current Accident Year ex-Cat Combined Ratio，简称 CAY ex-Cat）**——比如 CB 2025 年为 81.9%。这一指标切掉了老天爷给不给面子（巨灾波动）和过去多提准备金留下的余粮（PPD 释放），直接暴露今年新签保单到底有没有定价纪律。

<span data-text-versions id="nb-n08-combined-text-1">至于 BRK 旗下的 BHRG 追溯再保（Retroactive Reinsurance）连年录得账面承保亏损（2025 年为 −10.7 亿美元），背后是另一套时间价值算盘<span data-text-detail>（追溯再保承接其他保险公司过去已出险、尚未结案的巨额遗留理赔责任，如石棉与环境诉讼。会计规则要求将超出初始保费的预计赔付差额记作递延借项并逐年摊销进承保亏损，BRK 2025 年该项录得 −10.7 亿美元；BRK 明确表示，只要换回的巨额长期浮存金在未来一二十年产生的投资收益远超摊销成本，这笔交易在经济上就划算。但这套逻辑仅适用于资本极厚、投资能力强且封顶限额严密的特大型再保巨头，绝不能拿来替普通直保公司的承保亏损开脱）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 准备金周期：短尾看快纠错，长尾防爆雷 {#nb-n08-reserves}

保险公司损益表里最主观、也最容易藏雷的数字，是**未付赔款及理赔费用准备金**。保单售出当年，很多事故已经发生、但客户还没报案（IBNR），或者报了案却要打几年官司才知道最终赔多少钱，公司只能靠精算模型先估一笔费用计入当年成本。

不同险种的理赔尾巴长短天差地别。以个人车险为主的短尾险（如 GEICO 及 Progressive，PGR 明确将全公司日历年综合成本率控制在 96% 及以下置于规模增长之前[^pgr]），修车账单几周到几个月就结清；一旦定价低估了配件通胀，两三个季度内赔付率就会立刻跳升，逼着公司马上向各州监管申请涨价。而商业责任险、医疗责任险与再保险这类长尾险，从承保到最终结案往往跨过五到十年，中途只要遭遇医疗通胀或美国陪审团高额判赔（行业称“社会通胀”），多年前算好的准备金就会大面积穿仓。

<figure class="flow-figure" id="nb-n08-tail-reserves">
<div class="ff-head"><p class="ff-title">短尾车险 vs 长尾责任险：理赔跨度决定准备金风险何时暴露</p><span class="ff-sub">短尾一年内结清、报错快；长尾横跨五至十年，少提准备金会延迟引爆</span></div>
<div class="nb-fig-stage">
<div class="nb-wf">
  <div class="nb-wf-row"><span class="nb-wf-lbl">短尾车险</span><span class="nb-wf-meta"><strong>GEICO／PGR</strong><span>年内绝大部分结清 · 报错快 · 迅速重定价</span></span><div class="nb-wf-track" style="block-size:20px" aria-hidden="true"><i class="nb-wf-bar" style="--start:0%;--len:27.6%;--bar-c:#23695a"></i><i class="nb-wf-bar" style="--start:28.3%;--len:7.3%;--bar-c:#9bc2b0"></i></div></div>
  <div class="nb-wf-row"><span class="nb-wf-lbl" style="color:#b5483a">长尾责任／再保</span><span class="nb-wf-meta"><strong class="is-neg">CB 准备金 880 亿</strong><span>诉讼与通胀拉长尾巴 · 准备金补提或释放区</span></span><div class="nb-wf-track" style="block-size:20px" aria-hidden="true"><i class="nb-wf-bar" style="--start:0%;--len:14.6%;--bar-c:#a8743f"></i><i class="nb-wf-bar" style="--start:15.3%;--len:28.7%;--bar-c:#c98878"></i><i class="nb-wf-bar" style="--start:44.8%;--len:33.3%;--bar-c:#b5483a"></i><i class="nb-wf-bar" style="--start:78.9%;--len:21.1%;--bar-c:#dfb0a6"></i></div></div>
  <div class="nb-wf-scale-wrap"><div class="nb-x-ticks"><span class="is-start" style="--x:0%">第 1 年</span><span style="--x:33%">第 2–3 年</span><span style="--x:63%">第 4–7 年</span><span class="is-end" style="--x:100%">第 8–10 年+</span></div></div>
</div>
</div>
<figcaption>CB 2023—2025 年连续三年录得往年准备金有利释放（−1.9%、−2.0%、−2.5%）；若激进少提，则会在第 4–7 年集中补提冲击利润。</figcaption>
</figure>

正因准备金靠估算，研究长尾险企时必须追踪连续五到十年的<strong>往年准备金开发（Prior Period Development, PPD）</strong>记录：常年出现有利释放（如 CB 2023—2025 年分别释放 1.9%、2.0% 与 2.5%）通常说明初始提取留有安全垫；一旦一家成长飞快的险企连续在多个历史承保年度出现不利补提，往往意味着早年的“高增长＋低综合成本率”靠的是少提准备金透支未来。

此外，保险公司常通过购买<strong>再保险（Reinsurance）</strong>把极端飓风、地震或超额巨灾切分出去，降低单次事件击穿净资产的概率。但核对分出再保时要守住一条法律边界：再保险只分担风险与赔款补偿，**原保险人对投保人的法定赔付义务并未解除**；如果极端灾难同时拖垮了二三线再保对手，账单仍会原路弹回自己账上。

## 估值尺子：为何看 `P/B` 与 `ROE` 而非单年 `P/E` {#nb-n08-valuation}

普通消费或软件股常用市盈率（`P/E`）衡量估值，但把单年 `P/E` 套到保险股上经常失灵：一次罕见飓风会把优秀险企的当年利润腰斩，让 `P/E` 瞬间显得奇贵；反过来，风调雨顺叠加大额准备金释放与股票公允价值浮盈，又会让周期顶部的保险股看起来只有几倍 `P/E`。

专业研究因此把核心尺子移回资产负债表——盯着**每股账面净资产（BVPS）的长期复利速度**与**跨周期可持续 ROE**，再对照市净率（`P/B`）。

<figure class="flow-figure" id="nb-n08-pb-roe">
<div class="ff-head"><p class="ff-title">保险股估值路径：从承保纪律与投资杠杆落回 P/B 与 ROE（CB 2025）</p><span class="ff-sub">单年 P/E 易受巨灾与股票浮盈扰动，净资产复利与跨周期 ROE 才是硬尺子</span></div>
<div class="nb-fig-stage">
<div class="nb-flow">
  <div class="nb-step is-core">
    <p class="nb-step-title">1. 跨周期承保</p>
    <p class="nb-kpi-big">核心 CR 81.9%</p>
    <p class="nb-step-foot">看 5–10 年定价纪律</p>
  </div>
  <span class="nb-arrow" aria-hidden="true"></span>
  <div class="nb-step is-warn">
    <p class="nb-step-title">2. 浮存金投资杠杆</p>
    <p class="nb-kpi-big">2.29× 投资资产</p>
    <p class="nb-step-foot">查久期、信用与巨灾</p>
  </div>
  <span class="nb-arrow" aria-hidden="true"></span>
  <div class="nb-step is-solid-core">
    <p class="nb-step-title">3. 锚定 P/B 与 ROE</p>
    <p class="nb-kpi-big">ROE 15.0%</p>
    <p class="nb-step-foot">核心 ROTE 20.5% · 剔 AOCI</p>
  </div>
</div>
</div>
<figcaption>数据来自 CB 2025 Annual Report（BVPS 188.59 美元、剔 AOCI 为 201.31 美元；总投资 1,687 亿 ÷ 股东权益 738 亿 ≈ 2.29×）。</figcaption>
</figure>

<span data-text-versions id="nb-n08-val-text-1">读保险股的账面净资产时，还要额外剥离一次债券利率波动（AOCI）<span data-text-detail>（保险公司持有大量可供出售债券，市场利率上升时债券账面市值下跌，会通过其他综合收益累计额 AOCI 暂时拉低报告净资产；在资产负债久期匹配（ALM）严谨、且不会因大额退保挤兑或连续巨灾被迫低位斩仓的前提下，持有到期可按面值收回本息、账面浮亏随到期日临近逐步回补；不过即便不必亏本卖出，把资金长期锁在低票息旧债上、同时面对通胀推高的理赔成本，依然构成真实的机会成本损耗。CB 2025 年报因此并列披露了报告 BVPS 188.59 美元与剔除 AOCI 后的 201.31 美元，同时列示剔除商誉无形资产后的有形每股净资产 126.22 美元与核心 ROTE 20.5%）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

把这三道体检关串成一条研究主线，Agent 在分析任何一家财险或再保险公司时都可以按顺序排查：先翻 5–10 年历史综合成本率与 CAY ex-Cat 判断承保文化，再查往年准备金开发三角表排雷，接着核对投资资产久期、信用评级与巨灾最大可能损失（PML），最后用跨周期 ROE 和 BVPS 复利增速去衡量眼前的 `P/B` 倍数有没有留出安全边际。

如果想把保险的资产负债表逻辑放回更广的跨行业财务框架中对照，可回到[《收入增长与市场预期》](/zh/notebook/revenue-growth-expectations/#nb-d02-fin-revenue)核对金融收入确认边界，或衔接[《三张财报与经营活动》](/zh/notebook/three-financial-statements/)继续打通现金流与资本投入分析。

<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261203p3">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

[^brk]: [Berkshire Hathaway Inc. FY2025 Form 10-K — Insurance Underwriting, Investment Income and Float](https://www.sec.gov/Archives/edgar/data/1067983/000119312526083899/brka-20251231.htm)。年度截至 2025-12-31；K-35–K-40：2025 年末浮存金约 1,760 亿（2024 年末 1,710 亿）、税前承保盈利 94.6 亿（GEICO 68.2 亿／84.7% CR、BH Primary 7.9 亿／95.8% CR、BHRG 18.5 亿含追溯再保 −10.7 亿）、税后保险投资收益 125.1 亿及浮存金定义。
[^cb]: [Chubb Limited 2025 Annual Report — Financial Highlights, Combined Ratio and Balance Sheet](https://www.chubb.com/content/dam/annual-corporate-governance/2026/a-chubb-limited/chubb-limited-annual-report-2025.pdf)。2025 年度；p4、p44、p97：净签单 548.4 亿、净已赚 530.1 亿、P&C 综合成本率 85.7%（赔付 59.1%、获客 18.6%、行政 8.0%；巨灾 6.3%、PPD −2.5%、CAY ex-Cat 81.9%）、P&C 承保利润 65.0 亿、税前投资收益 64.7 亿、总投资 1,687 亿、未付赔款 880.2 亿、未赚保费 262.8 亿、股东权益 737.6 亿、BVPS 188.59（剔 AOCI 201.31）、ROE 15.0%、核心 ROTE 20.5%。
[^pgr]: [The Progressive Corporation FY2025 Form 10-K — Business Strategy and Reserves](https://www.sec.gov/Archives/edgar/data/80661/000008066126000086/pgr-20251231.htm)。年度截至 2025-12-31；全公司日历年综合成本率不超过 96% 的盈利优先纪律、个人车险占比（Personal Lines 占净签单 87%，其中车险占 96%）与总投资 939.5 亿美元。


## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
本篇为保险业独立专题，以 BRK、CB 与 PGR 2025 年一手年报拆解浮存金、综合成本率、准备金开发周期及 P/B 与 ROE 估值框架。讲解时守住三条边界：浮存金属负债而非自有资本，仅当综合成本率长期低于 100% 时才形成负成本；跨险种比较赔付率必须结合渠道费用率与 CAY ex-Cat；再保险分担赔款但不解除原保险人对投保人的法定责任。BRK 追溯再保的账面承保亏损系会计递延摊销与长期浮存金时间价值权衡，不得外推替普通直保亏损辩护。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-red-sugar.github.io/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-n08-brk-10k",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/1067983/000119312526083899/brka-20251231.htm"
      },
      "required_unit": {
        "locator": "FY2025 10-K K-35–K-40 Insurance Underwriting & Float",
        "scope": "2025 年末浮存金 1,760 亿、税前承保 94.6 亿（GEICO 84.7% CR、BH Primary 95.8% CR、BHRG 含追溯再保 −10.7 亿）、税后投资收益 125.1 亿及浮存金组成定义。",
        "purpose": "核对浮存金定义、负成本杠杆计算及短尾／直保／再保结构对照。"
      },
      "title": "Berkshire Hathaway Inc. FY2025 Form 10-K",
      "authors": [
        "Berkshire Hathaway Inc."
      ],
      "version": "FY2025 (ended 2025-12-31)"
    },
    {
      "source_id": "nb-d02-chubb-premiums",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.chubb.com/content/dam/annual-corporate-governance/2026/a-chubb-limited/chubb-limited-annual-report-2025.pdf"
      },
      "required_unit": {
        "locator": "2025 Annual Report p4, p44, p97",
        "scope": "P&C 综合成本率 85.7% 分项（赔付 59.1%、获客 18.6%、行政 8.0%；巨灾 6.3%、PPD −2.5%、CAY ex-Cat 81.9%）、承保与投资收益、未付赔款 880.2 亿、BVPS 与 ROE/ROTE。",
        "purpose": "核对综合成本率逐项拆解、准备金释放及 P/B 与 ROE 估值体检。"
      },
      "title": "Chubb Limited Annual Report 2025 — Premiums; Financial Highlights",
      "authors": [
        "Chubb Limited"
      ],
      "version": "本篇核读：2026-09-27"
    },
    {
      "source_id": "nb-n08-pgr-10k",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.sec.gov/Archives/edgar/data/80661/000008066126000086/pgr-20251231.htm"
      },
      "required_unit": {
        "locator": "FY2025 10-K Item 1 Business & Schedule II",
        "scope": "全公司日历年综合成本率不超过 96% 盈利优先纪律与个人车险短尾结构。",
        "purpose": "对照短尾车险定价纪律与长尾商业责任险的准备金周期差异。"
      },
      "title": "The Progressive Corporation FY2025 Form 10-K",
      "authors": [
        "The Progressive Corporation"
      ],
      "version": "FY2025 (ended 2025-12-31)"
    }
  ],
  "runtime_reading_log": [],
  "optional_readings": [],
  "export_mode": "public"
}
```

## Sources
- [Chubb Limited Annual Report 2025 — Premiums; Financial Highlights](https://www.chubb.com/content/dam/annual-corporate-governance/2026/a-chubb-limited/chubb-limited-annual-report-2025.pdf): 保费定义跨页完整读取，经营增长说明读取对应段落；其他命中页只作定位上下文，不作为新增研究内容。未称304页全文已审读。
- [Berkshire Hathaway Inc. FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1067983/000119312526083899/brka-20251231.htm): Berkshire Hathaway Inc.
- [The Progressive Corporation FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/80661/000008066126000086/pgr-20251231.htm): The Progressive Corporation

## Content relations
```json
[
  {
    "from": "zh-industry-insurance-float",
    "relation": "part_of",
    "to": "topic-N",
    "reason": "主要 topic 归属"
  }
]
```

## Related entries
- [客户、产品与收费方式](https://ou-liu-red-sugar.github.io/zh/notebook/customers-products-pricing/)
- [收入增长与市场预期](https://ou-liu-red-sugar.github.io/zh/notebook/revenue-growth-expectations/)
- [三张财报与经营活动](https://ou-liu-red-sugar.github.io/zh/notebook/three-financial-statements/)
- [利润、资本开支与现金](https://ou-liu-red-sugar.github.io/zh/notebook/profit-capex-cash/)
