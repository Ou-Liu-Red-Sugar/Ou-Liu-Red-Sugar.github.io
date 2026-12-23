# 从账户目标与研究到资本取舍

承接多资产组合地基与单票价格位置分析，把账户期限、币种、税务与生存底线放进同一决策表；用宽漏斗高拒绝率瀑布把名义预期回报剥皮至净进攻补偿，锁定能改写仓位的决定性未知，并将“拒绝并持有附息短债干粉”确立为合法且常见的默认结果。

Entry: zh-account-goals-capital-hurdles | Node: NB-M02 | Language: zh | Editorial revision: 2026-12-02

[网页原文](https://ou-liu-red-sugar.github.io/zh/notebook/account-goals-capital-hurdles/) · [纯正文与脚注](https://ou-liu-red-sugar.github.io/llms/zh/notebook/account-goals-capital-hurdles.md) · [Agent 索引](https://ou-liu-red-sugar.github.io/agent/zh/index.md)

## 按节读取

- [先立账户约束表：期限、币种、税务与底线](https://ou-liu-red-sugar.github.io/agent/zh/read/account-goals-capital-hurdles/nb-m02-account-ledger.md)
- [宽漏斗高拒绝率：从毛回报到净进攻补偿](https://ou-liu-red-sugar.github.io/agent/zh/read/account-goals-capital-hurdles/nb-m02-hurdle-waterfall.md)
- [锁定决定性未知：研究预算不平均用力](https://ou-liu-red-sugar.github.io/agent/zh/read/account-goals-capital-hurdles/nb-m02-decisive-unknowns.md)
- [仓位分层与持有短债干粉的默认态](https://ou-liu-red-sugar.github.io/agent/zh/read/account-goals-capital-hurdles/nb-m02-dry-powder-default.md)

单节文件保留本节引用的脚注。下文收录原稿，文后列出核对资料。

## Supplied entry
<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261203p2">
<link rel="stylesheet" href="/notebook/labs/lab-base.css?v=20261203b">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

拿到一份经过对手盘拆解与原件核验的单票研究后，最容易迈错的一步，是把“这只股票低估了 15%”直接等同于“现在就该买进 15% 仓位”。股票的合理价值由企业现金流决定，但一笔钱能不能投进去、该配多深、值不值得卖掉旧持仓去换它，还要过账户自身这把尺子。

承接卷一[《投资组合：分散、多资产与风险制衡》](/zh/notebook/portfolio-diversification-hedging/)与卷五[《价格位置、Risk-Reward 与替代比较》](/zh/notebook/price-position-risk-reward-alternatives/)，本篇正式从单家公司回到真实账户：先立起约束决策表，再用**宽漏斗高拒绝率**门槛瀑布筛掉赔率偏薄的候选，集中精力补齐决定性未知，并确立持有附息短债等待的默认态。

## 先立账户约束表：期限、币种、税务与底线 {#nb-m02-account-ledger}

同一只经过严密核验的股票，交到两位投资人手里可能得出完全相反的操作结论。研究部门产出的路径区间与条件回报是客观输入，真正把研究转成交易指令的，是账户自身的四项物理约束：[^sec-alloc]

1. **近期刚性付款与期限**：未来 12–24 个月内确定要用的购房、缴税或经营支出，呼应[《投资期限与现金需要》](/zh/notebook/investment-horizon-cash/)，必须提前划出股票风险池，防止在周期低谷被迫变现。
2. **生活用币与资产币种**：资产以美元计价而支出以人民币、欧元或日元结算时，单票回报要叠加跨币种波动与换汇成本。
3. **账户税务与交易结构**：同一笔换仓在免税与应税账户下的税后门槛截然不同，卖出浮盈旧仓提前缴纳的资本利得税会直接侵蚀复利本金，须纳入账户约束核对。[^irs-tc409]
4. **单路径生存底线**：先反推全部进攻仓位同时撞上承压路径（p10 与余量）时的账户总回撤，确保最坏情形下仍不触及追加保证金、生活断流或心理崩盘。

<figure class="flow-figure" id="nb-m02-account-fig">
<div class="ff-head"><p class="ff-title">从单票研究到账户指令：四道账户约束过滤门</p><span class="ff-sub">客观研究负责给出价值区间与风险边界，账户约束决定资金上限与能否入场</span></div>
<div class="nb-fig-stage">
<div class="nb-flow">
  <div class="nb-step">
    <p class="nb-step-title">单票研究客观输出</p>
    <ul class="nb-step-list">
      <li>年化条件回报分布与 p10／余量下行底线</li>
      <li>Minsky 双口径姿态与所属赛道共同暴露</li>
    </ul>
  </div>
  <span class="nb-arrow" aria-hidden="true"></span>
  <div class="nb-step is-core">
    <p class="nb-step-title">账户四道约束决策表</p>
    <div class="nb-subgrid-2">
      <div class="nb-subtile"><strong>① 期限与付款</strong><span>刚性现金提前剥离</span></div>
      <div class="nb-subtile"><strong>② 币种与汇率</strong><span>对齐消费计价币种</span></div>
      <div class="nb-subtile"><strong>③ 税务账户形态</strong><span>应税换仓计入利得税</span></div>
      <div class="nb-subtile is-warn"><strong style="color:#8f6033">④ 单路径底线</strong><span>锁死低谷最大回撤</span></div>
    </div>
  </div>
  <span class="nb-arrow" aria-hidden="true"></span>
  <div class="nb-step is-solid-core">
    <p class="nb-step-title">账户资本决策</p>
    <ul class="nb-step-list">
      <li>个人专属过关门槛</li>
      <li>单票与赛道上限 · 入选或留短债干粉</li>
    </ul>
  </div>
</div>
</div>
<figcaption>把账户约束摆在桌面最前面，才能避免盲目照抄公开机构或他人持仓比例而承受超出自身期限的波动。</figcaption>
</figure>

## 宽漏斗高拒绝率：从毛回报到净进攻补偿 {#nb-m02-hurdle-waterfall}

遵循风险收益守恒，组合里任何一笔进攻性股票仓位都不能只拿名义预期涨幅去跟 0% 比较，须先严格扣除三道现实成本，再检验剩下的**净进攻补偿**：

\[
\text{净进攻补偿} = \mathbb{E}[\text{毛年化回报}] - r_{\text{短债}} - c_{\text{保护}} - c_{\text{税费与换仓}}
\]

<span data-text-versions id="nb-m02-text-hurdle">三道扣除项分别对应同币种无风险短债基准 \(r_{\text{短债}}\)、组合保护成本 \(c_{\text{保护}}\) 以及税费与换仓摩擦 \(c_{\text{税费与换仓}}\)。核算最后一项需将**交易执行成本**同**即期实现税负**拆开看：当前主流券商普遍低佣或零佣，大盘股纯换仓阻力很轻，真正大幅抬高门槛的是应税浮盈老仓卖出时当期触发的资本利得税<span data-text-detail>（以美元账户 2026-10 末截面参考：\(r_{\text{短债}}\) 锚定 DTB3 票息等价 4.097%；\(c_{\text{保护}}\) 计入警戒期看跌价差与领口期权的摊销保费预算，呼应 AQR 关于保护成本不可免费取得的实证；免利得税账户下大盘股买卖价差与股息预扣常仅 0.05%–0.2%，低流动性中小盘滑点与跨境换汇点差另计；美股应税卖出浮盈老仓须叠加短期最高 37% 或长期 15%–23.8% 的联邦利得税）</span>。[^fred-dtb3]<sup>，</sup>[^aqr-puts]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-m02-waterfall-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">宽漏斗高拒绝率过关门槛瀑布（2 年持有期年化口径）</p><div class="ff-switch" role="group" aria-label="切换候选案例" hidden><button type="button" data-ff-view-choice="pass" aria-pressed="true">低佣无实现税：毛回报 +14.5%</button><button type="button" data-ff-view-choice="reject" aria-pressed="false">应税浮盈换仓：毛回报 +8.5%</button></div></div>
<div class="nb-fig-stage" data-ff-only="pass">
<div class="nb-wf">
  <div class="nb-wf-row"><span class="nb-wf-lbl">毛预期年化</span><span class="nb-wf-meta"><strong>+14.5%</strong><span>含余量折价买点</span></span><div class="nb-wf-track" aria-hidden="true"><i class="nb-wf-bar" style="--start:0%;--len:96.67%;--bar-c:#4e8777"></i></div></div>
  <div class="nb-wf-row"><span class="nb-wf-lbl">① 扣短债基准</span><span class="nb-wf-meta"><strong class="is-warn">−4.1%</strong><span>DTB3 票息等价 · 余 +10.4%</span></span><div class="nb-wf-track" aria-hidden="true"><i class="nb-wf-bar" style="--start:69.33%;--len:27.33%;--bar-c:#a8743f"></i></div></div>
  <div class="nb-wf-row"><span class="nb-wf-lbl">② 扣保护成本</span><span class="nb-wf-meta"><strong class="is-warn">−1.4%</strong><span>阶段对冲＋缓冲 · 余 +9.0%</span></span><div class="nb-wf-track" aria-hidden="true"><i class="nb-wf-bar" style="--start:60.00%;--len:9.33%;--bar-c:#c2925e"></i></div></div>
  <div class="nb-wf-row"><span class="nb-wf-lbl">③ 交易执行摩擦</span><span class="nb-wf-meta"><strong>−0.1%</strong><span>低／零佣＋薄价差 · 余 +8.9%</span></span><div class="nb-wf-track" aria-hidden="true"><i class="nb-wf-bar" style="--start:59.33%;--len:0.67%;--bar-c:#6b9f8c"></i></div></div>
  <div class="nb-wf-row"><span class="nb-wf-lbl">净进攻补偿</span><span class="nb-wf-meta"><strong>+8.9%</strong><span>净补偿门槛 +5% · ✓ 过关换仓</span></span><div class="nb-wf-track" aria-hidden="true"><i class="nb-wf-bar" style="--start:0%;--len:59.33%;--bar-c:#145343"></i></div></div>
  <div class="nb-wf-scale-wrap"><div class="nb-div-scale" aria-hidden="true"><span style="left:0%;transform:none">0%</span><span style="left:33.3%">+5% 门槛</span><span style="left:66.7%">+10%</span><span style="left:100%;transform:translateX(-100%)">+15%</span></div></div>
</div>
</div>
<div class="nb-fig-stage" data-ff-only="reject" hidden>
<div class="nb-wf">
  <div class="nb-wf-row"><span class="nb-wf-lbl">毛预期年化</span><span class="nb-wf-meta"><strong class="is-warn">+8.5%</strong><span>温和折价候选</span></span><div class="nb-wf-track" aria-hidden="true"><i class="nb-wf-zero" style="--zero:16.67%"></i><i class="nb-wf-bar" style="--start:16.67%;--len:70.83%;--bar-c:#c2925e"></i></div></div>
  <div class="nb-wf-row"><span class="nb-wf-lbl">① 扣短债与保护</span><span class="nb-wf-meta"><strong class="is-warn">−5.5%</strong><span>4.1% + 1.4% · 余 +3.0%</span></span><div class="nb-wf-track" aria-hidden="true"><i class="nb-wf-zero" style="--zero:16.67%"></i><i class="nb-wf-bar" style="--start:41.67%;--len:45.83%;--bar-c:#a8743f"></i></div></div>
  <div class="nb-wf-row"><span class="nb-wf-lbl">② 扣交易价差</span><span class="nb-wf-meta"><strong class="is-ink">−0.1%</strong><span>低／零佣很轻 · 余 +2.9%（灰区）</span></span><div class="nb-wf-track" aria-hidden="true"><i class="nb-wf-zero" style="--zero:16.67%"></i><i class="nb-wf-bar" style="--start:40.83%;--len:0.83%;--bar-c:#7c8b83"></i></div></div>
  <div class="nb-wf-row"><span class="nb-wf-lbl">③ 应税实现利得税</span><span class="nb-wf-meta"><strong class="is-neg">−3.2%</strong><span>仅应税卖浮盈仓触发 · 利得税才是大头</span></span><div class="nb-wf-track" aria-hidden="true"><i class="nb-wf-zero" style="--zero:16.67%"></i><i class="nb-wf-bar" style="--start:14.17%;--len:26.67%;--bar-c:#d46b5c"></i></div></div>
  <div class="nb-wf-row"><span class="nb-wf-lbl">换仓净补偿</span><span class="nb-wf-meta"><strong class="is-neg">−0.3%</strong><span>✕ 留原仓或短债</span></span><div class="nb-wf-track" aria-hidden="true"><i class="nb-wf-zero" style="--zero:16.67%"></i><i class="nb-wf-bar" style="--start:14.17%;--len:2.50%;--bar-c:#b5483a"></i></div></div>
  <div class="nb-wf-scale-wrap"><div class="nb-div-scale" aria-hidden="true"><span style="left:0%;transform:none">−2%</span><span style="left:16.67%">0%</span><span style="left:58.33%">+5%</span><span style="left:100%;transform:translateX(-100%)">+10%</span></div></div>
</div>
</div>
<figcaption>点击切换两类场景：对比无实现税大盘换仓与应税浮盈旧仓的净补偿落差。</figcaption>
</figure>

<span data-text-versions id="nb-m02-text-taxbasis">严谨核算应税账户时，需要将股票与短债替代同时折成**税后同口径**再相减<span data-text-detail>（例如美债利息需按联邦普通所得税率缴纳，但豁免美国州及地方所得税；持有满一年的股票资本利得适用较低的长期联邦税率［0%、15% 或 20%］，持有未满一年则按普通税率计征［IRS Publication 550 与 Topic 409］。若卖出一只已有大幅未实现浮盈的老仓去换新股，相当于把本可递延多年的税款提前今天交掉，这笔提前流出的本金在未来几年损失的复利同样属于换仓门槛）</span>。[^irs-pub550]<sup>，</sup>[^irs-tc409]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure nb-lab" id="nb-m02-hurdle-lab" data-m02-hurdle-lab>
<div class="ff-head"><p class="ff-title">互动门槛瀑布：低佣免税换仓 vs. 应税浮盈利得税拖拽</p><span class="ff-sub">切换账户税务结构并拖动毛回报与旧仓浮盈，直观看清何时换仓几乎零阻力、何时税单成为主障碍</span></div>
<div class="lab-presets" role="group" aria-label="选择账户税务结构" hidden>
  <button type="button" data-m02-preset="notax" aria-pressed="true">零佣免利得税账户（0% 税）</button>
  <button type="button" data-m02-preset="ltcg" aria-pressed="false">美股应税长期浮盈换仓（23.8%）</button>
  <button type="button" data-m02-preset="stcg" aria-pressed="false">美股应税短期换仓（37%）</button>
</div>
<div class="lab-grid">
  <div class="lab-panel">
    <div class="lab-presets"><button type="button" class="lab-toggle-btn" data-m02-toggle="hedge" aria-pressed="true">计入警戒期期权保护预算（−1.4 pp）</button></div>
    <div class="lab-ctrl"><label for="m02-gross">新候选毛年化预期回报</label><output data-m02-out="gross">14.5%</output><input id="m02-gross" type="range" min="5" max="28" step="0.5" value="14.5" data-m02-in="gross" disabled></div>
    <div class="lab-ctrl"><label for="m02-rf">短债无风险基准（DTB3）</label><output data-m02-out="rf">4.1%</output><input id="m02-rf" type="range" min="0.5" max="5.5" step="0.2" value="4.1" data-m02-in="rf" disabled></div>
    <div class="lab-ctrl"><label for="m02-gain">拟卖出旧仓账面浮盈</label><output data-m02-out="gain">60%</output><input id="m02-gain" type="range" min="0" max="100" step="5" value="60" data-m02-in="gain" disabled></div>
  </div>
  <div class="lab-output">
    <div class="lab-kpis">
      <div class="lab-kpi"><span>保护成本拖拽</span><strong data-m02-out="hedge-drag">−1.4 pp</strong></div>
      <div class="lab-kpi"><span>换仓税费年度预算</span><strong class="is-pos" data-m02-out="tax-drag">−0.05 pp</strong></div>
      <div class="lab-kpi"><span>净进攻补偿</span><strong class="is-pos" data-m02-out="net">+8.9 pp</strong></div>
    </div>
    <div class="lab-bars">
      <div class="lab-bar-row"><span>毛预期回报</span><div class="lab-bar-track"><div class="lab-bar-fill" data-m02-bar="gross" style="width:58%;background:#4e8777"></div></div><span class="lab-bar-val">起点</span></div>
      <div class="lab-bar-row"><span>扣短债基准</span><div class="lab-bar-track"><div class="lab-bar-fill" data-m02-bar="rf" style="width:16.4%;background:#a8743f"></div></div><span class="lab-bar-val">机会成本</span></div>
      <div class="lab-bar-row"><span>扣保护＋税</span><div class="lab-bar-track"><div class="lab-bar-fill" data-m02-bar="cost" style="width:5.8%;background:#b5483a"></div></div><span class="lab-bar-val">摩擦项</span></div>
      <div class="lab-bar-row"><span>净进攻补偿</span><div class="lab-bar-track"><div class="lab-bar-fill" data-m02-bar="net" style="width:35.8%;background:#145343"></div></div><span class="lab-bar-val">余量</span></div>
    </div>
    <div class="lab-kpi"><span>漏斗判定结果</span><strong class="is-pos" data-m02-out="verdict">达到预设净补偿门槛</strong></div>
    <p class="lab-note" data-m02-note aria-live="polite">低／零佣金且无即期资本利得税：换仓执行价差摩擦仅约 −0.05 pp，几乎不构成换股阻力，只要新标的净进攻补偿（+8.9 pp）明显更优即可果断调仓。</p>
  </div>
</div>
<figcaption>切回“零佣免利得税账户”可见换仓摩擦低至 −0.05 pp，远不足以拦住换股；切到“美股应税长期／短期浮盈换仓”后，提前实现的利得税（税款按两年线性均摊）才会拉高门槛。</figcaption>
</figure>

## 锁定决定性未知：研究预算不平均用力 {#nb-m02-decisive-unknowns}

宽漏斗意味着每考察二十家公司，最后真正过关建仓的往往不到两三家。如果对每一家初筛候选都把几百页 10-K、全部次要子分部和十年历史新闻平均读一遍，研究时间很快会被耗干，却仍没摸清真正决定买不买的那一两颗螺丝。

更高效的排兵布阵，是在初读路径价值区间与价格位置后，先标出**决定性未知**（Decisive Unknowns）——也就是“只要答案往相反方向挪一步，就会直接推翻建仓或拒绝结论”的那 1–2 个核心卡点。先把全部调研火力压在决定性未知上，一旦证伪就干脆停止深挖、立刻转下一家，绝不因为已经花了两天功夫而强行买进。

<figure class="flow-figure" id="nb-m02-unknowns-fig">
<div class="ff-head"><p class="ff-title">决定性未知筛查：把调研深度压在改写仓位的那一颗卡点上</p><span class="ff-sub">先查能直接翻转买／不买结论的硬瓶颈，其余次要细节留待入围后再补齐</span></div>
<div class="nb-fig-stage">
<div class="nb-cols-3">
  <div class="nb-step is-core">
    <p class="nb-step-title">AMZN · 决定性未知</p>
    <ul class="nb-step-list">
      <li>1. 部分服务器 5 年折旧爬坡，AWS 利润率能否守住 33%</li>
      <li>2. 扩产期债市融资成本变动</li>
    </ul>
    <p class="nb-step-foot" style="color:#145343;font-weight:700">→ 直接决定能否进核心仓</p>
  </div>
  <div class="nb-step is-warn">
    <p class="nb-step-title">CAT · 决定性未知</p>
    <ul class="nb-step-list">
      <li>1. 发电利润率中枢能否永久跃升以对冲传统机械周期</li>
      <li>2. 现价已透支多半上行</li>
    </ul>
    <p class="nb-step-foot" style="color:#8f6033;font-weight:700">→ 无需深算细枝末节，先等</p>
  </div>
  <div class="nb-step is-risk">
    <p class="nb-step-title">CRWV · 决定性未知</p>
    <ul class="nb-step-list">
      <li>1. 12 个月 75.13 亿到期债与 15% 债息下融资窗口开合</li>
      <li>2. 现金陷阱契约与 355 亿租约</li>
    </ul>
    <p class="nb-step-foot" style="color:#b5483a;font-weight:700">→ 一票否决核心仓，防低谷稀释</p>
  </div>
</div>
</div>
<figcaption>先用决定性未知做快速剪枝：像 CoreWeave（CRWV）在扣 CapEx 庞氏姿态下的融资窗口问题，一旦触及生存红线就直接排除出核心重仓。</figcaption>
</figure>

像 Amazon（AMZN）、Caterpillar（CAT）与 CoreWeave（CRWV）的对照正说明了不平均用力的价值：面对现价远高于路径中枢的 CAT，或者扣 CapEx 落入庞氏且短期偿债紧绷的 CRWV，研究者先用半天摸清核心卡点就足以做出“等待”或“排除”的资本决定，把最充裕的时间留给真正接近过关门槛的折价候选。[^amzn-10q-26q3]<sup>，</sup>[^cat-10q-26q3]<sup>，</sup>[^crwv-10q-26q2]

## 仓位分层与持有短债干粉的默认态 {#nb-m02-dry-powder-default}

许多公募或相对收益经理之所以在估值高位依然满仓硬扛，是因为基金契约强迫他们贴近指数基准，手里留三成现金就会被质疑“收管理费却不干活”。独立个人或灵活资金最大的制度优势，恰恰在于可以把**“拒绝交易、持有附息短期国债”设为合法且高频的默认结果**（现实替代阶梯详见卷五[《价格位置、Risk-Reward 与替代比较》](/zh/notebook/price-position-risk-reward-alternatives/)）。<span data-text-versions id="nb-m02-text-floor">这里还要留一条跨宏观周期的边界约束：当短期国债扣除通胀后的**真实收益率长期逼近零甚至为负**时，全仓停在现金会持续丧失购买力，账户宜预先划定一笔**核心宽基指数或高现金流复利底仓**承担保值底盘<span data-text-detail>（例如 2010–2021 年多数年份美债短端名义利率接近 0%–2%、扣除通胀后实际收益率为负，一味等待绝对高票息容易造成多年踏空；留住核心复利底仓后，其余增量进攻资金与高估值阶段再继续严守宽漏斗与短债等待纪律）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

评估一只股票能不能进核心仓、该配多大比例时，**切忌用成熟现金牛的资产负债表标尺去一刀切要求成长期企业**。处于高速扩张阶段的科技、软件、医药或基础设施成长股，前置研发、获客与资本开支天然会压低当期自由现金流，如果机械要求它们当下就录得成熟龙头那样丰厚的 FCF 覆盖或极低市盈率，反而会在复利斜率较高的扩张窗口把优质成长标的提前筛掉。

更贴近现实的做法，是按**企业所处生命周期阶段**分别匹配资产负债表要求，再用仓位层级而非简单一票否决来承接风险差异：

| 审视维度 | 成熟期／现金牛标的（如 Microsoft（MSFT）、Coca-Cola（KO）、Otis（OTIS）） | 高成长／扩张期标的（如早期云、软件或前沿技术扩张） | 跨阶段共守的生存红线（不分成长与成熟） |
| :--- | :--- | :--- | :--- |
| **现金流与盈利预期** | 要求稳态自由现金流自足，OCF 与 FCF 双重覆盖本息 | 允许当期 FCF 偏薄或阶段性为负，重点看**毛利率与单位经济模型为正** | 拒绝单位经济长期为负且看不到规模杠杆收敛的烧钱模式 |
| **负债与流动性焦点** | 看净债务／EBITDA 与常态利息保障倍数 | 看**净现金与未提授信跑道**能否覆盖未来 24–36 个月投入，且无近期子弹债墙 | 警惕“高息短债墙 ＋ 刚性不可撤销长租／照付不议”双杀（如 WeWork（WE）、CRWV） |
| **支出弹性（刹车能力）** | 资本开支以维持与渐进扩产为主 | 区分**可裁量投入**（研发、获客、短周期设备，遇冷可主动减速转正 FCF）与刚性承诺 | 融资窗口一旦关闭，若停扩后仍持续刚性失血，就不进入核心重仓 |

把账户资本按赔率厚度、生命周期匹配的财务韧性与单路径底线划进四个清晰层级，既能像 Stanley Druckenmiller 强调的那样把重仓留给赔率极度倾斜的少数拐点，又能给高成长弹性留出合规仓位，避免为了凑满仓位把平庸标的塞进组合：[^druck-wizards]

<figure class="flow-figure" id="nb-m02-tiers-fig">
<div class="ff-head"><p class="ff-title">账户四档仓位分层与默认附息短债底座</p><span class="ff-sub">多数候选项落在拒绝清单，待命资金停在 1–3 个月国库券赚取正票息等待好球</span></div>
<div class="nb-fig-stage">
<div class="nb-cols">
  <div class="nb-step is-solid-core">
    <p class="nb-step-title">① 核心进攻仓</p>
    <ul class="nb-step-list">
      <li>净补偿远超门槛 · 阶段匹配财务韧性 · 通过对手盘核查</li>
    </ul>
    <p class="nb-step-foot">受单票与共因上限约束</p>
  </div>
  <div class="nb-step is-core">
    <p class="nb-step-title">② 试探／成长弹性仓</p>
    <ul class="nb-step-list">
      <li>赔率已进入过关边沿 · 关键卡点待季报兑现 · 容许成长期投入波动</li>
    </ul>
    <p class="nb-step-foot" style="color:#145343;font-weight:700">限单票上限，防融资冲击</p>
  </div>
  <div class="nb-step is-warn">
    <p class="nb-step-title">③ 极端偏斜对冲仓</p>
    <ul class="nb-step-list">
      <li>常规路径赔率不足 · 特定余量下具高赔付 · 仅作特定尾部平衡</li>
    </ul>
    <p class="nb-step-foot" style="color:#8f6033;font-weight:700">严格控占比，防常规失血</p>
  </div>
  <div class="nb-step is-dashed">
    <p class="nb-step-title">④ 默认短债干粉</p>
    <ul class="nb-step-list">
      <li>1–3M 国库券／BIL · 稳拿 ~4.1% 票息 · 承接全部未过关资金</li>
    </ul>
    <p class="nb-step-foot" style="color:#145343;font-weight:700">默认合法态 · 逆势弹药</p>
  </div>
</div>
</div>
<figcaption>没有达到净进攻补偿门槛的资金自然停在 1–3 个月短债（如 SPDR Bloomberg 1–3 Month T-Bill ETF，BIL）中，既不闲置也不降格以求。</figcaption>
</figure>

把短债干粉设为默认底座以后，账户的容错率与从容度截然不同：当市场狂热把绝大多数标的推到门槛上方时，现金比例自然抬高，既省下保费又锁定正票息；当恐慌把基本面稳健的龙头砸回折价区时，手头现成的短债立刻变身无杠杆逆势弹药。[^bil]

不过，哪怕每一只入选核心仓的个股单独看都跨过了门槛，如果三四只股票恰好绑在同一条半导体或算力资本开支周期上，整个账户依然会暴露在单一共因回撤之下。下一篇[《组合共同暴露、共因上限与两层防线》](/zh/notebook/portfolio-two-layer-protection/)接着解决跨标的共同暴露上限，以及何时从日常零保费防线切换至阶段性衍生品保护。


<script src="/notebook/capital-hurdles/ui.js?v=20261203c" defer></script>
[^sec-alloc]: U.S. Securities and Exchange Commission（Investor.gov），[Beginners' Guide to Asset Allocation, Diversification, and Rebalancing](https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset-allocation-diversification-rebalancing)，关于投资期限、风险承受力与资产配置约束的基础说明。
[^irs-tc409]: Internal Revenue Service，[Tax Topic No. 409: Capital Gains and Losses](https://www.irs.gov/taxtopics/tc409)，2026-12-02 查阅，短期与长期资本利得税率分层规则。
[^fred-dtb3]: Federal Reserve Bank of St. Louis FRED，[3-Month Treasury Bill Secondary Market Rate（DTB3）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DTB3&cosd=2007-01-01&coed=2026-10-31)，2026-10-29 观测值 4.00%（票息等价折算 4.097%），及同期 DGS10（4.98%）与 DBAA（6.47%）。
[^aqr-puts]: Roni Israelov（AQR Capital Management），[Pathetic Protection: The Elusive Benefits of Protective Puts](https://www.aqr.com/Insights/Research/White-Papers/Pathetic-Protection-The-Elusive-Benefits-of-Protective-Puts)，2018，关于组合下行保护显性成本的长期实证。
[^irs-pub550]: Internal Revenue Service，[Publication 550: Investment Income and Expenses](https://www.irs.gov/publications/p550)，美债利息联邦／州税区别与证券投资资本利得计税规则。
[^amzn-10q-26q3]: Amazon.com, Inc.，[2026 年第三季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm)，2026-10-30 提交，AWS 分部利润率与资本开支承诺。
[^cat-10q-26q3]: Caterpillar Inc.，[2026 年第三季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm)，2026-11-04 提交，发电与工程机械板块分化及合同负债。
[^crwv-10q-26q2]: CoreWeave, Inc.，[2026 年第二季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm)，2026-08-12 提交，一年内到期债务 75.13 亿美元及未起租租约 355 亿美元。
[^druck-wizards]: Jack D. Schwager，[《The New Market Wizards》— Stanley Druckenmiller 访谈（1992）](https://chian.io/projects/stanley-druckenmiller/sources/new-market-wizards-1992)，关于高选择度与把重仓留给极少数非对称赔率机会的讨论。
[^bil]: State Street Global Advisors，[SPDR Bloomberg 1–3 Month T-Bill ETF（BIL）摘要招募说明书](https://www.sec.gov/Archives/edgar/data/1064642/000119312525256752/d50862d497k.htm)，2025-10-31。


## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
本篇为主线卷六开篇 NB-M02《从账户目标与研究到资本取舍》，承接 NB-P01 多资产组合地基与 NB-F05 价格位置及现实替代比较，围绕风险收益守恒与宽漏斗高拒绝率建立账户级资本配置门槛。全篇分四节：一、账户约束决策表（#nb-m02-account-ledger）：把期限与近期付款隔离、生活用币与资产币种、低／零佣金与应税利得税结构及单路径生存底线放进同一决策表。二、宽漏斗高拒绝率门槛瀑布（#nb-m02-hurdle-waterfall）：将名义毛预期年化回报依次扣除无风险短债基准（DTB3 票息等价 4.097%）、双层组合保护预算与税费换仓摩擦，明确拆开今天低／零佣金下极轻的交易价差摩擦（约 0.05%–0.1%，免利得税场景下换仓阻力很小）与美股等应税账户卖出大幅浮盈旧仓触发的即期资本利得税拖拽，并配互动推演器实时验算。三、锁定决定性未知（#nb-m02-decisive-unknowns）：先查直接改写结论的 1–2 个卡点。四、按生命周期分层审视资产负债表与四档仓位（#nb-m02-dry-powder-default）：区分成熟期现金牛（看稳态 FCF 与低净杠杆）与成长期企业（看 24–36 个月净现金跑道、正单位经济与可裁量刹车能力，不按成熟期标准一刀切），划分核心进攻仓、试探／成长弹性仓、极端偏斜对冲仓与默认附息短债干粉，并交代低／负实际利率体制下的核心复利底仓规则，交接至 NB-M03。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-red-sugar.github.io/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-m03-fred-dtb3",
      "access": {
        "kind": "html_full_text",
        "uri": "https://fred.stlouisfed.org/graph/fredgraph.csv?id=DTB3&cosd=2007-01-01&coed=2026-10-31"
      },
      "required_unit": {
        "locator": "2026-10-29 观测值（4.00% 银行贴现率，折合 4.097% 票息等价收益率），对照 DGS10（4.98%）与 DBAA（6.47%）。",
        "scope": "核对账户进攻过关门槛瀑布中的无风险短债起点基准与附息干粉收益率。",
        "purpose": "量化候选股票预期回报必须跨过的第一道机会成本台阶。"
      },
      "title": "FRED：3-Month Treasury Bill Secondary Market Rate, Discount Basis（DTB3）",
      "authors": [
        "Board of Governors of the Federal Reserve System",
        "Federal Reserve Bank of St. Louis"
      ],
      "version": "2026-11-28 核对 FRED"
    },
    {
      "source_id": "nb-m02-irs-tc409",
      "access": {
        "kind": "html_full_text",
        "uri": "https://www.irs.gov/taxtopics/tc409"
      },
      "required_unit": {
        "locator": "短期资本利得（持有满一年及以下）与长期资本利得（持有一年以上）税率分层及亏损抵扣规则。",
        "scope": "核对应税账户卖出旧盈利仓位换股时立即实现的税负摩擦与持有期限门槛。",
        "purpose": "论证为何替换现有持仓的过关门槛高于纯新增现金建仓。"
      },
      "title": "IRS Tax Topic No. 409：Capital Gains and Losses",
      "authors": [
        "Internal Revenue Service"
      ],
      "version": "2026-12-02 核对 IRS"
    },
    {
      "source_id": "nb-p01-bil",
      "access": {
        "kind": "html_full_text",
        "uri": "https://www.sec.gov/Archives/edgar/data/1064642/000119312525256752/d50862d497k.htm"
      },
      "required_unit": {
        "locator": "投资目标、1–3 个月国库券持仓结构与费用率说明。",
        "scope": "核对将拒绝交易后的待命资金停放于低久期附息短债工具的现金流与费用特征。",
        "purpose": "落实“拒绝并持有短债干粉”作为默认仓位配置的现实载体。"
      },
      "title": "State Street SPDR：Bloomberg 1–3 Month T-Bill ETF（BIL）摘要招募说明书",
      "authors": [
        "State Street Global Advisors"
      ],
      "version": "2026-11-26 核对"
    },
    {
      "source_id": "nb-p05-aqr-puts",
      "access": {
        "kind": "pdf_full_text",
        "uri": "https://www.aqr.com/Insights/Research/White-Papers/Pathetic-Protection-The-Elusive-Benefits-of-Protective-Puts"
      },
      "required_unit": {
        "locator": "保护性看跌期权的长期权利金损耗与风险收益权衡结论。",
        "scope": "核对组合保护隐含或显性成本为何必须提前计入单票过关门槛瀑布。",
        "purpose": "呼应风险收益守恒原则，防止忽略风控成本高估单票净补偿。"
      },
      "title": "Roni Israelov（AQR，2018）：Pathetic Protection: The Elusive Benefits of Protective Puts",
      "authors": [
        "Roni Israelov"
      ],
      "version": "2026-11-26 核对"
    }
  ],
  "runtime_reading_log": [],
  "export_mode": "public",
  "optional_readings": []
}
```

## Sources
- [IRS Tax Topic No. 409：Capital Gains and Losses](https://www.irs.gov/taxtopics/tc409): 美国国税局（IRS）关于短期与长期资本利得税率分层、持有满一年门槛及资本亏损年度抵扣限额的公开税则说明。
- [FRED：Moody's Seasoned Baa Corporate Bond Yield（DBAA）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DBAA&cosd=2007-01-01&coed=2026-10-31): 美联储圣路易斯分行 FRED Moody's Baa 级企业债收益率（DBAA）：2026-10-29 观测值为 6.47%，用于对照信用下沉门槛与股权风险溢价补偿。
- [FRED：Market Yield on U.S. Treasury Securities at 10-Year Constant Maturity（DGS10）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS10&cosd=2007-01-01&coed=2026-10-31): 美联储圣路易斯分行 FRED 10 年期固定期限美国国债收益率（DGS10）：2026-10-29 观测值为 4.98%，用作长久期无风险收益率与股权风险溢价对照基准。
- [FRED：3-Month Treasury Bill Secondary Market Rate, Discount Basis（DTB3）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DTB3&cosd=2007-01-01&coed=2026-10-31): 美联储圣路易斯分行 FRED 3 个月美国国库券二级市场银行贴现率（DTB3）：2026-10-29 观测值为 4.00%（银行贴现口径），按票息等价收益率公式 365·dr/(360−91·dr)×100 折算为 4.097%，于观测日次一工作日（T−1 日历日滞后规则）进入研究可知基准。
- [Amazon.com, Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm): Amazon 2026 年第三季度 Form 10-Q（2026-10-30 提交 SEC）：截至 2026-09-30，现金及有价证券 114,226 M 美元、长期债务面值 180,887 M、融资租赁 17,955 M、融资义务 11,565 M、未归属 RSU 223.3 M 股；披露表外未起租租赁承诺 1,649.2 亿美元、设备与无条件采购承诺 1,596.4 亿美元、TTM 未付 PP&E 变动 +267.8 亿美元，以及 2,988.0 亿美元三级流动性 AI 实验室投资（含 Anthropic 与 OpenAI 优先股及可转债）对应 5,780 亿美元 AWS RPO。
- [Caterpillar Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm): Caterpillar 2026 年第三季度 Form 10-Q（2026-11-04 提交 SEC）：截至 2026-09-30，客户预付款与合同负债升至 8,706 M 美元（环比 +19.6%、同比 +96.8%，前 9 个月净流入 4,002 M 美元占 MP&E 经营现金流 11,534 M 约 35%）；发电板块高景气（Q3 +30%、积压 780 亿美元）与工程机械 Q4 16 亿美元经销商去库形成周期背离；MP&E 制造口径外部净债务 775 M、TTM 经营现金流 16,067 M、CapEx 2,831 M、利息 525 M、一年到期本金 36 M（双口径覆盖 28.64 倍 / 23.59 倍，对照合并 13,035 M 一年到期债务中 99.7% 属 Cat Financial）；质保准备 1,794 M、未执行回购授权 7,192 M 美元，Rail 由 P&E 内部分部重分类至 RI。
- [CoreWeave, Inc.：2026 年 Q2 Form 10-Q（截至 2026-06-30）](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm): CoreWeave 2026 年第二季度 Form 10-Q（2026-08-12 提交 SEC）：截至 2026-06-30，现金及有价证券 5,539 M 美元、总债务 35,551 M 美元、12 个月到期债务 7,513 M 美元（区分追索与非追索部分，对应 XBRL 年报代理口径 6,180 M）、TTM 经营现金流 69.1 亿（含递延收入流入 47.96 亿，占比 69.4%；期末递延收入 96.92 亿美元）、CapEx 205.7 亿、表外未起租租赁 355.0 亿美元（另有 147.0 亿 393 MW 容量上限），以及单季前三大客户集中度（36%、26%、10%）。
- [State Street SPDR：Bloomberg 1–3 Month T-Bill ETF（BIL）摘要招募说明书](https://www.sec.gov/Archives/edgar/data/1064642/000119312525256752/d50862d497k.htm): SEC EDGAR 披露的 BIL 摘要招募说明书（2025-10-31）：跟踪剩余期限 1 至 3 个月的美国短期国库券指数，总费用率约 0.14%。
- [Jack D. Schwager：《The New Market Wizards》— Stanley Druckenmiller 访谈（1992）](https://chian.io/projects/stanley-druckenmiller/sources/new-market-wizards-1992): Stanley Druckenmiller 复盘从 George Soros 学到的仓位与止损原则：决定长期业绩的并非单纯胜率，而是看对时给足仓位、看错时迅速止损离场。
- [SEC Investor.gov：Beginners’ Guide to Asset Allocation, Diversification, and Rebalancing](https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset): SEC Investor.gov 投资者指南，说明资产配置、类别间与类别内两层分散、定期或偏离阈值再平衡，以及用新增资金买入低配资产以减少税费摩擦。
- [Roni Israelov（AQR，2018）：Pathetic Protection: The Elusive Benefits of Protective Puts](https://www.aqr.com/Insights/Research/White-Papers/Pathetic-Protection-The-Elusive-Benefits-of-Protective-Puts): 发表于 The Journal of Alternative Investments（2018）：实证检验标普 500 保护性看跌期权策略，指出股指期权长期存在波动率风险溢价且受到期路径依赖制约，机械滚动买入看跌期权在多数环境下弱于直接降低股票仓位或分散配置。
- [IRS Publication 550](https://www.irs.gov/publications/p550): IRS Publication 538，Cash Method—Income、Constructive receipt；IRS Publication 550，Dividends Used To Buy More Stock、What Is a Sale or Trade?、Redemption of stock、Capital Gains and Losses。未出售者的表述是将处置规则用于普通公开市场回购的情形。

## Content relations
```json
[
  {
    "from": "zh-account-goals-capital-hurdles",
    "relation": "part_of",
    "to": "topic-M",
    "reason": "主要 topic 归属"
  }
]
```

## Related entries
- [投资期限与现金需要](https://ou-liu-red-sugar.github.io/zh/notebook/investment-horizon-cash/)
- [投资组合：分散、多资产与风险制衡](https://ou-liu-red-sugar.github.io/zh/notebook/portfolio-diversification-hedging/)
- [价格位置、Risk-Reward 与替代比较](https://ou-liu-red-sugar.github.io/zh/notebook/price-position-risk-reward-alternatives/)
- [对手盘分析、四分法拆解与前向更新](https://ou-liu-red-sugar.github.io/zh/notebook/counterparty-analysis-firewall/)
- [组合共同暴露、共因上限与两层防线](https://ou-liu-red-sugar.github.io/zh/notebook/portfolio-two-layer-protection/)
- [组合再平衡、持续跟踪与复盘](https://ou-liu-red-sugar.github.io/zh/notebook/portfolio-rebalancing-tracking-review/)
