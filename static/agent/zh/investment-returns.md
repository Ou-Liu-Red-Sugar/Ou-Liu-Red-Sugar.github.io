# Agent 时代的基本面投资

从一则燃气发电设备订单的垫资低谷与市场计价出发，建立单路径生存底线、风险收益守恒与宽漏斗拐点选股三条基本原则；顺着业务链条说明 Agent 如何辅助跨公司一手研究与多路径推演，客观对照八类主流投资流派的收益机理、禀赋匹配与有舍有得，并展开常见资产工具与全书 80 篇路线。

Entry: zh-investment-returns | Node: NB-A01 | Language: zh | Editorial revision: 2026-11-29

[网页原文](https://ou-liu-red-sugar.github.io/zh/notebook/investment-returns/) · [纯正文与脚注](https://ou-liu-red-sugar.github.io/llms/zh/notebook/investment-returns.md) · [Agent 索引](https://ou-liu-red-sugar.github.io/agent/zh/index.md)

## 按节读取

- [从一则订单公告读起](https://ou-liu-red-sugar.github.io/agent/zh/read/investment-returns/nb-a01-order.md)
- [企业与业务](https://ou-liu-red-sugar.github.io/agent/zh/read/investment-returns/nb-a01-business.md)
- [收入、现金与每股所得](https://ou-liu-red-sugar.github.io/agent/zh/read/investment-returns/nb-a01-money.md)
- [事件、预期与市场计价](https://ou-liu-red-sugar.github.io/agent/zh/read/investment-returns/nb-a01-events.md)
- [Agent 辅助的持续研究](https://ou-liu-red-sugar.github.io/agent/zh/read/investment-returns/nb-a01-agents.md)
- [投资目标、流派版图与资金匹配](https://ou-liu-red-sugar.github.io/agent/zh/read/investment-returns/nb-a01-goals.md)
- [主要资产与投资工具](https://ou-liu-red-sugar.github.io/agent/zh/read/investment-returns/nb-a01-assets.md)
- [这套笔记的路线](https://ou-liu-red-sugar.github.io/agent/zh/read/investment-returns/nb-a01-path.md)

单节文件保留本节引用的脚注。下文收录原稿，文后列出核对资料。

## Supplied entry
<link rel="stylesheet" href="/notebook/intro-interactions.css?v=20261126">
<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261202a">

## 从一则订单公告读起 {#nb-a01-order}

2023 年 11 月，GE Vernova（GEV）宣布取得德国能源公司 EnBW（EBK，德国）的两项燃气发电设备订单。两个项目都要替换燃煤机组，同时供电和供热；GEV 与工程合作方一起提供燃气轮机、配套发电机、工程建设以及此后十年的维护服务。[^gev-order]<sup>，</sup>[^enbw-share]

假如我们正在考虑买入 GEV 的股票，这则利好消息离真正下注还隔着三道现实问题：设备交付前要先垫多少现金，眼前的股价在公告前已经反映了多少预期，以及万一项目延期或市场在回款之前剧烈震荡，自己的账户能否安稳度过低谷而不被迫在底部出局。[^stocks]

顺着这笔订单往深处追，就能串起整套笔记关心的脉络：企业怎样通过上下游把合同变成现金流与每股所得，预期与风险怎样在市场价格里换算，Agent 能怎样帮我们把一手研究持续做宽做深，以及面对市场上各有所长的投资流派与金融工具，一笔独立资金该如何有舍有得地安排进攻与防守。

## 企业与业务 {#nb-a01-business}

买入股票，就等于持有一家企业的一部分股份，分享它的经营剩余也承担经营起伏。[^stocks] 一家大公司常常同时经营多项业务，各块的客户、竞争格局与资金占用差异很大；动手分析时一般先拆出一项主业，顺着采购、交付与收费排开上下游关系，再放回公司整体核算：

<figure class="business-chain" id="nb-a01-gev-chain" aria-labelledby="gev-business-caption">
  <div class="bc-head">
    <p class="bc-title" id="gev-business-caption">GEV 燃气发电设备业务的上下游</p>
    <p class="bc-legend"><span class="bc-key-share">设备与服务</span><span class="bc-key-cash">订单与付款</span></p>
  </div>
  <div class="business-network">
    <div class="business-node" data-business-node="suppliers">
      <span class="business-role">上游</span>
      <strong>材料与零部件<br>供应商</strong>
    </div>
    <div class="business-exchange" aria-label="供应商向 GEV 供货；GEV 向供应商下单并付款">
      <div class="business-flow"><span>供货</span><span class="business-arrow" aria-hidden="true"></span></div>
      <div class="business-flow business-flow-return"><span>订单 · 付款</span><span class="business-arrow" aria-hidden="true"></span></div>
    </div>
    <div class="business-node business-node-focus" data-business-node="gev">
      <span class="business-role">设备业务</span>
      <strong>GEV</strong>
      <span class="business-node-description">燃气发电设备<br>与后续服务</span>
    </div>
    <div class="business-exchange" aria-label="GEV 向电厂项目与运营商提供设备和服务；客户依约下单并付款">
      <div class="business-flow"><span>设备与服务</span><span class="business-arrow" aria-hidden="true"></span></div>
      <div class="business-flow business-flow-return"><span>订单 · 付款</span><span class="business-arrow" aria-hidden="true"></span></div>
    </div>
    <div class="business-node" data-business-node="customers">
      <span class="business-role">客户</span>
      <strong>电厂项目<br>与运营商</strong>
    </div>
    <div class="business-exchange" aria-label="电厂通过电网等环节向终端用电方供电">
      <div class="business-flow"><span>供电</span><span class="business-arrow" aria-hidden="true"></span><span class="business-flow-context">经电网等环节</span></div>
    </div>
    <div class="business-node" data-business-node="demand">
      <span class="business-role">用电需求</span>
      <strong>居民、企业<br>等用电方</strong>
    </div>
  </div>
  <figcaption class="business-chain-return">订单与付款沿相应交易关系反向发生；图中省去工程合作方与电力交易环节。</figcaption>
</figure>

GEV 的新设备需求跟着电厂建设周期起落，EBK 这两套机组就用于替换老旧燃煤电厂；配套的十年维护服务则依附于已装机数量和运行时长，现金流的持续度比新机销售稳得多。[^gev-suppliers]<sup>，</sup>[^gev-order]<sup>，</sup>[^gev-annual] 同时，上下游往来还会把账期、信用与资本开支压力传导给彼此——买方的预付款比例或扩产节奏，直接决定卖方手里的现金缓冲与产能利用率，这条跨公司传导链会在卷三[《上下游分工与利润分配》](/zh/notebook/value-chain-profit-allocation/)专门拆开。

## 收入、现金与每股所得 {#nb-a01-money}

签下合同以后，企业按履约进度在利润表上确认收入，但客户打款、向供应商付款与确认会计利润很少落在同一天。[^gev-annual] 下面用一笔简化订单，比较两种收款安排下的资金走向：

<figure class="flow-figure cash-timeline" id="nb-a01-cash-timeline" data-ff-views>
<div class="ff-head"><p class="ff-title">一笔订单的利润与现金（示意）</p><div class="ff-switch" role="group" aria-label="选择客户付款安排" hidden><button type="button" data-ff-view-choice="advance" aria-pressed="true">预收进度款</button><button type="button" data-ff-view-choice="after" aria-pressed="false">交付后收款</button></div></div>
<div class="g1-ct-key business-exchange" aria-label="图例：绿柱为累计净流入，琥珀柱为垫资缺口，虚框为另一方案对照。"><span class="g1-ct-k-pos">累计净流入</span><span class="g1-ct-k-neg">垫资缺口</span><span class="g1-ct-k-ghost">虚框：另一方案对照</span></div>
<div class="ct-grid">
<div class="ct-label">客户付款</div>
<div class="ct-row business-exchange" data-ff-only="advance" aria-label="预收进度款：客户在签约时付 20，第 6 个月付 30，第 12 个月交付时付 40，第 15 个月付清余下的 10。"><span class="ct-at ct-chip" style="--m:0">+20</span><span class="ct-at ct-chip" style="--m:6">+30</span><span class="ct-at ct-chip" style="--m:12">+40</span><span class="ct-at ct-chip" style="--m:15">+10</span></div>
<div class="ct-row business-exchange" data-ff-only="after" aria-label="交付后收款：客户在交付两个月后的第 14 个月一次付清 100。" hidden><span class="ct-at ct-chip" style="--m:14">+100</span></div>
<div class="ct-label">采购与制造</div>
<div class="ct-row business-exchange" aria-label="两种安排下，GEV 都在第 2 至第 11 个月向供应商付款并组织制造，每月付出 8，共 80。"><span class="ct-span" style="--from:2;--to:11">每月 −8，共 −80</span></div>
<div class="ct-label">利润表</div>
<div class="ct-row business-exchange" aria-label="两种安排下，GEV 都在第 12 个月交付设备，确认收入 100、成本 80，利润 20。"><span class="ct-at ct-mark" style="--m:12">交付：收入 100，利润 20</span></div>
<div class="ct-label">累计现金 <small>虚框为另一种安排</small></div>
<div class="ct-row ct-chart business-exchange" aria-label="预收进度款下，这笔订单带来的累计现金：第 0–1 个月 20，第 2 个月 12，第 3 个月 4，第 4 个月 −4，第 5 个月 −12，第 6 个月 10，第 7 个月 2，第 8 个月 −6，第 9 个月 −14，第 10 个月 −22，第 11 个月 −30，第 12–14 个月 10，第 15 个月 20。交付后收款下，这笔订单带来的累计现金：第 0–1 个月 0，第 2 个月 −8，第 3 个月 −16，第 4 个月 −24，第 5 个月 −32，第 6 个月 −40，第 7 个月 −48，第 8 个月 −56，第 9 个月 −64，第 10 个月 −72，第 11–13 个月 −80，第 14–15 个月 20。"><div class="ct-plot"><span class="ct-zero">0</span><i data-ff-series="after" class="is-ghost ct-neg" style="--m:2;--h:8"></i><i data-ff-series="after" class="is-ghost ct-neg" style="--m:3;--h:16"></i><i data-ff-series="after" class="is-ghost ct-neg" style="--m:4;--h:24"></i><i data-ff-series="after" class="is-ghost ct-neg" style="--m:5;--h:32"></i><i data-ff-series="after" class="is-ghost ct-neg" style="--m:6;--h:40"></i><i data-ff-series="after" class="is-ghost ct-neg" style="--m:7;--h:48"></i><i data-ff-series="after" class="is-ghost ct-neg" style="--m:8;--h:56"></i><i data-ff-series="after" class="is-ghost ct-neg" style="--m:9;--h:64"></i><i data-ff-series="after" class="is-ghost ct-neg" style="--m:10;--h:72"></i><i data-ff-series="after" class="is-ghost ct-neg" style="--m:11;--h:80"></i><i data-ff-series="after" class="is-ghost ct-neg" style="--m:12;--h:80"></i><i data-ff-series="after" class="is-ghost ct-neg" style="--m:13;--h:80"></i><i data-ff-series="after" class="is-ghost ct-pos" style="--m:14;--h:20"></i><i data-ff-series="after" class="is-ghost ct-pos" style="--m:15;--h:20"></i><b data-ff-series="after" class="is-ghost ct-neg" style="--m:11;--h:80">−80</b><b data-ff-series="after" class="is-ghost ct-pos" style="--m:15;--h:20">+20</b><i data-ff-series="advance" class="ct-pos" style="--m:0;--h:20"></i><i data-ff-series="advance" class="ct-pos" style="--m:1;--h:20"></i><i data-ff-series="advance" class="ct-pos" style="--m:2;--h:12"></i><i data-ff-series="advance" class="ct-pos" style="--m:3;--h:4"></i><i data-ff-series="advance" class="ct-neg" style="--m:4;--h:4"></i><i data-ff-series="advance" class="ct-neg" style="--m:5;--h:12"></i><i data-ff-series="advance" class="ct-pos" style="--m:6;--h:10"></i><i data-ff-series="advance" class="ct-pos" style="--m:7;--h:2"></i><i data-ff-series="advance" class="ct-neg" style="--m:8;--h:6"></i><i data-ff-series="advance" class="ct-neg" style="--m:9;--h:14"></i><i data-ff-series="advance" class="ct-neg" style="--m:10;--h:22"></i><i data-ff-series="advance" class="ct-neg" style="--m:11;--h:30"></i><i data-ff-series="advance" class="ct-pos" style="--m:12;--h:10"></i><i data-ff-series="advance" class="ct-pos" style="--m:13;--h:10"></i><i data-ff-series="advance" class="ct-pos" style="--m:14;--h:10"></i><i data-ff-series="advance" class="ct-pos" style="--m:15;--h:20"></i><b data-ff-series="advance" class="ct-neg" style="--m:11;--h:30">−30</b><b data-ff-series="advance" class="ct-pos" style="--m:15;--h:20">+20</b></div></div>
<div class="ct-label">月份</div>
<div class="ct-row ct-axis business-exchange" aria-label="横轴是签约后的月份，从第 0 个月到第 15 个月。"><span class="ct-at" style="--m:0">0</span><span class="ct-at" style="--m:3">3</span><span class="ct-at" style="--m:6">6</span><span class="ct-at" style="--m:9">9</span><span class="ct-at" style="--m:12">12</span><span class="ct-at" style="--m:15">15</span></div>
<span class="ct-delivery" aria-hidden="true"></span>
</div>
<p class="ct-result" data-ff-only="advance">预收进度款：最多先垫入 <strong>30</strong>，累计现金为负的月份共 6 个。</p>
<p class="ct-result" data-ff-only="after" hidden>交付后收款：最多先垫入 <strong>80</strong>，从第 2 个月一直持续到第 13 个月。</p>
<figcaption>合同额 100、成本 80 和各期付款都是假设数字，不代表 GEV 的实际合同条款。虚线标出交付并确认收入的月份。</figcaption>
</figure>

<span data-text-versions id="nb-a01-text-survival">两种安排在利润表上都记下 20 的利润，现金却走出完全不同的轨迹：交付后收款迫使企业连续一年先垫出最高 80 的资金缺口。投资账户同样运行在**单条不可重来的时间路径**上——哪怕一项策略的长期算术平均回报很诱人，只要中途一次现金挤兑、刚性开支或保证金追缴逼迫人在低谷砍仓，后面的复利增长便与自己无关了<span data-text-detail>（形式上，算术期望 \(\mathbb{E}[R] > 0\) 并不保证单路径安全；存在高杠杆、过度集中或短期刚性支出时，单次深幅回撤通过几何复利衰减会直接打断持有能力）</span>。反赌徒的第一条底线，就是先把不可逆归零与低谷强平排除在外，再去谈进攻回报；资金期限与风险承受边界见[《投资期限与现金需要》](/zh/notebook/investment-horizon-cash/)与[《亏损、波动与持有能力》](/zh/notebook/loss-volatility-holding-capacity/)。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

单项业务赚到的钱还要放回公司整体，扣掉共同费用、税款与偿债安排，再按总股数摊到每一股上，才是股东真正能够拿来与买入价比较的每股所得：[^stocks]

<figure class="flow-figure step-chain" id="nb-a01-per-share">
<div class="ff-head"><p class="ff-title">从一项业务到每股所得</p></div>
<div class="sc-track">
<div class="sc-node"><strong>设备业务的利润</strong><small>收入减去采购、生产与服务成本</small></div>
<div class="sc-link business-exchange" aria-label="设备业务的利润，加上其他业务的盈亏，再减去公司的共同费用和税费，成为公司整体的盈利。"><span>＋其他业务盈亏</span><span>−共同费用</span><span>−税费</span></div>
<div class="sc-node"><strong>公司整体盈利</strong><small>汇总全公司口径</small></div>
<div class="sc-link business-exchange" aria-label="公司按分配决定安排这部分盈利。"><span>分配决定</span></div>
<div class="sc-node sc-split"><div><strong>留在公司</strong><small>偿还债务、再投资</small></div><div><strong>分给股东</strong><small>分红、回购</small></div></div>
<div class="sc-link business-exchange" aria-label="一部分留在公司偿还债务或再投资，一部分通过分红、回购分给股东；两部分都按股份数量折算到每股。"><span>÷ 股份数量</span></div>
<div class="sc-node sc-focus"><strong>每股所得</strong><small>与愿意付出的价格比较</small></div>
</div>
</figure>

## 事件、预期与市场计价 {#nb-a01-events}

回到开头的订单：哪怕它确实改善了经营，股价也未必在公告当天上涨。买方按对未来的判断出价，市场早就料到的部分往往在消息落地前就已经写进价格；当合同条款透露出需求持续度、定价能力或资金周转上的超预期变化时，买卖双方才有理由重新定价，财报季的业绩反应也是同样道理。[^earnings]

<figure class="flow-figure expect-path g1-expect-polish" id="nb-a01-expectation">
<div class="ff-head"><p class="ff-title">订单公告前后的股价（示意）</p></div>
<div class="ep-plot business-exchange" aria-label="示意图：市场预期 GEV 会取得这笔订单，公告前股价已经逐步上涨，这部分预期已经计入价格。公告时，如果订单内容高于原有预期，价格继续上调；与预期相符，价格变化有限；低于预期，价格下调。">
<div class="ep-chart">
<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline class="ep-start" points="0,84 60,84"/><polyline class="ep-before" points="0,84 6,82 12,83 18,78 24,75 30,72 36,73.6 42,64 48,59 54,54 60,48"/><polyline class="ep-up" points="60,48 64,28 100,22"/><polyline class="ep-flat" points="60,48 64,46.8 100,49.2"/><polyline class="ep-down" points="60,48 64,70 100,74"/></svg>
<span class="ep-event"><span>订单公告</span></span>
<span class="ep-priced"></span>
<span class="ep-priced-label">预期已计入价格</span>
<span class="ep-end ep-end-up" style="top:22%"><strong>高于预期</strong>价格继续上调</span>
<span class="ep-end ep-end-flat" style="top:49%"><strong>与预期相符</strong>变化有限</span>
<span class="ep-end ep-end-down" style="top:74%"><strong>低于预期</strong>价格下调</span>
<span class="ep-time" style="left:0">公告前几周</span>
<span class="ep-time" style="left:calc(60% + 6px)">公告后</span>
</div>
</div>
<figcaption>示意图，不对应某家公司的实际股价。公告以后的价格还会受到同期其他消息的影响。</figcaption>
</figure>

<span data-text-versions id="nb-a01-text-conservation">把合同条款与二级市场定价合在一起看，还会碰上第二条硬约束——**风险收益守恒**。风险不会凭空消失，它只会在交易对手之间转移，或在不同代价形态之间切换：设备商拿到客户预付定金压低了垫资风险，电厂买方就要承担资金提前锁定与需求落空的风险；投资人想用做空或保险型期权合约截断股市大跌，平时就得付出融资利差、放弃一部分上涨空间，或持续支付保费损耗。既然公开共识已经按常态风险给出了常态回报，主动选股就没有必要到处出手，更适合走**宽漏斗、高拒绝率**的路子：借广谱研究淘汰掉绝大多数赔率平庸或已被充分计价的标的，只在基本面出现非共识拐点、且潜在回报足以同时覆盖经营风险、保护成本与交易税费摩擦时才下重注<span data-text-detail>（关于组合层资本过关门槛与取舍见卷六[《从账户目标与研究到资本取舍》](/zh/notebook/account-goals-capital-hurdles/)；不同回报口径的计算规则见[^returns]）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<span data-text-versions id="nb-a01-text-protection">同样受制于风险收益守恒，账户防守不能靠全年不间断地买下跌保险硬扛——常态市场里偏贵的保费会持续侵蚀复利<span data-text-detail>（实务中即全年滚动买入虚值看跌期权，在平静市场里持续支付隐含波动率溢价与时间价值损耗）</span>。更克制的做法是把保护拆成两道防线：平时依靠不付持续权利金的仓位上限、SPDR Bloomberg 1–3 Month T-Bill ETF（BIL）等计息短债储备与稳健资产负债表抗震；等到上下游账目浮现裂痕且预期高度拥挤时，再按隐含波动率（IV）高低阶段性启用期权组合或期货空头，风险释放后及时撤防<span data-text-detail>（两层防线的分工见下图，具体工具取舍见卷六[《组合共同暴露、共因上限与两层防线》](/zh/notebook/portfolio-two-layer-protection/)、按需专题[《信用与尾部风险对冲》](/zh/notebook/credit-tail-risk-hedging/)、[《保证金、对冲与期间现金》](/zh/notebook/settlement-margin-cash/)及[期权策略专题](/zh/notebook/#topic-G)）</span>。[^bil]<sup>，</sup>[^aqr-puts]<sup>，</sup>[^universa-2020]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure p05-cds-flow" id="nb-a01-philosophy-frame" data-ff-views>
<div class="ff-head"><p class="ff-title">底层原则与两层组合防线</p><div class="ff-switch" role="group" aria-label="切换视角" hidden><button type="button" data-ff-view-choice="pillars" aria-pressed="true">三条底层原则</button><button type="button" data-ff-view-choice="layers" aria-pressed="false">两层组合防线</button></div></div>
<div data-ff-only="pillars" class="business-exchange" aria-label="三条底层原则：一、单路径生存底线：账户只在单一时间路径上运行，先排除不可逆归零与低谷强平，再谈长期回报；二、风险收益守恒：风险只会转移给对手盘或换形为保费与折价，进攻潜在补偿需覆盖底层风险、保护成本与交易摩擦；三、宽漏斗拐点选股：多数已计价标的赔率平庸，靠广谱一手研究筛掉绝大多数机会，只在非共识基本面拐点集中配置。">
<div class="p05-flane">
<div class="p05-fhead"><strong>三条底层原则</strong><span>先守住不归零，再衡量赔率与出手门槛</span></div>
<div class="p05-fsteps">
<div class="p05-fbox"><b>① 单路径生存底线</b>账户只在唯一现实路径上运行；哪怕平均期望为正，一次低谷强平也会终结复利。</div>
<div class="p05-fbox"><b>② 风险收益守恒</b>风险只会转移给对手盘或换形为保费与折价；进攻补偿须覆盖风险、保护与摩擦。</div>
<div class="p05-fbox"><b>③ 宽漏斗拐点选股</b>用广谱一手研究筛掉赔率平庸的多数标的，只在非共识基本面拐点下重注。</div>
</div>
</div>
</div>
<div data-ff-only="layers" hidden class="business-exchange" aria-label="两层组合防线分工：第一层日常零权利金结构防线，包含限制多只股票在同一周期驱动上的共同暴露上限、以 SPDR Bloomberg 1–3 Month T-Bill ETF（BIL）等短期国库券保持近零久期流动性并在正利率期获取票息（低或负实际利率期配合核心底仓防现金拖累），以及按企业发展阶段核对资产负债表缓冲；第二层阶段性合约对冲，当上下游现金流与订单账目出现背离且市场预期拥挤时进入警戒，按隐含波动率（IV）与基本面价值区间选用看跌价差（Put Spread）、领口（Collar）或股指期货空头，并在风险释放或价格回到安全区间后撤防平仓。">
<div class="p05-flane">
<div class="p05-fhead"><strong>第一层：日常零权利金结构防线</strong><span>不付持续保费 · 靠仓位结构、短债储备与资产负债表抗震</span></div>
<div class="p05-fsteps">
<div class="p05-fbox"><b>① 共同暴露上限</b>识别跨公司的共同下游与瓶颈，防止多只代码隐性押注同一周期。</div>
<div class="p05-fbox"><b>② 短债流动性储备</b>以 BIL 等短债保近零久期流动性（正利率期拿票息，低利率期配底仓防拖累），急跌时提供补仓现金。</div>
<div class="p05-fbox"><b>③ 资产负债表缓冲</b>核对债务到期与自由现金流覆盖，远离靠借新还旧维持的脆弱企业。</div>
</div>
</div>
<div class="p05-flane">
<div class="p05-fhead"><strong>第二层：阶段性合约对冲</strong><span>基本面裂痕 × 波动率定价 · 锚定价值区间有进有退</span></div>
<div class="p05-fsteps">
<div class="p05-fbox"><b>① 跨公司账目预警</b>下游现金流转紧、上游扩产不止且市场预期高度拥挤时进入戒备。</div>
<div class="p05-fbox"><b>② 按波动率选工具</b>低 IV 时单腿 Put 或宽价差性价比更高；高 IV 时借领口等结构控保费，极高 IV 改用股指期货空头。</div>
<div class="p05-fbox"><b>③ 风险释放即撤防</b>账目裂口收敛或股价回到安全价值区间后平掉对冲腿，避免长期保费失血。</div>
</div>
</div>
</div>
<figcaption>点击切换底层原则与组合防线。日常靠仓位上限与短债储备零保费抗震，出现跨公司基本面裂痕时再阶段性启用衍生品保护。</figcaption>
</figure>

## Agent 辅助的持续研究 {#nb-a01-agents}

要把“宽漏斗、高拒绝率”真正做起来，最费功夫的是持续搜集与核对分散的一手材料。一家企业的真实处境散落在自身财报、客户项目进度、上游供应商排产与竞争对手报价里，顺着业务链条追查又会不断冒出新问题。Agent 很适合承担这部分广谱检索、交叉印证与资料留档工作：仍拿开头的 GEV 订单来说，我们可以请 Agent 去查 EBK 替换燃煤电厂的建设工期与预算来源，核对上游耐高温涡轮叶片与锻件的产能交期，再横向比对其他燃气轮机厂商的在手订单与服务条款。过去只够粗看一两份摘要的时间，如今可以把上下游多家公司的一手披露摊在一张桌面上逐项核实，从而更快筛掉经不起推敲的平庸机会。

<span data-text-versions id="nb-a01-text-firewall">材料汇总回来以后，判断始终围绕两件事展开：**业务现在处在什么位置**，以及**眼前的股价正押注哪一种未来**。顺着在手合同、产能瓶颈与客户付款能力往下推，无需硬套好、中、差机械模板，直接按真实瓶颈列出未来一到三年的几种经营走向并留出未知余量<span data-text-detail>（如电厂按期并网带动长协服务放量、叶片交付卡顿吃掉预收现金，或欧洲电力投资放缓压低新单；整理时把既成事实、管理层指引与研究假设分开记账，见卷五[《事实、判断与“价格不进权重”》](/zh/notebook/facts-judgments-price-firewall/)与[《对手盘分析、四分法拆解与前向更新》](/zh/notebook/counterparty-analysis-firewall/)）</span>。分配各走向权重时只看订单、产能与偿债条件等非价格证据，不因近期股价大涨就给乐观剧本加码；股价留到下一步同价值区间比对，用来辨认市场正在为哪一种局面出价。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure research-loop" id="nb-a01-research-loop">
<div class="ff-head"><p class="ff-title">Agent 参与的持续研究循环</p></div>
<ol class="rl-steps">
<li><span class="rl-who rl-who-agent">Agent 广谱检索</span><strong>核对上下游一手材料</strong><small>公司财报、客户工期、上游产能与同行备选</small></li>
<li><span class="rl-who g1-who-human">非价格经营证据</span><strong>推演 1–3 年几种走向</strong><small>按真实业务瓶颈展开路径，留出未知余量</small></li>
<li><span class="rl-who rl-who-both">对照当前市价</span><strong>辨认市场正在押注什么</strong><small>比较现价落点，衡量潜在补偿能否覆盖全成本</small></li>
<li><span class="rl-who rl-who-agent">事前留档复盘</span><strong>按后续经营事实校准</strong><small>新财报落地后核对基本面兑现，调整判断与防线</small></li>
</ol>
<div class="rl-return"><span>新的财报、订单或信用信号出现：对照原先留档的依据更新业务路径，再决定是否调整仓位或保护</span></div>
</figure>

<span data-text-versions id="nb-a01-text-review">等到新的季报、客户工期或上游排产数据公布，回头翻出当初留档的事实与推演依据，就能看清哪些判断得到了经营结果验证、哪一环假设需要修正，也能顺势定出下一步追查的问题。基本面研究不靠在历史股价上反复微调参数去凑回测曲线，判断对错的标尺是一至三年后企业实际兑现的现金流与基本面价值，而非短期股价的情绪起伏<span data-text-detail>（为什么多轮参数寻优容易落入回测过拟合，以及如何通过跨公司三表对账与事前留档排掉财报口径陷阱，分别见[量化检验专题](/zh/notebook/#topic-B)、卷七[《跨公司三表印证与产业链对账》](/zh/notebook/cross-company-three-statements/)与[《事前留档、口径排雷与前向基本面复盘》](/zh/notebook/forward-review-accounting-traps/)）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 投资目标、流派版图与资金匹配 {#nb-a01-goals}

把方法落进具体账户，先要看清这笔钱什么时候动用、最多能承受多大回撤。几年内要付的刚性开支与十年以上不用的长期资金，容错空间截然不同，具体分层见[《投资期限与现金需要》](/zh/notebook/investment-horizon-cash/)。

放眼整个金融市场，不同投资流派之所以能长期并存，是因为它们各自抓住了一类真实的收益来源，并同从业者的资金规模、负债与赎回期限、交易基础设施及性格禀赋严密咬合。下面先把八类代表性流派与本笔记的定位放在同一坐标系里对照：

<figure class="flow-figure p05-access" id="nb-a01-schools" data-ff-views>
<div class="ff-head"><p class="ff-title">主要投资流派的机理、禀赋与边界对照</p><div class="ff-switch" role="group" aria-label="切换流派组" hidden><button type="button" data-ff-view-choice="trade-quant" aria-pressed="true">交易、统计与中性平台</button><button type="button" data-ff-view-choice="value-cycle" aria-pressed="false">三类基本面经典范式</button><button type="button" data-ff-view-choice="macro-ours" aria-pressed="false">宏观配置与本笔记定位</button></div></div>
<div data-ff-only="trade-quant" class="p05-agrid business-exchange" aria-label="第一组对比交易、统计与中性平台流派：一、短线与流动性交易靠买卖价差、订单流失衡与事件窗口回归获利，适配低延迟与低摩擦中小活跃资金，受限于容量天花板与应税换手成本；二、统计与量化投资如 Jim Simons 借数千标的微弱可重复统计规律与大数定律复利，需要干净数据库与严格去过拟合纪律，边界在于因子拥挤与同业去杠杆踩踏如 2007 年 8 月事件；三、市场中性多策略平台如 Millennium 与 Citadel 通过净敞口对冲剔除大盘与行业暴露后，依托中央净额清算叠加总杠杆，适配大型多团队机构风控体系，边界在于多层费用与硬性止损导致的平仓踩踏及无法持有 1 至 3 年慢变量拐点。">
<div class="p05-acard" style="--p05-c:#5986a1">
<div class="p05-ahead"><strong>短线与流动性交易</strong><span>高频／日内</span></div>
<dl>
<div><dt>收益机理</dt><dd>向急迫交易者提供即时流动性，赚取买卖价差、订单簿失衡与短窗口定价偏离。</dd></div>
<div><dt>成立逻辑</dt><dd>被动调仓与急迫成交持续存在，极短持仓期避开了隔夜跳空与长周期宏观误判。</dd></div>
<div><dt>禀赋与边界</dt><dd>仰赖低延迟通道与极低费率；受制于策略容量上限、冲击成本，以及在应税账户或印花税市场下的高换手税负。</dd></div>
</dl>
</div>
<div class="p05-acard" style="--p05-c:#23695a">
<div class="p05-ahead"><strong>统计与量化投资</strong><span>如 Jim Simons</span></div>
<dl>
<div><dt>收益机理</dt><dd>在数千标的中挖掘微弱但可重复的微结构与截面统计规律，借大数定律高频复利。</dd></div>
<div><dt>成立逻辑</dt><dd>投资者行为偏差与规则化资金调仓会留下统计足迹，程序化执行排除了临盘情绪干扰。</dd></div>
<div><dt>禀赋与边界</dt><dd>依赖顶尖数据工程团队与因子风控引擎；面临容量与 Sharpe 权衡、样本过拟合及同业去杠杆踩踏。</dd></div>
</dl>
</div>
<div class="p05-acard p05-aotc" style="--p05-c:#a8743f">
<div class="p05-ahead"><strong>市场中性多策略平台</strong><span>Millennium / Citadel</span></div>
<dl>
<div><dt>收益机理</dt><dd>同时做多看好股票、做空同类对照股以抵消大盘涨跌，再由后台统一轧差清算并放大资金倍数。</dd></div>
<div><dt>成立逻辑</dt><dd>用机构级净额清算与实时风控把互不相关的选股与交易超额合成为平稳收益曲线。</dd></div>
<div><dt>禀赋与边界</dt><dd>需主经纪商批发授信与严格回撤止损线；多层费率较高，紧止损机制难以容纳 1–3 年慢变量兑现。</dd></div>
</dl>
</div>
</div>
<div data-ff-only="value-cycle" hidden class="p05-agrid business-exchange" aria-label="第二组对比三类基本面经典范式：一、深度价值与清算安全边际如 Benjamin Graham 与 Seth Klarman 以显著低于可验证有形资产或清偿底线的折价买入，靠机构强制抛售定价错误获利，需无赎回压力资金与破产条款功底，边界在于繁荣期标的稀缺与价值陷阱；二、护城河长期复利如 Warren Buffett 与 Charlie Munger 寻找高投入资本回报率（ROIC）与强定价权生意长期持有，靠企业税后留存并推迟投资者层面资本利得税实现达成长期复利，依托永续资本或保险浮存金，边界在于高估值消化期与技术监管拐点；三、供给侧资本周期如 Marathon Asset Management 与 Edward Chancellor 追踪产能建设滞后与出清后的定价权抬升，适配多年期逆向资金与全产业链跟踪，边界在于过早看对的等待煎熬与需求永久萎缩行业。">
<div class="p05-acard" style="--p05-c:#a8743f">
<div class="p05-ahead"><strong>深度价值与清算边际</strong><span>Graham / Klarman</span></div>
<dl>
<div><dt>收益机理</dt><dd>以显著低于有形净资产或清偿底线的折价买入，赚取估值修复、资产变现与债务重组收益。</dd></div>
<div><dt>成立逻辑</dt><dd>评级下调与机构合规抛售常把价格砸穿资产清算价值，下行由抵押品与清偿顺位兜底。</dd></div>
<div><dt>禀赋与边界</dt><dd>需无赎回压力的耐心资金与债务条款功底；牛市标的稀缺，需防备经营恶化侵蚀账面净值。</dd></div>
</dl>
</div>
<div class="p05-acard" style="--p05-c:#23695a">
<div class="p05-ahead"><strong>护城河长期复利</strong><span>Buffett / Munger</span></div>
<dl>
<div><dt>收益机理</dt><dd>长期持有能把留存利润持续投出高回报、且具备定价权的企业，让利润留在公司内部滚雪球并推迟卖出缴税。</dd></div>
<div><dt>成立逻辑</dt><dd>在应税账户下极低换手率可长期递延资本利得税，时间站在能够持续把增量资本投出高回报的企业一边。</dd></div>
<div><dt>禀赋与边界</dt><dd>仰赖永续资本或低成本保险浮存金；买价过高会遭遇多年估值消化期，护城河也可能被技术变迁侵蚀。</dd></div>
</dl>
</div>
<div class="p05-acard" style="--p05-c:#5986a1">
<div class="p05-ahead"><strong>供给侧资本周期</strong><span>Marathon / Chancellor</span></div>
<dl>
<div><dt>收益机理</dt><dd>追踪行业扩产狂热到亏损出清的数年时滞，在供给收缩、资本开支冻结的拐点布局幸存龙头。</dd></div>
<div><dt>成立逻辑</dt><dd>建厂周期与设备交期比远期需求更容易核实，供给端恢复克制往往先于行业利润率回升。</dd></div>
<div><dt>禀赋与边界</dt><dd>需多年期逆向定力与全产业链跟踪能力；若宽松信用持续给亏损产能输血，出清周期会被拉长。</dd></div>
</dl>
</div>
</div>
<div data-ff-only="macro-ours" hidden class="p05-agrid business-exchange" aria-label="第三组对比宏观配置与本笔记定位：一、多资产风险平价如 Ray Dalio 按增长与通胀四象限分配等风险预算并用温和债券杠杆平衡回撤，化解传统 60/40 组合波动九成由股票主导的失衡，边界在于股债相关性翻正与加息融资成本抬升如 2022 年；二、宏观集中赔率如 Stanley Druckenmiller 结合跨资产视角与基本面拐点重仓高赔率标的并快速认错止损，边界在于依赖极高流动性和严格纠错纪律；三、本笔记 Agent 时代独立资金路径匹配无千亿美元体量拖累、无高频或机构场外衍生品（OTC）台且需守单路径生存的独立或家族资金，用 Agent 压低一手研读成本聚焦 1 至 3 年拐点并配两层防线，明确放弃日内微结构价差与数千标的统计平滑、多团队低净敞口加总杠杆换取的平滑月度曲线、不计估值的永久持有与资本利得税递延、逐笔硬资产清算兜底，以及滞胀期多资产自动均衡。">
<div class="p05-acard" style="--p05-c:#5986a1">
<div class="p05-ahead"><strong>多资产风险平价</strong><span>如 Ray Dalio</span></div>
<dl>
<div><dt>收益机理</dt><dd>按经济增长与通胀四象限均衡配置股票、国债与抗通胀资产的风险贡献，辅以温和债券杠杆拉齐回报。</dd></div>
<div><dt>成立逻辑</dt><dd>改变传统 60/40 股债组合九成波动仍由股票主导的失衡，让大体量受托资金平稳穿越宏观周期。</dd></div>
<div><dt>禀赋与边界</dt><dd>需低成本机构回购融资与衍生品通道；遭遇急剧加息且股债相关性转正（如 2022 年）时会同步承压。</dd></div>
</dl>
</div>
<div class="p05-acard" style="--p05-c:#a8743f">
<div class="p05-ahead"><strong>宏观集中赔率</strong><span>如 Stanley Druckenmiller</span></div>
<dl>
<div><dt>收益机理</dt><dd>在流动性环境与行业基本面共振出现二阶拐点且赔率悬殊时集中下注，逻辑证伪时果断砍仓保本。</dd></div>
<div><dt>成立逻辑</dt><dd>长期拉开差距的是看对时赚足幅度、看错时迅速截断亏损，平庸分散反而稀释高把握机会。</dd></div>
<div><dt>禀赋与边界</dt><dd>高度依赖充沛的市场退出流动性、跨市场敏感度与不被沉没成本捆绑的纠错纪律。</dd></div>
</dl>
</div>
<div class="p05-acard" style="--p05-c:#23695a">
<div class="p05-ahead"><strong>本笔记：Agent 时代独立资金</strong><span>有舍有得</span></div>
<dl>
<div><dt>收益机理</dt><dd>借 Agent 压低跨公司一手研读成本，聚焦 1–3 年非共识拐点，配合日常仓位缓冲与阶段性衍生品对冲守住底线。</dd></div>
<div><dt>适配禀赋</dt><dd>无千亿美元容量拖累与季度赎回止损，也没有高频机房或机构定制场外衍生品柜台，专守单路径复利生存。</dd></div>
<div><dt>主动所舍</dt><dd>放弃日内价差捕捉、数千标的统计广度、多团队净额杠杆换来的平滑月度曲线，以及不计估值的永续持仓递延税优势、逐笔清算折价兜底与全天候自动均衡。</dd></div>
</dl>
</div>
</div>
<figcaption>点击切换三组流派视角。每种长期存续的流派都以真实收益机理匹配特定资金约束，差别落在各自的取舍边界上。</figcaption>
</figure>

<span data-text-versions id="nb-a01-text-endowment">把几类范式并排摆开就能看出，长期有效的方法都是特定资本禀赋与制度约束下的生态解：资金体量、负债久期或交易设施一旦改变，占优打法随之切换<span data-text-detail>（例如高频与统计套利受制于容量与同业去杠杆踩踏，见[《报价、订单与实际成交》](/zh/notebook/quotes-orders-execution/)、[《指标与趋势交易》](/zh/notebook/indicators-trend-trading/)、[《股票多空与市场中性》](/zh/notebook/long-short-market-neutral/)与[量化检验专题](/zh/notebook/#topic-B)；风险平价在 2022 年股债同跌与加息中双向承压，见[《风险平价与全天候配置》](/zh/notebook/risk-parity-all-weather/)与[《全球宏观与跨资产配置》](/zh/notebook/global-macro-cross-asset/)）</span>。[^quant-2007]<sup>，</sup>[^bailey-1]<sup>，</sup>[^bridgewater-aw]<sup>，</sup>[^aqr-2012] 同一次波动在不同账户里甚至触发相反动作：季度硬止损逼高杠杆平台砍仓，恰为无赎回压力的长期资金让出折价买点；同样看基本面，Buffett 与 Munger 依托永续浮存金赚取数十年税后留存复利，深度价值与资本周期则分别仰仗清偿条款功底与熬过产能出清的耐心<span data-text-detail>（分别见[《复利、通胀与机会成本》](/zh/notebook/compounding-inflation-opportunity-cost/)、[《保险业：浮存金、综合成本率与准备金》](/zh/notebook/industry-insurance-float/)、[《索取权桥接、Minsky 融资姿态与普通股所得》](/zh/notebook/claims-bridge-minsky-posture/)及[《需求、库存与产能周期》](/zh/notebook/demand-inventory-capacity-cycles/)）</span>。[^buffett-1989]<sup>，</sup>[^munger-1994]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<span data-text-versions id="nb-a01-text-positioning">本系列选择的主线，对应 Agent 时代独立或家族长期资金的现实条件：没有高频机房、中央净额授信与低成本浮存金，也不背负季末排名、短期赎回与容量包袱。借助 Agent 大幅压低跨公司一手财报与产业链对账的研读门槛，独立账户可以专注捕捉 1–3 年基本面拐点，结合 Stanley Druckenmiller 重视非对称赔率与看错快退的纪律，用两层防线守住单路径生存底线<span data-text-detail>（同时坦然让渡日内价差与数千标的统计广度、多团队杠杆换取的平滑月度曲线、不问估值的永续持仓递延税优势，以及全天候组合的自动跨象限缓冲）</span>。[^druck-wizards]<sup>，</sup>[^druck-losttree]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 主要资产与投资工具 {#nb-a01-assets}

安排资金时，股票之外还有不少常见工具：近期的开支往往要留在现金或存款里，长期资金可以投向权益或不动产，基金和各类合约则会改变持仓的风险结构。切换下面的标签，就能看到每类资产和工具的运作方式、回报来源，以及后续对应的篇章。[^asset-overview]

<div class="asset-overview" data-asset-overview>
<nav aria-label="主要资产与币种"><span class="asset-group-label">主要资产与币种</span>
<button type="button" data-asset-choice="cash" aria-pressed="false">现金与存款</button>
<button type="button" data-asset-choice="debt" aria-pressed="false">债券</button>
<button type="button" data-asset-choice="equity" aria-pressed="false">股票与非上市股权</button>
<button type="button" data-asset-choice="property" aria-pressed="false">房地产</button>
<button type="button" data-asset-choice="commodity" aria-pressed="false">商品与黄金</button>
<button type="button" data-asset-choice="digital" aria-pressed="false">数字资产</button>
<button type="button" data-asset-choice="currency" aria-pressed="false">外币</button>
</nav>
<nav aria-label="基金与合约"><span class="asset-group-label">基金与合约</span>
<button type="button" data-asset-choice="funds" aria-pressed="false">基金与 ETF</button>
<button type="button" data-asset-choice="reits" aria-pressed="false">REITs</button>
<button type="button" data-asset-choice="options" aria-pressed="false">期权</button>
<button type="button" data-asset-choice="futures" aria-pressed="false">期货</button>
<button type="button" data-asset-choice="perpetuals" aria-pressed="false">永续合约</button>
<button type="button" data-asset-choice="prediction" aria-pressed="false">预测市场</button>
</nav>
<div aria-live="polite">
<section data-asset-panel="cash">
<div class="asset-card-head"><h3>现金与存款</h3><span class="asset-card-badge">基础资产 · 流动性</span></div>
<div class="asset-card-grid">
<div class="asset-card-col"><p class="asset-col-label"><strong>是什么</strong></p><p>现金用于日常支付和保留随时可用的资金；银行存款则按账户约定存放、支取或计息。</p></div>
<div class="asset-card-col asset-col-return"><p class="asset-col-label"><strong>回报从哪里来</strong></p><div class="asset-pills business-exchange" aria-label="回报要点：存款利息；需扣账户费用与通胀影响。"><span class="asset-pill asset-pill-cash">存款利息</span><span class="asset-pill asset-pill-cost">扣账户费用</span><span class="asset-pill asset-pill-cost">扣通胀影响</span></div><p>手头的现金本身不生息，放进计息存款才能拿到利息。算实际到手多少时，还得扣掉账户费用，并看看物价涨了多少。</p></div>
</div>
<div class="asset-card-foot"><span class="asset-foot-label">相关词条</span><div class="asset-foot-links"><a href="/zh/notebook/#topic-U" data-planned-entry="NB-U01">存款、货币基金与短债</a></div></div>
</section>
<section data-asset-panel="debt">
<div class="asset-card-head"><h3>债券</h3><span class="asset-card-badge">基础资产 · 债权</span></div>
<div class="asset-card-grid">
<div class="asset-card-col"><p class="asset-col-label"><strong>是什么</strong></p><p>债券代表一笔按约定付息或偿还的债务，政府和企业都可以发行债券融资。</p></div>
<div class="asset-card-col asset-col-return"><p class="asset-col-label"><strong>回报从哪里来</strong></p><div class="asset-pills business-exchange" aria-label="回报要点：期间利息；卖出或到期还本与买入价的差额；需扣交易费用。"><span class="asset-pill asset-pill-cash">期间利息</span><span class="asset-pill asset-pill-price">到期还本与买入价差</span><span class="asset-pill asset-pill-cost">扣交易费用</span></div><p>主要靠期间收到的利息，以及卖出价或到期收回的本金跟买入价之间的差额，再扣掉交易费用。注意到期拿回的本金是自己的本钱，不能算作多赚的收益。</p></div>
</div>
<div class="asset-card-foot"><span class="asset-foot-label">相关词条</span><div class="asset-foot-links"><a href="/zh/notebook/#topic-R" data-planned-entry="NB-R01">债券的现金流与收益</a><span class="asset-link-sep">；</span><a href="/zh/notebook/#topic-R" data-planned-entry="NB-R03">信用、违约与偿债能力</a></div></div>
</section>
<section data-asset-panel="equity">
<div class="asset-card-head"><h3>股票与非上市股权</h3><span class="asset-card-badge asset-badge-core">基础资产 · 权益 · 本系列主线</span></div>
<div class="asset-card-grid">
<div class="asset-card-col"><p class="asset-col-label"><strong>是什么</strong></p><p>持有股权，就是拥有企业的一部分股份。上市股票可以在交易所买卖，非上市股权有不同的交易与退出安排。</p></div>
<div class="asset-card-col asset-col-return"><p class="asset-col-label"><strong>回报从哪里来</strong></p><div class="asset-pills business-exchange" aria-label="回报要点：分红分配；价格涨跌；留存利润继续投入业务。"><span class="asset-pill asset-pill-cash">分红分配</span><span class="asset-pill asset-pill-price">价格涨跌</span><span class="asset-pill asset-pill-price">留存利润再投入</span></div><p>持有期间可能收到分红等分配，卖出时还会碰上股权价格的涨跌；没分掉的利润则会留在公司里继续周转和投入。</p></div>
</div>
<div class="asset-card-foot"><span class="asset-foot-label">相关词条</span><div class="asset-foot-links"><a href="/zh/notebook/stocks-company-price/">股票、公司与股价</a><span class="asset-link-sep">；</span><a href="/zh/notebook/shareholder-returns-buybacks-issuance/">股东回报：分红、回购与增发</a></div></div>
</section>
<section data-asset-panel="property">
<div class="asset-card-head"><h3>房地产</h3><span class="asset-card-badge">基础资产 · 实物</span></div>
<div class="asset-card-grid">
<div class="asset-card-col"><p class="asset-col-label"><strong>是什么</strong></p><p>投资者可以直接持有房产，通过出租或出售取得所得。</p></div>
<div class="asset-card-col asset-col-return"><p class="asset-col-label"><strong>回报从哪里来</strong></p><div class="asset-pills business-exchange" aria-label="回报要点：租金收入；房价涨跌；需扣维护、空置、税费与房贷利息。"><span class="asset-pill asset-pill-cash">租金收入</span><span class="asset-pill asset-pill-price">房价涨跌</span><span class="asset-pill asset-pill-cost">扣维护、空置、税费与贷息</span></div><p>主要靠收租和房价涨跌赚钱，不过日常维护、房屋空置、税费和房贷利息都会扣掉一部分所得。</p></div>
</div>
<div class="asset-card-foot"><span class="asset-foot-label">相关词条</span><div class="asset-foot-links"><a href="/zh/notebook/#topic-X" data-planned-entry="NB-X02">房地产、租金与持有成本</a></div></div>
</section>
<section data-asset-panel="commodity">
<div class="asset-card-head"><h3>商品与黄金</h3><span class="asset-card-badge">基础资产 · 实物与贵金属</span></div>
<div class="asset-card-grid">
<div class="asset-card-col"><p class="asset-col-label"><strong>是什么</strong></p><p>原油、农产品等商品有生产和消费用途，黄金也用于首饰、工业和投资。</p></div>
<div class="asset-card-col asset-col-return"><p class="asset-col-label"><strong>回报从哪里来</strong></p><div class="asset-pills business-exchange" aria-label="回报要点：现货价格差；本身不付利息或股息；需付仓储与保管成本。"><span class="asset-pill asset-pill-price">现货价差</span><span class="asset-pill asset-pill-cost">不生息、无股息</span><span class="asset-pill asset-pill-cost">仓储与保管成本</span></div><p>直接拿现货主要赚差价，同时要付仓储、保管等成本；像黄金本身是不会付利息或发股息的。</p></div>
</div>
<div class="asset-card-foot"><span class="asset-foot-label">相关词条</span><div class="asset-foot-links"><a href="/zh/notebook/#topic-X" data-planned-entry="NB-X01">商品、黄金与回报来源</a><span class="asset-link-sep">；</span><a href="/zh/notebook/#topic-X" data-planned-entry="NB-X03">实物资产、基金与期货的持有差别</a></div></div>
</section>
<section data-asset-panel="digital">
<div class="asset-card-head"><h3>数字资产</h3><span class="asset-card-badge">基础资产 · 链上资产</span></div>
<div class="asset-card-grid">
<div class="asset-card-col"><p class="asset-col-label"><strong>是什么</strong></p><p>比特币等原生代币与稳定币具有不同的设计；稳定币通常尝试维持与某种货币或资产的价值联系。</p></div>
<div class="asset-card-col asset-col-return"><p class="asset-col-label"><strong>回报从哪里来</strong></p><div class="asset-pills business-exchange" aria-label="回报要点：现货价格涨跌；质押与借贷收益；需留意规则与稳定币偏离面值风险。"><span class="asset-pill asset-pill-price">现货价格涨跌</span><span class="asset-pill asset-pill-cash">质押与借贷收益</span><span class="asset-pill asset-pill-cost">规则与脱锚风险</span></div><p>直接拿现货主要看价格涨跌；如果想靠质押、借贷多拿一笔收益，还得看清背后的规则和风险。稳定币的市场价格有时也会偏离它挂钩的面值。</p></div>
</div>
<div class="asset-card-foot"><span class="asset-foot-label">相关词条</span><div class="asset-foot-links"><a href="/zh/notebook/#topic-L" data-planned-entry="NB-L01">永续合约的价格锚定与资金费</a><span class="asset-link-sep">；</span><a href="/zh/notebook/#topic-L" data-planned-entry="NB-L04">合约计价与完整持有结果</a><span class="asset-link-note">（相关工具）</span></div></div>
</section>
<section data-asset-panel="currency">
<div class="asset-card-head"><h3>外币</h3><span class="asset-card-badge">基础资产 · 汇兑</span></div>
<div class="asset-card-grid">
<div class="asset-card-col"><p class="asset-col-label"><strong>是什么</strong></p><p>外币是相对于日常花销所用币种的另一种货币，也可以用于持有外币存款、债券等资产。</p></div>
<div class="asset-card-col asset-col-return"><p class="asset-col-label"><strong>回报从哪里来</strong></p><div class="asset-pills business-exchange" aria-label="回报要点：汇率变动；外币存款或短债的利息。"><span class="asset-pill asset-pill-price">汇率变动</span><span class="asset-pill asset-pill-cash">外币存款或短债利息</span></div><p>将来换回平时花销的货币时，汇率涨跌会直接影响结果；持有期间能不能拿到利息，要看这笔外币是存在计息账户里，还是买了短债等资产。</p></div>
</div>
<div class="asset-card-foot"><span class="asset-foot-label">相关词条</span><div class="asset-foot-links"><a href="/zh/notebook/#topic-U" data-planned-entry="NB-U01">存款、货币基金与短债</a><span class="asset-link-sep">；</span><a href="/zh/notebook/compounding-inflation-opportunity-cost/">复利、通胀与机会成本</a></div></div>
</section>
<section data-asset-panel="funds">
<div class="asset-card-head"><h3>基金与 ETF</h3><span class="asset-card-badge">集合工具 · 组合投资</span></div>
<div class="asset-card-grid">
<div class="asset-card-col"><p class="asset-col-label"><strong>是什么</strong></p><p>基金汇集资金投资资产或执行策略；ETF 是可以在交易所买卖的一类基金。</p></div>
<div class="asset-card-col asset-col-return"><p class="asset-col-label"><strong>回报从哪里来</strong></p><div class="asset-pills business-exchange" aria-label="回报要点：底层资产表现与策略结果；需扣管理等费用。"><span class="asset-pill asset-pill-price">底层资产表现</span><span class="asset-pill asset-pill-cash">底层分配与策略结果</span><span class="asset-pill asset-pill-cost">扣管理等费用</span></div><p>基金能赚多少，取决于底层买了什么资产、按什么策略管理，还要扣掉管理等费用。看它的风险，也得穿透进去看实际拿着什么。</p></div>
</div>
<div class="asset-card-foot"><span class="asset-foot-label">相关词条</span><div class="asset-foot-links"><a href="/zh/notebook/indices-funds-etfs/">指数、基金与 ETF</a><span class="asset-link-sep">；</span><a href="/zh/notebook/#topic-V" data-planned-entry="NB-V03">基金跟踪与投资者回报</a></div></div>
</section>
<section data-asset-panel="reits">
<div class="asset-card-head"><h3>REITs</h3><span class="asset-card-badge">集合工具 · 不动产证券</span></div>
<div class="asset-card-grid">
<div class="asset-card-col"><p class="asset-col-label"><strong>是什么</strong></p><p>REITs（房地产投资信托）提供参与经营性房地产或房地产融资的证券投资途径。</p></div>
<div class="asset-card-col asset-col-return"><p class="asset-col-label"><strong>回报从哪里来</strong></p><div class="asset-pills business-exchange" aria-label="回报要点：底层租金或放贷利息形成的分红；二级市场价格涨跌；需扣管理费与借债成本。"><span class="asset-pill asset-pill-cash">租金或贷息分红</span><span class="asset-pill asset-pill-price">二级市场价格涨跌</span><span class="asset-pill asset-pill-cost">管理费与借债成本</span></div><p>底层房产收上来的租金或放贷利息是分红的来源，REITs 自己的二级市场价格也会涨跌；管理费和借债成本则会直接影响分到持有人手里的钱。</p></div>
</div>
<div class="asset-card-foot"><span class="asset-foot-label">相关词条</span><div class="asset-foot-links"><a href="/zh/notebook/#topic-X" data-planned-entry="NB-X02">房地产、租金与持有成本</a><span class="asset-link-sep">；</span><a href="/zh/notebook/indices-funds-etfs/">指数、基金与 ETF</a></div></div>
</section>
<section data-asset-panel="options">
<div class="asset-card-head"><h3>期权</h3><span class="asset-card-badge asset-badge-contract">衍生合约 · 权利与义务</span></div>
<div class="asset-card-grid">
<div class="asset-card-col"><p class="asset-col-label"><strong>是什么</strong></p><p><span data-text-versions id="nb-a01-options-text">买方付费，取得按约定条件<span data-text-detail>（包括期限和价格）</span>买入或卖出特定对象<span data-text-detail>（称为标的）</span>的权利；卖方承担相应义务。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span></p></div>
<div class="asset-card-col asset-col-return"><p class="asset-col-label"><strong>回报从哪里来</strong></p><div class="asset-pills business-exchange" aria-label="回报要点：权利金收付；后续平仓、行权或到期结算盈亏；需扣相关费用。"><span class="asset-pill asset-pill-cash">权利金收付</span><span class="asset-pill asset-pill-price">平仓、行权或结算盈亏</span><span class="asset-pill asset-pill-cost">扣交易费用</span></div><p>买方支付、卖方收取权利金；各自的盈亏还要结合后续买卖、行权或到期结算的结果，以及相关费用来计算。</p></div>
</div>
<div class="asset-card-foot"><span class="asset-foot-label">相关词条</span><div class="asset-foot-links"><a href="/zh/notebook/#topic-G" data-planned-entry="NB-G01">期权权利、盈亏与退出</a></div></div>
</section>
<section data-asset-panel="futures">
<div class="asset-card-head"><h3>期货</h3><span class="asset-card-badge asset-badge-contract">衍生合约 · 保证金</span></div>
<div class="asset-card-grid">
<div class="asset-card-col"><p class="asset-col-label"><strong>是什么</strong></p><p>期货约定在未来按合约规则交付或结算，可涉及商品、股指、利率等对象。</p></div>
<div class="asset-card-col asset-col-return"><p class="asset-col-label"><strong>回报从哪里来</strong></p><div class="asset-pills business-exchange" aria-label="回报要点：合约价格变化形成持仓盈亏；每日结算影响账户资金；损失可超出保证金。"><span class="asset-pill asset-pill-price">合约价格盈亏</span><span class="asset-pill asset-pill-cash">结算影响账户资金</span><span class="asset-pill asset-pill-cost">损失可超保证金</span></div><p>合约价格变化形成持仓盈亏，并通过结算影响账户资金；保证金用于履约，投入的保证金不代表最大可能损失。</p></div>
</div>
<div class="asset-card-foot"><span class="asset-foot-label">相关词条</span><div class="asset-foot-links"><a href="/zh/notebook/#topic-K" data-planned-entry="NB-K05">个股期货、股票永续与代币化股票</a><span class="asset-link-sep">；</span><a href="/zh/notebook/settlement-margin-cash/">保证金、对冲与期间现金</a></div></div>
</section>
<section data-asset-panel="perpetuals">
<div class="asset-card-head"><h3>永续合约</h3><span class="asset-card-badge asset-badge-contract">衍生合约 · 资金费锚定</span></div>
<div class="asset-card-grid">
<div class="asset-card-col"><p class="asset-col-label"><strong>是什么</strong></p><p>永续合约通常没有固定到期日，常见设计通过资金费等安排使价格与现货保持联系。</p></div>
<div class="asset-card-col asset-col-return"><p class="asset-col-label"><strong>回报从哪里来</strong></p><div class="asset-pills business-exchange" aria-label="回报要点：合约价格涨跌；周期收付资金费；需扣交易费用并防保证金不足强平。"><span class="asset-pill asset-pill-price">合约价格涨跌</span><span class="asset-pill asset-pill-cash">周期收付资金费</span><span class="asset-pill asset-pill-cost">交易费与强平风险</span></div><p>除了合约价格涨跌，持仓期间还要按规则收付资金费，并扣掉交易费用；账户也得留够保证金，一旦不足就可能被强制平仓。</p></div>
</div>
<div class="asset-card-foot"><span class="asset-foot-label">相关词条</span><div class="asset-foot-links"><a href="/zh/notebook/#topic-L" data-planned-entry="NB-L01">永续合约的价格锚定与资金费</a></div></div>
</section>
<section data-asset-panel="prediction">
<div class="asset-card-head"><h3>预测市场</h3><span class="asset-card-badge asset-badge-contract">衍生合约 · 事件结算</span></div>
<div class="asset-card-grid">
<div class="asset-card-col"><p class="asset-col-label"><strong>是什么</strong></p><p>参与者围绕某个具体事件会不会发生来买卖合约，到期按事先写好的条件结算。</p></div>
<div class="asset-card-col asset-col-return"><p class="asset-col-label"><strong>回报从哪里来</strong></p><div class="asset-pills business-exchange" aria-label="回报要点：中途卖出或到期结算金额减本金与费用；赔付取决于事件结果与判定细则。"><span class="asset-pill asset-pill-cash">到期结算或中途转让</span><span class="asset-pill asset-pill-cost">扣本金与交易费</span><span class="asset-pill asset-pill-cost">依判定细则结算</span></div><p>中途卖出或到期结算拿到的钱，减去当初的本金和交易费用，就是这笔交易的盈亏；最后能不能拿到赔付，要看事件结果和合约规定的判定细则。</p></div>
</div>
<div class="asset-card-foot"><span class="asset-foot-label">相关词条</span><div class="asset-foot-links"><a href="/zh/notebook/#topic-H" data-planned-entry="NB-H01">事件合约与概率报价</a></div></div>
</section>
</div></div>

这些资产和工具的现金流和风险结构各不相同。无论持有哪一种，算清一笔投资的真实结果，都要把期间落袋的现金、手里剩余资产的价值和最初的投入放在一起，并扣除相应的费用。[^returns]

## 这套笔记的路线 {#nb-a01-path}

顺着 GEV 的订单拆解、底层风控原则与多流派对照，整套笔记按主线七卷与十组按需专题推进：

<figure class="flow-figure research-loop route-strip route-strip-7" id="nb-a01-route">
<div class="ff-head"><p class="ff-title">这套笔记的主线七卷</p><span class="ff-sub">共 80 篇，主线 37 篇</span></div>
<ol class="rl-steps">
<li class="rs-here"><span class="rl-who rl-who-agent">卷一 · 10 篇</span><strong>认识股票、市场与组合</strong><small>本篇所在的地基起点</small></li>
<li><span class="rl-who">卷二 · 5 篇</span><strong>生意、收入与现金底座</strong><small>收费模式、收入与三张财报</small></li>
<li><span class="rl-who">卷三 · 6 篇</span><strong>成本、壁垒与产业周期</strong><small>经营杠杆、定价权与供给周期</small></li>
<li><span class="rl-who">卷四 · 4 篇</span><strong>合并口径与资本配置</strong><small>分部合并、债务低谷与每股回报</small></li>
<li><span class="rl-who">卷五 · 6 篇</span><strong>路径、估值与投资判断</strong><small>非价格防火墙、融资底线与对手盘</small></li>
<li><span class="rl-who">卷六 · 3 篇</span><strong>回到组合与资本取舍</strong><small>过关门槛、两层防线与再平衡</small></li>
<li><span class="rl-who">卷七 · 3 篇</span><strong>跨公司印证与复盘</strong><small>Agent 协作、三表对账与到期复核</small></li>
</ol>
<p class="rs-optional"><strong>按需专题 43 篇</strong><span>行业研究与商业模式深潜</span><span>机构组合与对冲范式</span><span>金融条件与替代资产</span><span>基金跟踪与业绩比较</span><span>趋势规则与量化检验</span><span>保证金、对冲与股票合约</span><span>实物资产与期货</span><span>期权价格与策略</span><span>永续机制与持有结果</span><span>预测市场与经营判断</span></p>
<figcaption>主线七卷按顺序读；按需专题在实际用到时选读。完整篇目见<a href="/zh/notebook/reading-route/">阅读路线</a>。</figcaption>
</figure>

卷一基础十篇从股份权利、交易成交、期限与持有能力一直搭到跨资产组合底座；卷二至卷四沿“生意与财报双螺旋”依次打通收入现金底座、成本壁垒与产业周期、合并口径与资本配置；卷五完成多路径估值、融资底线与对手盘检验；卷六把共同暴露上限、短债现金储备与阶段性衍生品对冲合回账户；卷七收束于 Agent 辅助的跨公司三表印证、事前留档与前向基本面复盘。十组按需专题留在主线之外，随具体工具、行业或流派问题随时调阅。下一篇[《股票、公司与股价》](/zh/notebook/stocks-company-price/)从买入一股股票开始，拆解每股所有权与市值怎样连回公司经营。

<script type="module" src="/notebook/intro-interactions.js"></script>
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

[^stocks]: [FINRA：Stocks](https://www.finra.org/investors/investing/investment-products/stocks)。
[^gev-order]: [GE Vernova：2023 年 EnBW 发电项目订单公告](https://www.gevernova.com/news/press-releases/ge-vernova-secures-two-h-class-combined-cycle-equipment-orders-hydrogen-capability)。
[^gev-suppliers]: [GE Vernova：Gas Power Suppliers](https://www.gevernova.com/gas-power/about/suppliers)。
[^gev-annual]: [GE Vernova：2025 年报](https://www.gevernova.com/sites/default/files/gevernova_2025_annual_report.pdf#page=56)，Note 2，报告内页 44–45（PDF 第 56–57 页）：设备与服务的收入确认、开票及收款安排。
[^earnings]: [FINRA：What Is Earnings Season?](https://syndication.finra.org/content/what-earnings-season)，“How Does Earnings Season Impact Stocks?”。
[^bil]: State Street Global Advisors，[SPDR Bloomberg 1–3 Month T-Bill ETF（BIL）摘要招募说明书](https://www.sec.gov/Archives/edgar/data/1064642/000119312525256752/d50862d497k.htm)，2025-10-31，跟踪 1 至 3 个月美国短期国库券指数。
[^aqr-puts]: Roni Israelov（AQR Capital Management），[Pathetic Protection: The Elusive Benefits of Protective Puts](https://www.aqr.com/Insights/Research/White-Papers/Pathetic-Protection-The-Elusive-Benefits-of-Protective-Puts)，The Journal of Alternative Investments，2018，实证检验保护性 Put 的波动率风险溢价与路径依赖局限。
[^universa-2020]: Mark Spitznagel（Universa Investments），[2020 年 8 月公开访谈记录](https://www.cnbc.com/2020/08/17/universas-mark-spitznagel-on-the-hedge-funds-4000percent-return.html)，关于尾部期权预算与崩盘抄底现金的公开说明。
[^quant-2007]: Amir E. Khandani & Andrew W. Lo，[What Happened to the Quants in August 2007?](https://econpapers.repec.org/article/eeefinmar/v_3a14_3ay_3a2011_3ai_3a1_3ap_3a1-46.htm)，Journal of Financial Markets，2011，记录多因子量化策略因同业去杠杆引发流动性踩踏的实证过程。
[^bailey-1]: David H. Bailey、Jonathan M. Borwein、Marcos López de Prado & Qiji Jim Zhu，[Pseudo-Mathematics and Financial Charlatanism: The Effects of Backtest Overfitting on Out-of-Sample Performance](https://scholarworks.wmich.edu/math_pubs/40/)，Notices of the AMS，2014，论证高频与量化策略样本内回测过拟合的统计陷阱。
[^buffett-1989]: Warren Buffett，[Berkshire Hathaway 1989 年股东信](https://www.berkshirehathaway.com/letters/1989.html)，阐述长期企业所有权、保险浮存金与经济护城河复利逻辑。
[^munger-1994]: Charlie Munger，[A Lesson on Elementary, Worldly Wisdom As It Relates To Investment Management & Business](https://www.rbcbluebay.com/globalassets/documents/whats-a-share-price-worth.pdf)，1994，阐述企业高资本回报率长期复利与多学科模型边界。
[^bridgewater-aw]: Bridgewater Associates，[The All Weather Story](https://www.bridgewater.com/resources/all-weather-story.pdf)，2012，阐述增长与通胀四象限的跨资产风险平衡原理。
[^aqr-2012]: Clifford S. Asness、Andrea Frazzini & Lasse Heje Pedersen，[Leverage Aversion and Risk Parity](https://www.aqr.com/-/media/AQR/Documents/Insights/Journal-Article/Leverage-Aversion-and-Risk-Parity.pdf)，Financial Analysts Journal，2012，检验风险平价依赖温和债券杠杆平衡组合波动的理论机制与融资边界。
[^druck-wizards]: Jack D. Schwager，[《The New Market Wizards》— Stanley Druckenmiller 访谈（1992）](https://chian.io/projects/stanley-druckenmiller/sources/new-market-wizards-1992)，阐述决定长期回报的是看对赚多少与看错亏多少及迅速认错纪律。
[^druck-losttree]: Stanley Druckenmiller，[Lost Tree Club 演讲与问答（2015 年 1 月）](https://www.danielscrivner.com/stanley-druckenmiller-rare-lost-tree-club-lecture/)，关于集中赔率、流动性与宏观拐点识别的公开记录。
[^asset-overview]: 现金与存款：[FINRA—Bank Products](https://www.finra.org/investors/investing/investment-products/bank-products)；债券：[FINRA—Bonds](https://www.finra.org/investors/investing/investment-products/bonds)，尤其是 Total Return 与 Zero-Coupon Bond 词条；股权：[FINRA—Stocks](https://www.finra.org/investors/investing/investment-products/stocks)；房地产：[ASIC Moneysmart—Buying an investment property](https://moneysmart.gov.au/property-investment/buying-an-investment-property)；商品：[FINRA—Futures and Commodities](https://www.finra.org/investors/investing/investment-products/futures-and-commodities)；黄金：[World Gold Council—Gold Demand Sectors](https://www.gold.org/about-gold/gold-demand/by-sector)、[The challenge](https://www.gold.org/goldhub/research/golds-long-term-expected-returns/the-challenge) 开篇关于实物黄金现金流的说明，以及 [FINRA/CFTC 实物贵金属说明](https://syndication.finra.org/content/investor-bulletin-10-things-ask-buying-physical-gold-silver-or-other-metals)第 5–8 项；数字资产：[FINRA—Crypto Assets](https://www.finra.org/investors/investing/investment-products/crypto-assets)、[Ethereum.org—Staking](https://ethereum.org/staking/) 中的“What is staking?”及 [Investor.gov—Crypto Asset Interest-bearing Accounts](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/investor-bulletin-crypto-asset-interest-bearing-accounts)；外币：[Investor.gov—International Investing](https://www.investor.gov/introduction-investing/investing-basics/investment-products/international-investing) 中的汇率变化说明；基金与 ETF：[FINRA—Exchange-Traded Funds and Products](https://www.finra.org/investors/investing/investment-products/exchange-traded-funds-and-products)；REITs：[Investor.gov—Real Estate Investment Trusts](https://www.investor.gov/introduction-investing/investing-basics/investment-products/real-estate-investment-trusts-reits)；期权：[FINRA—Options](https://www.finra.org/investors/investing/investment-products/options)；期货：[CFTC—Basics of Futures Trading](https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/FuturesMarketBasics/index.htm) 及 [CME—Margin: Know What's Needed](https://www.cmegroup.com/education/courses/introduction-to-futures/margin-know-what-is-needed)；永续合约：[Coinbase—Understand perpetuals trading](https://www.coinbase.com/advanced-perpetuals) 及 [Funding rates](https://help.coinbase.com/en/coinbase/derivatives/funding-rate)；预测市场：[CFTC—Understanding Prediction Markets and Event Contracts](https://www.cftc.gov/LearnandProtect/PredictionMarkets)。
[^returns]: [FINRA：Return and Rate of Return](https://syndication.finra.org/content/key-concepts-return-and-rate-return)。
[^enbw-share]: [EnBW：Share](https://www.enbw.com/investors/share/)，Key figures of the EnBW share，德国市场代码 EBK。


## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
这是整套笔记的总起篇（NB-A01）。按读者问题讲清：一、从 GEV 取得 EnBW（EBK）燃气发电设备订单切入，区分订单金额、收入确认、会计利润与垫资现金低谷；二、由现金低谷与预期计价自然引出三条底层原则——单条实现路径上的反赌徒生存底线、风险收益守恒，以及宽漏斗高拒绝率的非共识拐点定价；三、说明日常零权利金结构防线（共同暴露上限、短期国库券现金储备、资产负债表缓冲）与阶段性合约对冲（上下游账目出现裂痕时按隐含波动率选用封顶期权或期货空头）的分工；四、顺着 GEV 订单说明 Agent 如何辅助跨公司一手材料核对，围绕“业务现在在哪里”和“现价正在押注哪条路径”做多路径推演，坚持非价格证据决定路径权重、事前留档并以事后基本面价值复核判断；五、不带主观偏见地介绍短线流动性交易、统计量化、市场中性多策略平台、深度价值、护城河长期复利、供给侧资本周期、多资产风险平价与宏观集中赔率八类流派的机理、适配禀赋与边界，说明本笔记面向独立资金的有舍有得；六、浏览 13 类常见资产工具与全书 80 篇学习路线（主线 37 篇 + 10 组按需专题 43 篇）。共同资料先读，流派与 13 类资产按提问展开对应分支。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-red-sugar.github.io/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-a01-source-02",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.gevernova.com/news/press-releases/ge-vernova-secures-two-h-class-combined-cycle-equipment-orders-hydrogen-capability"
      },
      "required_unit": {
        "locator": "2023-11-06公告主体：订单范围、合作方及设备和服务说明",
        "scope": "从订单与项目介绍到设备和后续服务安排",
        "purpose": "理解本篇 GEV 主例的实际范围与历史时态"
      },
      "title": "GE Vernova：2023年 EnBW 发电项目订单公告",
      "authors": [
        "GE Vernova"
      ],
      "version": "本篇查阅日期：2026-09-23"
    },
    {
      "source_id": "nb-a01-source-05",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://syndication.finra.org/content/what-earnings-season"
      },
      "required_unit": {
        "locator": "How Does Earnings Season Impact Stocks?",
        "scope": "实际结果、预期和未来展望的比较",
        "purpose": "解释事件与市场预期的关系"
      },
      "title": "FINRA：What Is Earnings Season?",
      "authors": [
        "FINRA"
      ],
      "version": "本篇查阅日期：2026-09-23"
    },
    {
      "source_id": "nb-a01-source-enbw-stock",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.enbw.com/investors/share/"
      },
      "required_unit": {
        "locator": "Key figures of the EnBW share",
        "scope": "Symbol EBK 与上市市场",
        "purpose": "核对案例客户的股票代码与市场。"
      },
      "title": "EnBW：Share",
      "authors": [
        "EnBW"
      ],
      "version": "查阅日期：2026-09-25"
    },
    {
      "source_id": "nb-p01-druck-wizards",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://chian.io/projects/stanley-druckenmiller/sources/new-market-wizards-1992"
      },
      "required_unit": {
        "locator": "访谈关于赔率与快速止损部分",
        "scope": "核对看对赚多少与看错亏多少及迅速退出的成对纪律",
        "purpose": "支撑本篇集中赔率与快速纠错的哲学讨论"
      },
      "title": "Jack D. Schwager：《The New Market Wizards》— Stanley Druckenmiller 访谈（1992）",
      "authors": [
        "Jack D. Schwager",
        "Stanley Druckenmiller"
      ],
      "version": "2026-11-26 核对公开转录摘录"
    },
    {
      "source_id": "nb-p04-bridgewater-aw",
      "access": {
        "kind": "pdf_full_text",
        "uri": "https://www.bridgewater.com/resources/all-weather-story.pdf"
      },
      "required_unit": {
        "locator": "All Weather 增长与通胀四象限及风险平价机制部分",
        "scope": "核对风险平价与传统 60/40 风险贡献失衡的原始推导",
        "purpose": "支撑流派版图中多资产风险平价的机理与边界说明"
      },
      "title": "Bridgewater Associates（2012）：The All Weather Story",
      "authors": [
        "Bridgewater Associates"
      ],
      "version": "2026-11-26 核对"
    },
    {
      "source_id": "nb-p02-quant-2007",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://econpapers.repec.org/article/eeefinmar/v_3a14_3ay_3a2011_3ai_3a1_3ap_3a1-46.htm"
      },
      "required_unit": {
        "locator": "摘要与第 1–2 节：2007 年 8 月量化因子去杠杆事件",
        "scope": "核对多因子量化策略在同业拥挤去杠杆下的流动性踩踏机理",
        "purpose": "支撑统计与量化流派的真实边界说明"
      },
      "title": "Khandani & Lo：What Happened to the Quants in August 2007?",
      "authors": [
        "Amir E. Khandani",
        "Andrew W. Lo"
      ],
      "version": "2026-11-26 核对"
    },
    {
      "source_id": "nb-p05-aqr-puts",
      "access": {
        "kind": "selected_chapters",
        "uri": "https://www.aqr.com/Insights/Research/White-Papers/Pathetic-Protection-The-Elusive-Benefits-of-Protective-Puts"
      },
      "required_unit": {
        "locator": "摘要与结论：保护性 Put 的波动率风险溢价损耗",
        "scope": "核对全年滚动虚值 Put 的常态保费拖累实证",
        "purpose": "支撑日常零权利金结构防线与阶段性衍生品对冲的分工理由"
      },
      "title": "Roni Israelov（AQR，2018）：Pathetic Protection: The Elusive Benefits of Protective Puts",
      "authors": [
        "Roni Israelov"
      ],
      "version": "2026-11-26 核对"
    }
  ],
  "required_readings_by_branch": {
    "FINRA：Stocks": [
      {
        "source_id": "nb-a01-source-01",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://www.finra.org/investors/investing/investment-products/stocks"
        },
        "required_unit": {
          "locator": "Essentials；Stock Performance；Common Stock",
          "scope": "仅阅读当前选中资产或业务关系涉及的章节，并保留必要条件",
          "purpose": "核对本篇相应定义、收付或成本关系"
        },
        "title": "FINRA：Stocks",
        "authors": [
          "FINRA"
        ],
        "version": "本篇查阅日期：2026-09-23"
      }
    ],
    "GE Vernova：Gas Power Suppliers": [
      {
        "source_id": "nb-a01-source-03",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://www.gevernova.com/gas-power/about/suppliers"
        },
        "required_unit": {
          "locator": "Powerful relationships；Supplier portal",
          "scope": "仅阅读当前选中资产或业务关系涉及的章节，并保留必要条件",
          "purpose": "核对本篇相应定义、收付或成本关系"
        },
        "title": "GE Vernova：Gas Power Suppliers",
        "authors": [
          "GE Vernova"
        ],
        "version": "本篇查阅日期：2026-09-23"
      }
    ],
    "GEV收入与资金": [
      {
        "source_id": "nb-a01-source-04",
        "access": {
          "kind": "pdf_full_text",
          "uri": "https://www.gevernova.com/sites/default/files/gevernova_2025_annual_report.pdf#page=56"
        },
        "required_unit": {
          "locator": "2025 年报 Note 2，PDF 第 56–57 页（报告内页 44–45）",
          "scope": "设备、长期合同和服务的收入确认及开票安排",
          "purpose": "区分履约收入与现金收付，不推定单笔 EnBW 条款"
        },
        "title": "GE Vernova：2025年报",
        "authors": [
          "GE Vernova"
        ],
        "version": "本篇查阅日期：2026-09-23"
      }
    ],
    "FINRA—Bank Products": [
      {
        "source_id": "nb-a01-source-06",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://www.finra.org/investors/investing/investment-products/bank-products"
        },
        "required_unit": {
          "locator": "Essentials；Savings Accounts；Certificates of Deposit；Interest Rates and Fees",
          "scope": "仅阅读当前选中资产或业务关系涉及的章节，并保留必要条件",
          "purpose": "核对本篇相应定义、收付或成本关系"
        },
        "title": "FINRA—Bank Products",
        "authors": [
          "FINRA"
        ],
        "version": "本篇查阅日期：2026-09-23"
      }
    ],
    "FINRA—Bonds": [
      {
        "source_id": "nb-a01-source-07",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://www.finra.org/investors/investing/investment-products/bonds"
        },
        "required_unit": {
          "locator": "债券与到期定义；Total Return；Zero-Coupon Bond",
          "scope": "仅阅读当前选中资产或业务关系涉及的章节，并保留必要条件",
          "purpose": "核对本篇相应定义、收付或成本关系"
        },
        "title": "FINRA—Bonds",
        "authors": [
          "FINRA"
        ],
        "version": "本篇查阅日期：2026-09-23"
      }
    ],
    "ASIC Moneysmart—Buying an investment property": [
      {
        "source_id": "nb-a01-source-08",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://moneysmart.gov.au/property-investment/buying-an-investment-property"
        },
        "required_unit": {
          "locator": "Pros and cons；Costs to own an investment property",
          "scope": "仅阅读当前选中资产或业务关系涉及的章节，并保留必要条件",
          "purpose": "核对本篇相应定义、收付或成本关系"
        },
        "title": "ASIC Moneysmart—Buying an investment property",
        "authors": [
          "ASIC Moneysmart"
        ],
        "version": "本篇查阅日期：2026-09-23"
      }
    ],
    "FINRA—Futures and Commodities": [
      {
        "source_id": "nb-a01-source-09",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://www.finra.org/investors/investing/investment-products/futures-and-commodities"
        },
        "required_unit": {
          "locator": "Essentials；商品分类与持有途径",
          "scope": "仅阅读当前选中资产或业务关系涉及的章节，并保留必要条件",
          "purpose": "核对本篇相应定义、收付或成本关系"
        },
        "title": "FINRA—Futures and Commodities",
        "authors": [
          "FINRA"
        ],
        "version": "本篇查阅日期：2026-09-23"
      }
    ],
    "World Gold Council—Gold Demand Sectors": [
      {
        "source_id": "nb-a01-source-10",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://www.gold.org/about-gold/gold-demand/by-sector"
        },
        "required_unit": {
          "locator": "Jewellery Demand；Investment；Technology",
          "scope": "仅阅读当前选中资产或业务关系涉及的章节，并保留必要条件",
          "purpose": "核对本篇相应定义、收付或成本关系"
        },
        "title": "World Gold Council—Gold Demand Sectors",
        "authors": [
          "World Gold Council"
        ],
        "version": "本篇查阅日期：2026-09-23"
      }
    ],
    "The challenge": [
      {
        "source_id": "nb-a01-source-11",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://www.gold.org/goldhub/research/golds-long-term-expected-returns/the-challenge"
        },
        "required_unit": {
          "locator": "开篇关于实物黄金自身不产生现金流的说明",
          "scope": "仅阅读当前选中资产或业务关系涉及的章节，并保留必要条件",
          "purpose": "核对本篇相应定义、收付或成本关系"
        },
        "title": "The challenge",
        "authors": [
          "World Gold Council"
        ],
        "version": "本篇查阅日期：2026-09-23"
      }
    ],
    "FINRA/CFTC实物贵金属说明": [
      {
        "source_id": "nb-a01-source-12",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://syndication.finra.org/content/investor-bulletin-10-things-ask-buying-physical-gold-silver-or-other-metals"
        },
        "required_unit": {
          "locator": "问题 5–8：现货价、买卖价差及交易和持有成本",
          "scope": "仅阅读当前选中资产或业务关系涉及的章节，并保留必要条件",
          "purpose": "核对本篇相应定义、收付或成本关系"
        },
        "title": "FINRA/CFTC 实物贵金属说明",
        "authors": [
          "FINRA",
          "CFTC"
        ],
        "version": "本篇查阅日期：2026-09-23"
      }
    ],
    "FINRA—Crypto Assets": [
      {
        "source_id": "nb-a01-source-13",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://www.finra.org/investors/investing/investment-products/crypto-assets"
        },
        "required_unit": {
          "locator": "Essentials；Native Crypto Assets；Tokens；Stablecoins",
          "scope": "仅阅读当前选中资产或业务关系涉及的章节，并保留必要条件",
          "purpose": "核对本篇相应定义、收付或成本关系"
        },
        "title": "FINRA—Crypto Assets",
        "authors": [
          "FINRA"
        ],
        "version": "本篇查阅日期：2026-09-23"
      }
    ],
    "Ethereum.org—Staking": [
      {
        "source_id": "nb-a01-source-14",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://ethereum.org/staking/"
        },
        "required_unit": {
          "locator": "What is staking?",
          "scope": "仅阅读当前选中资产或业务关系涉及的章节，并保留必要条件",
          "purpose": "核对本篇相应定义、收付或成本关系"
        },
        "title": "Ethereum.org—Staking",
        "authors": [
          "Ethereum.org"
        ],
        "version": "本篇查阅日期：2026-09-23"
      }
    ],
    "Investor.gov—Crypto Asset Interest-bearing Accounts": [
      {
        "source_id": "nb-a01-source-15",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/investor-bulletin-crypto-asset-interest-bearing-accounts"
        },
        "required_unit": {
          "locator": "利息账户与借贷活动的开篇说明",
          "scope": "仅阅读当前选中资产或业务关系涉及的章节，并保留必要条件",
          "purpose": "核对本篇相应定义、收付或成本关系"
        },
        "title": "Investor.gov—Crypto Asset Interest-bearing Accounts",
        "authors": [
          "U.S. Securities and Exchange Commission"
        ],
        "version": "本篇查阅日期：2026-09-23"
      }
    ],
    "Investor.gov—International Investing": [
      {
        "source_id": "nb-a01-source-16",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://www.investor.gov/introduction-investing/investing-basics/investment-products/international-investing"
        },
        "required_unit": {
          "locator": "Changes in currency exchange rates and currency controls",
          "scope": "仅阅读当前选中资产或业务关系涉及的章节，并保留必要条件",
          "purpose": "核对本篇相应定义、收付或成本关系"
        },
        "title": "Investor.gov—International Investing",
        "authors": [
          "U.S. Securities and Exchange Commission"
        ],
        "version": "本篇查阅日期：2026-09-23"
      }
    ],
    "FINRA—Exchange-Traded Funds and Products": [
      {
        "source_id": "nb-a01-source-17",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://www.finra.org/investors/investing/investment-products/exchange-traded-funds-and-products"
        },
        "required_unit": {
          "locator": "Essentials；ETFs；Fees and Expenses",
          "scope": "仅阅读当前选中资产或业务关系涉及的章节，并保留必要条件",
          "purpose": "核对本篇相应定义、收付或成本关系"
        },
        "title": "FINRA—Exchange-Traded Funds and Products",
        "authors": [
          "FINRA"
        ],
        "version": "本篇查阅日期：2026-09-23"
      }
    ],
    "Investor.gov—Real Estate Investment Trusts": [
      {
        "source_id": "nb-a01-source-18",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://www.investor.gov/introduction-investing/investing-basics/investment-products/real-estate-investment-trusts-reits"
        },
        "required_unit": {
          "locator": "What are REITs；What types of REITs are there；fees",
          "scope": "仅阅读当前选中资产或业务关系涉及的章节，并保留必要条件",
          "purpose": "核对本篇相应定义、收付或成本关系"
        },
        "title": "Investor.gov—Real Estate Investment Trusts",
        "authors": [
          "U.S. Securities and Exchange Commission"
        ],
        "version": "本篇查阅日期：2026-09-23"
      }
    ],
    "FINRA—Options": [
      {
        "source_id": "nb-a01-source-19",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://www.finra.org/investors/investing/investment-products/options"
        },
        "required_unit": {
          "locator": "Essentials；权利金、平仓与行权说明",
          "scope": "仅阅读当前选中资产或业务关系涉及的章节，并保留必要条件",
          "purpose": "核对本篇相应定义、收付或成本关系"
        },
        "title": "FINRA—Options",
        "authors": [
          "FINRA"
        ],
        "version": "本篇查阅日期：2026-09-23"
      }
    ],
    "CFTC—Basics of Futures Trading": [
      {
        "source_id": "nb-a01-source-20",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/FuturesMarketBasics/index.htm"
        },
        "required_unit": {
          "locator": "期货定义；交付或现金结算；账户盈亏调整",
          "scope": "仅阅读当前选中资产或业务关系涉及的章节，并保留必要条件",
          "purpose": "核对本篇相应定义、收付或成本关系"
        },
        "title": "CFTC—Basics of Futures Trading",
        "authors": [
          "CFTC"
        ],
        "version": "本篇查阅日期：2026-09-23"
      }
    ],
    "CME—Margin: Know What's Needed": [
      {
        "source_id": "nb-a01-source-21",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://www.cmegroup.com/education/courses/introduction-to-futures/margin-know-what-is-needed"
        },
        "required_unit": {
          "locator": "Understanding Margin；Types of Futures Margin",
          "scope": "仅阅读当前选中资产或业务关系涉及的章节，并保留必要条件",
          "purpose": "核对本篇相应定义、收付或成本关系"
        },
        "title": "CME—Margin: Know What's Needed",
        "authors": [
          "CME Group"
        ],
        "version": "本篇查阅日期：2026-09-23"
      }
    ],
    "Coinbase—Understand perpetuals trading": [
      {
        "source_id": "nb-a01-source-22",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://www.coinbase.com/advanced-perpetuals"
        },
        "required_unit": {
          "locator": "How perpetuals work；What are perpetual futures?",
          "scope": "仅阅读当前选中资产或业务关系涉及的章节，并保留必要条件",
          "purpose": "核对本篇相应定义、收付或成本关系"
        },
        "title": "Coinbase—Understand perpetuals trading",
        "authors": [
          "Coinbase"
        ],
        "version": "本篇查阅日期：2026-09-23"
      }
    ],
    "Funding rates": [
      {
        "source_id": "nb-a01-source-23",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://help.coinbase.com/en/coinbase/derivatives/funding-rate"
        },
        "required_unit": {
          "locator": "定义；Funding rate calculation；Funding fee",
          "scope": "仅阅读当前选中资产或业务关系涉及的章节，并保留必要条件",
          "purpose": "核对本篇相应定义、收付或成本关系"
        },
        "title": "Funding rates",
        "authors": [
          "Coinbase"
        ],
        "version": "本篇查阅日期：2026-09-23"
      }
    ],
    "CFTC—Understanding Prediction Markets and Event Contracts": [
      {
        "source_id": "nb-a01-source-24",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://www.cftc.gov/LearnandProtect/PredictionMarkets"
        },
        "required_unit": {
          "locator": "Event Contracts Explained；Contract Liquidity；结算及费用",
          "scope": "仅阅读当前选中资产或业务关系涉及的章节，并保留必要条件",
          "purpose": "核对本篇相应定义、收付或成本关系"
        },
        "title": "CFTC—Understanding Prediction Markets and Event Contracts",
        "authors": [
          "CFTC"
        ],
        "version": "本篇查阅日期：2026-09-23"
      }
    ],
    "FINRA：Return and Rate of Return": [
      {
        "source_id": "nb-a01-source-25",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://syndication.finra.org/content/key-concepts-return-and-rate-return"
        },
        "required_unit": {
          "locator": "Return；Rate of Return",
          "scope": "仅阅读当前选中资产或业务关系涉及的章节，并保留必要条件",
          "purpose": "核对本篇相应定义、收付或成本关系"
        },
        "title": "FINRA：Return and Rate of Return",
        "authors": [
          "FINRA"
        ],
        "version": "本篇查阅日期：2026-09-23"
      }
    ],
    "Buffett & Munger：长期复利": [
      {
        "source_id": "nb-a04-buffett-1989-1",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://www.berkshirehathaway.com/letters/1989.html"
        },
        "required_unit": {
          "locator": "Insurance Operations 与护城河复利部分",
          "scope": "仅阅读护城河长期复利与浮存金机制部分",
          "purpose": "核对护城河长期复利流派的资金禀赋来源"
        },
        "title": "Berkshire Hathaway 1989 年股东信",
        "authors": [
          "Berkshire Hathaway 1989 年股东信"
        ],
        "version": "本篇核对日期：2026-09-26；历史期间见正文脚注"
      },
      {
        "source_id": "nb-e07-munger-1994",
        "access": {
          "kind": "pdf_full_text",
          "uri": "https://www.rbcbluebay.com/globalassets/documents/whats-a-share-price-worth.pdf"
        },
        "required_unit": {
          "locator": "ROIC 与长期持有复利段落",
          "scope": "核对长期持有高 ROIC 生意与高估值边界",
          "purpose": "核对护城河复利流派机理"
        },
        "title": "Charlie Munger（1994）：A Lesson on Elementary, Worldly Wisdom As It Relates To Investment Management & Business",
        "authors": [
          "Charlie Munger"
        ],
        "version": "2026-11-27 核对引文原文"
      }
    ],
    "Bailey et al.：回测过拟合与统计检验": [
      {
        "source_id": "nb-b05-bailey-1",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://scholarworks.wmich.edu/math_pubs/40/"
        },
        "required_unit": {
          "locator": "摘要与回测过拟合主要定理",
          "scope": "仅核对样本内多重检验过拟合风险边界",
          "purpose": "支撑量化流派过拟合边界与基本面研究不靠股价回测论对错的讨论"
        },
        "title": "Bailey, Borwein, López de Prado & Zhu：Pseudo-Mathematics and Financial Charlatanism",
        "authors": [
          "David H. Bailey",
          "Jonathan M. Borwein",
          "Marcos López de Prado",
          "Qiji Jim Zhu"
        ],
        "version": "本篇核对日期：2026-10-12；采用期间见正文脚注"
      }
    ],
    "BIL 与尾部对冲参考": [
      {
        "source_id": "nb-p01-bil",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://www.sec.gov/Archives/edgar/data/1064642/000119312525256752/d50862d497k.htm"
        },
        "required_unit": {
          "locator": "Principal Investment Strategies（1–3 个月国库券）",
          "scope": "核对超短国债的零保费生息与低久期特征",
          "purpose": "核对短期国库券作为日常生息现金储备的特征"
        },
        "title": "State Street SPDR：Bloomberg 1–3 Month T-Bill ETF（BIL）摘要招募说明书",
        "authors": [
          "State Street Global Advisors"
        ],
        "version": "2026-11-26 核对"
      },
      {
        "source_id": "nb-p05-universa-2020",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://www.cnbc.com/2020/08/17/universas-mark-spitznagel-on-the-hedge-funds-4000percent-return.html"
        },
        "required_unit": {
          "locator": "尾部凸性对冲与复利讨论部分",
          "scope": "仅核对极端危机下尾部期权的干火药作用",
          "purpose": "对照阶段性尾部对冲与极端行情下现金储备的配合视角"
        },
        "title": "Mark Spitznagel / Universa Investments（2020）：尾部风险对冲与复利增长公开讨论记录",
        "authors": [
          "Mark Spitznagel"
        ],
        "version": "2026-11-26 核对公开记录"
      },
      {
        "source_id": "nb-p01-druck-losttree",
        "access": {
          "kind": "selected_chapters",
          "uri": "https://www.danielscrivner.com/stanley-druckenmiller-rare-lost-tree-club-lecture/"
        },
        "required_unit": {
          "locator": "集中仓位与流动性拐点演讲段落",
          "scope": "核对集中下注与流动性退出的配套前提",
          "purpose": "对照宏观集中赔率流派与本笔记独立资金定位"
        },
        "title": "Stanley Druckenmiller：Lost Tree Club 演讲与问答（2015 年 1 月）",
        "authors": [
          "Stanley Druckenmiller"
        ],
        "version": "2026-11-26 核对公开演讲记录"
      },
      {
        "source_id": "nb-p04-aqr-2012",
        "access": {
          "kind": "pdf_full_text",
          "uri": "https://www.aqr.com/-/media/AQR/Documents/Insights/Journal-Article/Leverage-Aversion-and-Risk-Parity.pdf"
        },
        "required_unit": {
          "locator": "导论与杠杆厌恶及融资边界部分",
          "scope": "核对风险平价依赖温和债券杠杆的机理与融资约束",
          "purpose": "核对风险平价流派边界"
        },
        "title": "Asness, Frazzini & Pedersen（2012）：Leverage Aversion and Risk Parity",
        "authors": [
          "Clifford S. Asness",
          "Andrea Frazzini",
          "Lasse H. Pedersen"
        ],
        "version": "2026-11-26 核对"
      }
    ]
  },
  "runtime_reading_log": [],
  "optional_readings": [],
  "export_mode": "public"
}
```

## Sources
- [FINRA：Stocks](https://www.finra.org/investors/investing/investment-products/stocks): 本篇采用的公开资料：FINRA：Stocks。具体采用范围见文章脚注与 Agent 阅读材料。
- [GE Vernova：2023年 EnBW 发电项目订单公告](https://www.gevernova.com/news/press-releases/ge-vernova-secures-two-h-class-combined-cycle-equipment-orders-hydrogen-capability): 本篇采用的公开资料：GE Vernova：2023年 EnBW 发电项目订单公告。具体采用范围见文章脚注与 Agent 阅读材料。
- [GE Vernova：Gas Power Suppliers](https://www.gevernova.com/gas-power/about/suppliers): 本篇采用的公开资料：GE Vernova：Gas Power Suppliers。具体采用范围见文章脚注与 Agent 阅读材料。
- [GE Vernova：2025年报](https://www.gevernova.com/sites/default/files/gevernova_2025_annual_report.pdf#page=56): 本篇采用的公开资料：GE Vernova：2025年报。具体采用范围见文章脚注与 Agent 阅读材料。
- [FINRA：What Is Earnings Season?](https://syndication.finra.org/content/what-earnings-season): 本篇采用的公开资料：FINRA：What Is Earnings Season?。具体采用范围见文章脚注与 Agent 阅读材料。
- [FINRA—Bank Products](https://www.finra.org/investors/investing/investment-products/bank-products): 本篇采用的公开资料：FINRA—Bank Products。具体采用范围见文章脚注与 Agent 阅读材料。
- [FINRA—Bonds](https://www.finra.org/investors/investing/investment-products/bonds): 本篇采用的公开资料：FINRA—Bonds。具体采用范围见文章脚注与 Agent 阅读材料。
- [ASIC Moneysmart—Buying an investment property](https://moneysmart.gov.au/property-investment/buying-an-investment-property): 本篇采用的公开资料：ASIC Moneysmart—Buying an investment property。具体采用范围见文章脚注与 Agent 阅读材料。
- [FINRA—Futures and Commodities](https://www.finra.org/investors/investing/investment-products/futures-and-commodities): 本篇采用的公开资料：FINRA—Futures and Commodities。具体采用范围见文章脚注与 Agent 阅读材料。
- [World Gold Council—Gold Demand Sectors](https://www.gold.org/about-gold/gold-demand/by-sector): 本篇采用的公开资料：World Gold Council—Gold Demand Sectors。具体采用范围见文章脚注与 Agent 阅读材料。
- [The challenge](https://www.gold.org/goldhub/research/golds-long-term-expected-returns/the-challenge): 本篇采用的公开资料：The challenge。具体采用范围见文章脚注与 Agent 阅读材料。
- [FINRA/CFTC 实物贵金属说明](https://syndication.finra.org/content/investor-bulletin-10-things-ask-buying-physical-gold-silver-or-other-metals): 本篇采用的公开资料：FINRA/CFTC 实物贵金属说明。具体采用范围见文章脚注与 Agent 阅读材料。
- [FINRA—Crypto Assets](https://www.finra.org/investors/investing/investment-products/crypto-assets): 本篇采用的公开资料：FINRA—Crypto Assets。具体采用范围见文章脚注与 Agent 阅读材料。
- [Ethereum.org—Staking](https://ethereum.org/staking/): 本篇采用的公开资料：Ethereum.org—Staking。具体采用范围见文章脚注与 Agent 阅读材料。
- [Investor.gov—Crypto Asset Interest-bearing Accounts](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/investor-bulletin-crypto-asset-interest-bearing-accounts): 本篇采用的公开资料：Investor.gov—Crypto Asset Interest-bearing Accounts。具体采用范围见文章脚注与 Agent 阅读材料。
- [Investor.gov—International Investing](https://www.investor.gov/introduction-investing/investing-basics/investment-products/international-investing): 本篇采用的公开资料：Investor.gov—International Investing。具体采用范围见文章脚注与 Agent 阅读材料。
- [FINRA—Exchange-Traded Funds and Products](https://www.finra.org/investors/investing/investment-products/exchange-traded-funds-and-products): 本篇采用的公开资料：FINRA—Exchange-Traded Funds and Products。具体采用范围见文章脚注与 Agent 阅读材料。
- [Investor.gov—Real Estate Investment Trusts](https://www.investor.gov/introduction-investing/investing-basics/investment-products/real-estate-investment-trusts-reits): 本篇采用的公开资料：Investor.gov—Real Estate Investment Trusts。具体采用范围见文章脚注与 Agent 阅读材料。
- [FINRA—Options](https://www.finra.org/investors/investing/investment-products/options): 本篇采用的公开资料：FINRA—Options。具体采用范围见文章脚注与 Agent 阅读材料。
- [CFTC—Basics of Futures Trading](https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/FuturesMarketBasics/index.htm): 本篇采用的公开资料：CFTC—Basics of Futures Trading。具体采用范围见文章脚注与 Agent 阅读材料。
- [CME—Margin: Know What's Needed](https://www.cmegroup.com/education/courses/introduction-to-futures/margin-know-what-is-needed): 本篇采用的公开资料：CME—Margin: Know What's Needed。具体采用范围见文章脚注与 Agent 阅读材料。
- [Coinbase—Understand perpetuals trading](https://www.coinbase.com/advanced-perpetuals): 本篇采用的公开资料：Coinbase—Understand perpetuals trading。具体采用范围见文章脚注与 Agent 阅读材料。
- [Funding rates](https://help.coinbase.com/en/coinbase/derivatives/funding-rate): 本篇采用的公开资料：Funding rates。具体采用范围见文章脚注与 Agent 阅读材料。
- [CFTC—Understanding Prediction Markets and Event Contracts](https://www.cftc.gov/LearnandProtect/PredictionMarkets): 本篇采用的公开资料：CFTC—Understanding Prediction Markets and Event Contracts。具体采用范围见文章脚注与 Agent 阅读材料。
- [FINRA：Return and Rate of Return](https://syndication.finra.org/content/key-concepts-return-and-rate-return): 本篇采用的公开资料：FINRA：Return and Rate of Return。具体采用范围见文章脚注与 Agent 阅读材料。
- [EnBW：Share](https://www.enbw.com/investors/share/): Key figures of the EnBW share：德国市场代码 EBK。
- [Berkshire Hathaway 1989 年股东信](https://www.berkshirehathaway.com/letters/1989.html): Warren Buffett，Berkshire Hathaway 1989 年股东信，Mistakes of the First Twenty-five Years：优秀企业、合理价格与时间的关系。
- [Bailey, Borwein, López de Prado & Zhu：Pseudo-Mathematics and Financial Charlatanism](https://scholarworks.wmich.edu/math_pubs/40/): David H. Bailey、Jonathan M. Borwein、Marcos López de Prado、Qiji Jim Zhu，Notices of the American Mathematical Society 61(5)，2014，摘要。采用尝试的策略组合越多、回测过拟合的可能越大的结论。
- [Charlie Munger（1994）：A Lesson on Elementary, Worldly Wisdom As It Relates To Investment Management & Business](https://www.rbcbluebay.com/globalassets/documents/whats-a-share-price-worth.pdf): Charlie Munger 1994 年在南加州大学商学院演讲核心论断：长期持有股票的年化回报终将趋近于底层企业的资本回报率——若企业四十年资本回报率仅 6%，即便大幅折价买入也难逃约 6% 回报；反之若能持续数十年以 18% 复利再投资，即便买入价偏贵仍能取得可观复利结果。
- [State Street SPDR：Bloomberg 1–3 Month T-Bill ETF（BIL）摘要招募说明书](https://www.sec.gov/Archives/edgar/data/1064642/000119312525256752/d50862d497k.htm): SEC EDGAR 披露的 BIL 摘要招募说明书（2025-10-31）：跟踪剩余期限 1 至 3 个月的美国短期国库券指数，总费用率约 0.14%。
- [Stanley Druckenmiller：Lost Tree Club 演讲与问答（2015 年 1 月）](https://www.danielscrivner.com/stanley-druckenmiller-rare-lost-tree-club-lecture/): Stanley Druckenmiller 2015 年 1 月在 Lost Tree Club 的公开演讲记录：阐述高赔率机会下的集中下注与紧盯风险，以及横跨股票、债券、商品与外汇的多资产选择思路。
- [Jack D. Schwager：《The New Market Wizards》— Stanley Druckenmiller 访谈（1992）](https://chian.io/projects/stanley-druckenmiller/sources/new-market-wizards-1992): Stanley Druckenmiller 复盘从 George Soros 学到的仓位与止损原则：决定长期业绩的并非单纯胜率，而是看对时给足仓位、看错时迅速止损离场。
- [Khandani & Lo：What Happened to the Quants in August 2007?](https://econpapers.repec.org/article/eeefinmar/v_3a14_3ay_3a2011_3ai_3a1_3ap_3a1-46.htm): Amir E. Khandani 与 Andrew W. Lo（2007 工作论文，Journal of Financial Markets 14(1)，2011）：实证复盘 2007 年 8 月 6—10 日多家低净敞口量化市场中性基金重挫 −5% 至 −30%、随后于 8 月 10 日大幅反弹的拥挤去杠杆链条。
- [Asness, Frazzini & Pedersen（2012）：Leverage Aversion and Risk Parity](https://www.aqr.com/-/media/AQR/Documents/Insights/Journal-Article/Leverage-Aversion-and-Risk-Parity.pdf): 发表于 Financial Analysts Journal 68(1)（2012）：提出杠杆厌恶假说，解释不愿或不能加杠杆的投资者过度拥挤于高波动股票、压低其风险调整回报，从而让超配低波动债券并施加温和杠杆的风险平价组合在 1926—2010 年美股美债样本中获得高于 60/40 的 Sharpe 比率。
- [Bridgewater Associates（2012）：The All Weather Story](https://www.bridgewater.com/resources/all-weather-story.pdf): 桥水基金官方白皮书：记录 1996 年为 Ray Dalio 家族信托创立全天候（All Weather）策略的演进，按增长超／低于预期与通胀超／低于预期四个象限各分配 25% 风险预算，不依赖宏观预测实现结构制衡。
- [Roni Israelov（AQR，2018）：Pathetic Protection: The Elusive Benefits of Protective Puts](https://www.aqr.com/Insights/Research/White-Papers/Pathetic-Protection-The-Elusive-Benefits-of-Protective-Puts): 发表于 The Journal of Alternative Investments（2018）：实证检验标普 500 保护性看跌期权策略，指出股指期权长期存在波动率风险溢价且受到期路径依赖制约，机械滚动买入看跌期权在多数环境下弱于直接降低股票仓位或分散配置。
- [Mark Spitznagel / Universa Investments（2020）：尾部风险对冲与复利增长公开讨论记录](https://www.cnbc.com/2020/08/17/universas-mark-spitznagel-on-the-hedge-funds-4000percent-return.html): Universa Investments 首席投资官 Mark Spitznagel 2020 年公开访谈与客户端信摘要：阐述将极小比例资金（示例约 3.3%）配入深度虚值尾部看跌期权，在崩盘时提供高凸性抄底现金，从而允许组合其余部分保持较高权益仓位以提升长期几何复利。

## Content relations
```json
[
  {
    "from": "zh-investment-returns",
    "relation": "part_of",
    "to": "topic-A",
    "reason": "主要 topic 归属"
  }
]
```

## Related entries
- [股票、公司与股价](https://ou-liu-red-sugar.github.io/zh/notebook/stocks-company-price/)
- [投资期限与现金需要](https://ou-liu-red-sugar.github.io/zh/notebook/investment-horizon-cash/)
- [亏损、波动与持有能力](https://ou-liu-red-sugar.github.io/zh/notebook/loss-volatility-holding-capacity/)
- [投资组合：分散、多资产与风险制衡](https://ou-liu-red-sugar.github.io/zh/notebook/portfolio-diversification-hedging/)
- [三张财报与经营活动](https://ou-liu-red-sugar.github.io/zh/notebook/three-financial-statements/)
