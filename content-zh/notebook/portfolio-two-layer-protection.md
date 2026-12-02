{
  "title": "组合共同暴露、共因上限与两层防线",
  "description": "以单路径生存底线与风险收益守恒统筹组合风控：日常依靠共同暴露仓位上限、生息短债现金储备与企业资产负债表缓冲实现零保费抗震；当跨公司三表对账亮起裂痕且预期拥挤时，再按隐含波动率（IV）水位与基本面价值分位启用看跌价差、领口、海鸥或期货空头做阶段性保护。",
  "layout": "entry",
  "notebookid": "zh-portfolio-two-layer-protection",
  "math": true,
  "body_format": "markdown",
  "translationKey": "zh-portfolio-two-layer-protection"
}

<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261127d">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

[《投资组合：分散、多资产与风险制衡》](/zh/notebook/portfolio-diversification-hedging/)拆穿了只数股票个数做分散的错觉，也算清了常年滚动购买看跌期权的保费代价。长期实证反复印证，在常态市场里机械买入深度虚值 Put，会因为持续支付波动率风险溢价而拖累复利净值，在缓跌行情里往往还不如直接留出一部分现金储备[^aqr-puts]<sup>，</sup>[^aqr-fastslow]。

既然全年买期权保险太贵、单看代码分散又挡不住同一条产业链的共振回撤，稳健的独立账户就需要把防守拆成日常与非常态两道阀门：平时靠不付权利金的仓位结构与短债储备托底，等到跨公司财务账目出现实质裂痕且市场预期拥挤时，再按衍生品定价高低启用有预算、有退出条件的阶段性对冲。

## 单路径底线与研究、配置两道工序 {#nb-m03-two-layer-architecture}

风险收益守恒意味着任何保护都有标价。反赌徒的账户设计放弃靠单次重仓赌赢翻倍的侥幸，先把“不在低谷被迫出局”放在第一位，再把有限的风险预算留给赔率足够厚的基本面拐点（详见[《从账户目标与研究到资本取舍》](/zh/notebook/account-goals-capital-hurdles/)）。落到日常运作上，前段个股研究与后段组合管理承担着不同职责：

<span data-text-versions id="nb-m03-text-boundary">前段基本面与产业链研究只回答客观的条件问题——业务当下处在什么周期位置、未来一至三年几条演化路径各自对应什么价值区间、与无风险国库券相比留出了多少条件回报，以及看到什么经营信号说明原先判断错了；至于单类主题最多配几成仓位、账户留多少生息短债做储备、什么时候动用期权或期货锁下行，则由账户自身的资金期限、回撤承受力与组合防线规则拍板<span data-text-detail>（把“这只股票值多少钱”与“我的账户该买多少、需不需要对冲”拆成前后两道工序，能够防止研究者因为手头仓位过重而美化基本面假设，也能避免仅仅因为某只股票存在温和低估就把整个账户暴露在单一产业周期之下）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-m03-fig-architecture">
<div class="ff-head"><p class="ff-title">两层组合防线：从基本面与跨表信号到账户风控执行</p><span class="ff-sub">前段研究提供价值区间与上下游账目状态，组合层在日常零保费与非常态合约对冲间切换</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 210" role="img" aria-label="两层防线分工图：左侧前段基本面与跨表研究提供共享产业情景权重、个股路径价值分位（p10/p50/p90）与证伪观察指标、DTB3 至 DBAA 基准利率标尺，以及上下游三表对账信号。右侧组合风控层分为第一层日常零权利金防线（共同暴露仓位上限、生息短债储备、资产负债表偿债缓冲）与第二层非常态阶段性对冲（由跨表裂痕与隐含波动率 IV 水位联动选择 Put Spread、Collar、Seagull 或期货空头，且潜在赔付需覆盖保护成本与摩擦）。" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="m03-f1-s" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker>
    <marker id="m03-f1-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#a8743f"/></marker>
  </defs>
  <rect x="14" y="22" width="212" height="166" rx="10" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.4"/>
  <text x="120" y="48" text-anchor="middle" font-size="13.5" font-weight="700" fill="#22392f">前段基本面与跨表研究</text>
  <text x="120" y="70" text-anchor="middle" font-size="11.5" fill="#5e6d65">客观测量价值区间与账目状态</text>
  <line x1="28" y1="82" x2="212" y2="82" stroke="#dfe5dc" stroke-width="1"/>
  <text x="30" y="103" font-size="12" fill="#3c4c44">• 同一产业周期的共享情景</text>
  <text x="30" y="125" font-size="12" fill="#3c4c44">• p10 / p50 / p90 与证伪指标</text>
  <text x="30" y="147" font-size="12" fill="#3c4c44">• DTB3–DBAA 机会成本标尺</text>
  <text x="30" y="169" font-size="12" fill="#3c4c44">• 上下游三表对账与信用信号</text>
  <line x1="226" y1="66" x2="264" y2="66" stroke="#23695a" stroke-width="2" marker-end="url(#m03-f1-s)"/>
  <line x1="226" y1="150" x2="264" y2="150" stroke="#a8743f" stroke-width="2" marker-end="url(#m03-f1-a)"/>
  <rect x="270" y="18" width="436" height="86" rx="10" fill="#f3f8f4" stroke="#23695a" stroke-width="1.5"/>
  <text x="288" y="42" font-size="13.5" font-weight="700" fill="#23695a">第一层 · 日常零权利金防线（常态常驻）</text>
  <text x="288" y="64" font-size="11.5" fill="#3c4c44">① 共同暴露上限（防同因超配） · ② 生息短债储备（留足逆势加仓现金）</text>
  <text x="288" y="85" font-size="12" fill="#3c4c44">③ 资产负债表缓冲（借 Minsky 融资姿态筛除脆弱高杠杆标的）</text>
  <rect x="270" y="116" width="436" height="78" rx="10" fill="#fcf8f3" stroke="#a8743f" stroke-width="1.5"/>
  <text x="288" y="140" font-size="13.5" font-weight="700" fill="#8f6033">第二层 · 阶段性合约对冲（跨表裂痕亮灯时按门槛启用）</text>
  <text x="288" y="162" font-size="12" fill="#3c4c44">账目裂痕 × IV 水位定工具：Put Spread / Collar / Seagull / 期货空头</text>
  <text x="288" y="181" font-size="11.5" fill="#5e6d65">准则：预期赔付补偿 ＞ 保护成本 ＋ 交易税费；警报解除或跌回安全锚点即撤</text>
</svg>
</div>
<figcaption>日常靠仓位结构与生息短债零损耗运行；当产业链账目与市场拥挤度同时拉响警报时，再启用带明确退出线的衍生品对冲。</figcaption>
</figure>

两层拆开以后，账户在绝大多数平静月份无需白交期权时间价值，闲置资金在正利率环境里还能拿到短债票息、保留逆势补仓弹药（低或负实际利率体制下则须搭配核心宽基底仓防购买力缩水）；等到系统性逆风真正积聚时，手头既有清晰的价值锚点来挑选行权价，也不会因恐慌而在波动率最高点盲目追买昂贵保险。

## 日常防线一：共同暴露上限与一致产业情景 {#nb-m03-niche-caps}

分别评估 TSMC（TSM）、ASML Holding（ASML）与 Intel（INTC）时，很容易落入隐蔽误区：给 TSM 估值时重仓押注先进制程长期紧缺，转头给 ASML 或 INTC 建模又套用另一套扩产与份额替代假设。跨公司前提打架，常令账户不知不觉对同一轮半导体资本开支周期叠加上倍数的隐性敞口。

<span data-text-versions id="nb-m03-text-niche">消除这种矛盾的办法，是先把同处一条核心赛道的企业放进统一的**产业共同情景**里：先根据晶圆长协、设备交期、下游算力预算与出口管制等非价格事实，定出行业层面的几条共享情景权重与未覆盖余量，再在每条行业情景下分别推算各家公司内部的条件权重，使单家公司的路径权重严格等于“行业情景权重 × 公司条件权重”（且同一行业情景下公司条件权重之和为 1）<span data-text-detail>（统一产业底座还包括使用同一条无风险利率曲线与股票市场隐含风险溢价 ERP 作折现基准，避免因建模日期或折现率口径不一制造虚假的相对便宜假象；同时各家公司的具体利润率与估值仍按各自财报独立测算）</span>。[^tsm-q3]<sup>，</sup>[^asml-q3]<sup>，</sup>[^intc-q3]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-m03-fig-niche" data-ff-views>
<div class="ff-head"><p class="ff-title">先进制程共同驱动：常态 vs. 地缘冲突权重哑铃图与公司分化</p><div class="ff-switch" role="group" aria-label="切换视角" hidden><button type="button" data-ff-view-choice="weights" aria-pressed="true">共享情景权重位移（哑铃图）</button><button type="button" data-ff-view-choice="divergence" aria-pressed="false">极端情景下的三公司反向分化</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="weights">
<svg viewBox="0 0 720 198" role="img" aria-label="先进制程共享情景权重哑铃位移图（横轴 0% 至 50%）：在基准常态下 N1 紧缺延续 42%、N2 产能消化 33%、N3 出口管制 15%、N4 超级周期 5%、地缘冲突余量 5%；当台海与供应链地缘预警触发时，N1 与 N2 权重收缩，出口管制与地缘冲突余量明显右移，全组合须同步重算共同暴露而非各算各的。" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="m03-db-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5 L8.5 5 L0 8.5 z" fill="#b5483a"/></marker></defs>
  <line x1="190" y1="30" x2="650" y2="30" stroke="#dfe5dc"/>
  <text x="190" y="22" text-anchor="middle" font-size="11" fill="#5e6d65">0%</text>
  <text x="374" y="22" text-anchor="middle" font-size="11" fill="#5e6d65">20%</text>
  <text x="558" y="22" text-anchor="middle" font-size="11" fill="#5e6d65">40%</text>
  <text x="650" y="22" text-anchor="middle" font-size="11" fill="#5e6d65">50%</text>
  <circle cx="430" cy="184" r="5" fill="#145343"/><text x="440" y="188" font-size="11" fill="#22392f">常态基准权重</text>
  <circle cx="545" cy="184" r="5" fill="#b5483a"/><text x="555" y="188" font-size="11" fill="#b5483a">地缘预警重估</text>

  <text x="18" y="57" font-size="12" fill="#3c4c44">N1 · 先进制程紧缺</text>
  <line x1="576" y1="53" x2="456" y2="53" stroke="#b5483a" stroke-width="2" marker-end="url(#m03-db-a)"/>
  <circle cx="576" cy="53" r="6" fill="#145343"/><circle cx="448" cy="53" r="6" fill="#b5483a"/>
  <text x="588" y="57" font-size="11" font-weight="700" fill="#145343">42% → 28%</text>

  <text x="18" y="87" font-size="12" fill="#3c4c44">N2 · 产能温和消化</text>
  <line x1="494" y1="83" x2="446" y2="83" stroke="#b5483a" stroke-width="2" marker-end="url(#m03-db-a)"/>
  <circle cx="494" cy="83" r="6" fill="#145343"/><circle cx="438" cy="83" r="6" fill="#b5483a"/>
  <text x="506" y="87" font-size="11" fill="#3c4c44">33% → 27%</text>

  <text x="18" y="117" font-size="12" fill="#3c4c44">N3 · 出口管制加码</text>
  <line x1="328" y1="113" x2="412" y2="113" stroke="#b5483a" stroke-width="2" marker-end="url(#m03-db-a)"/>
  <circle cx="328" cy="113" r="6" fill="#145343"/><circle cx="420" cy="113" r="6" fill="#b5483a"/>
  <text x="432" y="117" font-size="11" font-weight="700" fill="#b5483a">15% → 25%</text>

  <text x="18" y="147" font-size="12" fill="#3c4c44">N4 · 超级周期爆发</text>
  <circle cx="236" cy="143" r="6" fill="#145343"/>
  <text x="248" y="147" font-size="11" fill="#5e6d65">5%（保持）</text>

  <text x="18" y="177" font-size="12" font-weight="700" fill="#b5483a">r · 地缘冲突显式余量</text>
  <line x1="236" y1="173" x2="320" y2="173" stroke="#b5483a" stroke-width="2" marker-end="url(#m03-db-a)"/>
  <circle cx="236" cy="173" r="6" fill="#145343"/><circle cx="328" cy="173" r="6" fill="#b5483a"/>
  <text x="340" y="177" font-size="11" font-weight="700" fill="#b5483a">5% → 15%</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="divergence" hidden>
<svg viewBox="0 0 720 180" role="img" aria-label="极端地缘冲突情景下三家半导体公司反向分化图：TSM 在台岛产能集中敞口面临剧烈重估下跌，ASML 因先进光刻需求暂缓与交付递延同步承压，而本土晶圆替代属性令 INTC 在极端供应中断分支下呈现一定反向对冲缓冲，但仍须受限于组合整体共同暴露上限。" xmlns="http://www.w3.org/2000/svg">
  <line x1="360" y1="26" x2="360" y2="162" stroke="#5e6d65" stroke-width="1.4"/>
  <text x="360" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#5e6d65">冲突冲击方向（0 基线）</text>
  <text x="18" y="60" font-size="12" font-weight="700" fill="#b5483a">TSM（高集中产能）</text>
  <rect x="170" y="46" width="190" height="20" rx="4" fill="#b5483a"/>
  <text x="162" y="60" text-anchor="end" font-size="11.5" font-weight="700" fill="#b5483a">重度下行</text>
  <text x="18" y="102" font-size="12" font-weight="700" fill="#8f6033">ASML（设备交期递延）</text>
  <rect x="240" y="88" width="120" height="20" rx="4" fill="#a8743f"/>
  <text x="232" y="102" text-anchor="end" font-size="11.5" font-weight="700" fill="#8f6033">中度承压</text>
  <text x="18" y="144" font-size="12" font-weight="700" fill="#145343">INTC（本土替代溢价）</text>
  <rect x="360" y="130" width="110" height="20" rx="4" fill="#145343"/>
  <text x="478" y="144" font-size="11.5" font-weight="700" fill="#145343">部分反向缓冲（非完全免疫）</text>
</svg>
</div>
<figcaption>直接调用卷五建立的先进制程共享情景（具体推导见《业务路径、关键驱动与余量》）：组合层重在监控情景整体偏移时的跨标的同向暴露上限。</figcaption>
</figure>

把三家公司放在同一组行业权重下对照，组合风控立刻有了抓手：TSM 与 ASML 虽然一处晶圆代工、一处光刻设备，但在常规景气周期（N1–N4）里高度同向起伏，建仓时应当合并计入**同一个共同暴露上限**，不能当成两笔互不相关的分散持仓；反观 INTC，在常规情景下估值远低于现价，唯有在 5% 地缘供应链中断余量里呈现本土替代产能价值，这说明它在组合里至多承担特定极端情景的偏斜对冲角色，不宜当作常规基本面主仓。

## 日常防线二：生息短债储备与资产负债表缓冲 {#nb-m03-dry-powder}

共同暴露上限管住了“同向买太多”，而当多数标的赔率偏薄时，账户留出的等待资金也需妥善停放：存活期会被通胀侵蚀，买长久期国债又可能在急剧加息周期里先亏本金——2023 年 3 月 **Silicon Valley Bank**（SIVB）的倒闭就是最鲜活的已闭环教训：该行把短期可随时撤离的高集中度存款投入 **913 亿美元**长久期持有至到期（HTM）债券，利率飙升后产生逾 **150 亿美元**未实现亏损，3 月 9 日遭遇单日 **420 亿美元**挤兑后次日即告关闭。[^svb-fed] 日常防线因此把待命储备锁在 1–3 个月短期国库券（如直接持有 T-Bills 或 SPDR Bloomberg 1–3 Month T-Bill ETF（BIL）[^bil]），优先换取近零久期波动与即时流动性。不过短债票息随货币周期摆动：2026 年 10 月末约 4.1% 属于正实际利率窗口；回到 2010–2021 年名义利率接近 0% 的低实际利率体制时，全仓久留短债会承受购买力磨损与踏空代价，须配合[《从账户目标与研究到资本取舍》](/zh/notebook/account-goals-capital-hurdles/#nb-m02-dry-powder-default)提到的核心宽基复利底仓平衡。

<span data-text-versions id="nb-m03-text-yield">判断一笔股票赔率是否值得动用储备时，可对照美联储 FRED 的国债与企业债收益率标尺。需先对齐报价惯例：3 个月国库券（`DTB3`）按 360 天银行贴现率报价，同 365 天计息债券比较前，应按 \(\text{票息等价收益率} = \frac{365 \cdot dr}{360 - 91 \cdot dr} \times 100\%\)（\(dr = \text{DTB3}/100\)）还原同口径年化收益<span data-text-detail>（以 2026 年 10 月末读数为例，`DTB3` 贴现率 4.00% 折合票息等价收益率 4.097%，同期 `DGS2` 4.61%、`DGS10` 4.98%、Moody's Aaa 企业债 `DAAA` 5.98%、Baa 企业债 `DBAA` 6.47%；权益预期回报须明确跨过这组机会成本）</span>。[^fred-dtb3]<sup>，</sup>[^fred-dgs10]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-m03-fig-yields">
<div class="ff-head"><p class="ff-title">生息短债储备与五档机会成本标尺（2026-11 研究截面）</p><span class="ff-sub">2026-10 截面 3 个月短债票息约 4.1%（利率体制切换时标尺同步平移），权益出手须跨过当期债市替代基准</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 185" role="img" aria-label="五档收益率机会成本基准（截至 2026 年 10 月末公开观测）：DTB3 3 个月国库券票息等价 4.097%（由银行贴现率 4.00% 折算）；DGS2 2 年期美债 4.61%；DGS10 10 年期美债 4.98%；DAAA 级企业债 5.98%；DBAA 级企业债 6.47%。配合持仓公司自身的资产负债表偿债缓冲，构成日常零保费防线。" xmlns="http://www.w3.org/2000/svg">
  <text x="24" y="32" font-size="12.5" font-weight="700" fill="#22392f">债券与现金替代标尺</text>
  <text x="24" y="64" font-size="12" fill="#3c4c44">DTB3（3M 短债）</text>
  <rect x="164" y="50" width="190" height="18" rx="4" fill="#23695a"/>
  <text x="362" y="64" font-size="12" font-weight="700" fill="#23695a">4.097%（短债储备底座）</text>
  <text x="24" y="92" font-size="12" fill="#3c4c44">DGS2（2Y 国债）</text>
  <rect x="164" y="78" width="214" height="18" rx="4" fill="#518778"/>
  <text x="386" y="92" font-size="12" font-weight="700" fill="#3c4c44">4.61%</text>
  <text x="24" y="120" font-size="12" fill="#3c4c44">DGS10（10Y 国债）</text>
  <rect x="164" y="106" width="232" height="18" rx="4" fill="#7ba895"/>
  <text x="404" y="120" font-size="12" font-weight="700" fill="#3c4c44">4.98%</text>
  <text x="24" y="148" font-size="12" fill="#3c4c44">DAAA（Aaa 企业债）</text>
  <rect x="164" y="134" width="278" height="18" rx="4" fill="#c2925e"/>
  <text x="450" y="148" font-size="12" font-weight="700" fill="#8f6033">5.98%</text>
  <text x="24" y="176" font-size="12" fill="#3c4c44">DBAA（Baa 企业债）</text>
  <rect x="164" y="162" width="302" height="18" rx="4" fill="#a8743f"/>
  <text x="474" y="176" font-size="12" font-weight="700" fill="#8f6033">6.47%</text>
  <rect x="576" y="22" width="130" height="82" rx="8" fill="#f3f8f4" stroke="#b9d0c2" stroke-width="1.2"/>
  <text x="641" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="#23695a">标尺用途</text>
  <text x="641" y="64" text-anchor="middle" font-size="11" fill="#3c4c44">衡量真实机会成本</text>
  <text x="641" y="82" text-anchor="middle" font-size="11" fill="#3c4c44">赔率不足时宁留短债</text>
  <text x="641" y="97" text-anchor="middle" font-size="10.5" fill="#5e6d65">零久期损耗等买点</text>
</svg>
</div>
<figcaption>账户层留足生息短债，持仓企业层筛掉短债滚续脆弱标的，双管齐下才能在信用紧缩来临时从容逆向加仓。</figcaption>
</figure>

账户手握短债储备解决了“下跌时有没有钱补仓”，被投企业自身的资产负债表则决定了“下跌时底牌会不会永久毁损”。接回[《索取权桥接、Minsky 融资姿态与普通股所得》](/zh/notebook/claims-bridge-minsky-posture/)的偿债测试：若一家企业扣除刚性资本开支后连一年内到期本息都无法覆盖、全靠高收益债或高位增发续命，一旦外部信用窗口收紧，股价大跌会直接演变为低价稀释与本金永久折损。把这类脆弱标的排除在核心重仓之外，日常零保费防线才真正闭环。

## 阶段性战术对冲：跨表裂痕、波动率水位与价值锚点 {#nb-m03-tactical-hedge}

<span data-text-versions id="nb-m03-text-hurdle">日常防线之上，只有当**跨公司三表账目浮现裂痕且市场预期拥挤**时（如下游资本开支远超经营现金流、上游表外担保急剧膨胀而估值仍处高位，详见[《跨公司三表印证与产业链对账》](/zh/notebook/cross-company-three-statements/)），才进入第二层阶段性对冲窗口。工具选择取决于当时的期权隐含波动率（IV）水位与成本赔率约束 \(\mathbb{E}[\text{对冲赔付}] > \text{权利金或基差成本} + \text{交易与税费摩擦}\)<span data-text-detail>（期权行权价可直接锚定个股多路径价值分位：以 Amazon（AMZN）2026 Q3 后的参数抽样分布为例，第 10、50、90 百分位价值分别约为 154.40 美元、293.30 美元与 419.97 美元，现价 250.69 美元位于第 35.8 百分位；看跌价差下沿与远端卖出认购行权价即可参照 p10 与 p90 设定，待账目裂痕收敛或跌回深度安全区即平仓撤防）</span>。[^amzn-q3]<sup>，</sup>[^oic-strat]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

没系统读过按需专题期权篇的读者，只需先记住**期权的保险直觉**和一张 **100 美元股票的三档保险对照表**，就能看懂下图的全部合约结构：买一张**看跌期权（Put）**等于给持仓买一份有到期日的“跌价保险”，事先交一笔保费（权利金），到期股价跌破约定行权价时由卖方赔付差额；卖一张高行权价的**看涨期权（Call）**等于把未来超过某价位的上涨收益让渡出去，换回一笔保费补贴成本；而**隐含波动率（IV）**就是保险市场此刻的保费贵贱标尺——风平浪静时保费便宜（低 IV），人人恐慌时保费暴涨（高 IV）。

假设你持有 1 股现价 **100 美元**的股票，想给未来 3 个月加一道跌价防线，四种常见做法在到期不同股价下的净价值如下（示意报价）：

| 保护结构（期初股票 100 美元） | 期初净保费 | 到期涨至 120 美元 | 到期平盘 100 美元 | 到期跌至 85 美元 | 到期腰斩至 60 美元 |
| :--- | :---: | :---: | :---: | :---: | :---: |
| 不买保险（裸持正股） | 0 美元 | 120 美元 | 100 美元 | 85 美元 | 60 美元 |
| 单腿买 90 Put（全额保底） | 付 3 美元 | 117 美元 | 97 美元 | 87 美元 | **87 美元（保住极端左尾）** |
| 90–75 Put Spread（买 90 Put ＋ 卖 75 Put） | 付 1.5 美元 | 118.5 美元 | 98.5 美元 | 88.5 美元 | **73.5 美元（低于 75 后恢复敞口）** |
| 90–108 Collar 领口（买 90 Put ＋ 卖 108 Call） | 约 0 美元 | **108 美元（因 Put Skew 更早封顶）** | 100 美元 | 90 美元 | **90 美元（保底且近零净保费）** |

<figure class="flow-figure" id="nb-m03-fig-hedge">
<div class="ff-head"><p class="ff-title">四种阶段性对冲的到期净值折线对照（以 100 美元正股为基准）</p><span class="ff-sub">虚线为裸持正股，实线为组合到期净价值；一眼看清保底、封顶与左尾截断边界</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 242" role="img" aria-label="四种阶段性保护到期盈亏折线图（横轴到期股价 60 至 120 美元，虚线为裸持正股）：一、单腿 90 Put（低 IV 极端防线）在 90 以下完全锁死 87 美元保底；二、90 至 75 Put Spread 在 90 到 75 间保底 88.5，跌破 75 后折线重新下行暴露极端左尾；三、90 至 108 Collar 领口受股票看跌偏度影响需更贴近现价卖出 Call 方可接近零净保费，90 以下保底且 108 以上收益封顶；四、高 IV 股指期货空头呈水平对冲线，无波动率溢价但需留足盯市现金。" xmlns="http://www.w3.org/2000/svg">
  <rect x="18" y="14" width="336" height="106" rx="8" fill="#fbfcf9" stroke="#d8e3da"/>
  <text x="30" y="32" font-size="12" font-weight="700" fill="#145343">① 单腿买 90 Put（付保费 $3 · 保住极端左尾）</text>
  <line x1="42" y1="102" x2="334" y2="102" stroke="#cfd8d2"/>
  <line x1="42" y1="42" x2="42" y2="102" stroke="#cfd8d2"/>
  <polyline points="56,98 188,72 320,46" fill="none" stroke="#9aa89f" stroke-width="1.5" stroke-dasharray="4 3"/>
  <polyline points="56,75 188,75 320,49" fill="none" stroke="#145343" stroke-width="2.6"/>
  <circle cx="188" cy="75" r="3.5" fill="#145343"/>
  <text x="60" y="68" font-size="10.5" font-weight="700" fill="#145343">跌穿 90 全额保底 $87</text>
  <text x="56" y="114" font-size="10" fill="#5e6d65">$60</text><text x="188" y="114" text-anchor="middle" font-size="10" fill="#5e6d65">$90</text><text x="320" y="114" text-anchor="end" font-size="10" fill="#5e6d65">$120</text>

  <rect x="366" y="14" width="336" height="106" rx="8" fill="#fdfaf6" stroke="#ead9c4"/>
  <text x="378" y="32" font-size="12" font-weight="700" fill="#8f6033">② 90–75 Put Spread（省保费 · 注意左尾截断）</text>
  <rect x="402" y="42" width="66" height="60" fill="#faeae7" opacity="0.7"/>
  <line x1="390" y1="102" x2="682" y2="102" stroke="#cfd8d2"/>
  <line x1="390" y1="42" x2="390" y2="102" stroke="#cfd8d2"/>
  <polyline points="404,98 536,72 668,46" fill="none" stroke="#9aa89f" stroke-width="1.5" stroke-dasharray="4 3"/>
  <polyline points="404,86 470,73 536,73 668,47" fill="none" stroke="#a8743f" stroke-width="2.6"/>
  <circle cx="470" cy="73" r="3.5" fill="#b5483a"/>
  <text x="406" y="56" font-size="10.5" font-weight="700" fill="#b5483a">低于 $75 恢复裸敞口</text>
  <text x="404" y="114" font-size="10" fill="#5e6d65">$60</text><text x="470" y="114" text-anchor="middle" font-size="10" fill="#b5483a">$75</text><text x="536" y="114" text-anchor="middle" font-size="10" fill="#5e6d65">$90</text><text x="668" y="114" text-anchor="end" font-size="10" fill="#5e6d65">$120</text>

  <rect x="18" y="128" width="336" height="106" rx="8" fill="#fbfcf9" stroke="#d8e3da"/>
  <text x="30" y="146" font-size="12" font-weight="700" fill="#23695a">③ 90–108 领口 Collar（近零保费 · Put Skew）</text>
  <line x1="42" y1="216" x2="334" y2="216" stroke="#cfd8d2"/>
  <line x1="42" y1="156" x2="42" y2="216" stroke="#cfd8d2"/>
  <polyline points="56,212 188,186 320,160" fill="none" stroke="#9aa89f" stroke-width="1.5" stroke-dasharray="4 3"/>
  <polyline points="56,186 188,186 267,170 320,170" fill="none" stroke="#23695a" stroke-width="2.6"/>
  <circle cx="188" cy="186" r="3.5" fill="#23695a"/>
  <circle cx="267" cy="170" r="3.5" fill="#8f6033"/>
  <text x="62" y="179" font-size="10.5" font-weight="700" fill="#23695a">$90 保底</text>
  <text x="236" y="163" font-size="10.5" font-weight="700" fill="#8f6033">$108 封顶</text>
  <text x="56" y="228" font-size="10" fill="#5e6d65">$60</text><text x="188" y="228" text-anchor="middle" font-size="10" fill="#5e6d65">$90</text><text x="267" y="228" text-anchor="middle" font-size="10" fill="#5e6d65">$108</text>

  <rect x="366" y="128" width="336" height="106" rx="8" fill="#f7f9f8" stroke="#d8e3da"/>
  <text x="378" y="146" font-size="12" font-weight="700" fill="#3c4c44">④ 股指期货空头对冲（极高 IV · 对称锁 Beta）</text>
  <line x1="390" y1="216" x2="682" y2="216" stroke="#cfd8d2"/>
  <line x1="390" y1="156" x2="390" y2="216" stroke="#cfd8d2"/>
  <polyline points="404,212 536,186 668,160" fill="none" stroke="#9aa89f" stroke-width="1.5" stroke-dasharray="4 3"/>
  <polyline points="404,178 668,178" fill="none" stroke="#3c4c44" stroke-width="2.6"/>
  <text x="536" y="171" text-anchor="middle" font-size="10.5" font-weight="700" fill="#3c4c44">无波动率溢价 · 需留足逐日盯市现金</text>
  <text x="404" y="228" font-size="10" fill="#5e6d65">$60</text><text x="536" y="228" text-anchor="middle" font-size="10" fill="#5e6d65">$90</text><text x="668" y="228" text-anchor="end" font-size="10" fill="#5e6d65">$120</text>
</svg>
</div>
<figcaption>四组迷你折线直接映射上文 100 美元股票保险表：低 IV 选单腿或宽价差，高 IV 借卖 Call 降保费（领口／海鸥），极高 IV 避开昂贵期权改用期货空头；切忌把截断左尾的窄价差错当生存底线。</figcaption>
</figure>

实操阶段性期权对冲时，还有四条买方交易台须写进风控单的**微结构、时滞与税务红线**：

1. **高偏度（Put Skew）下的左尾截断与领口让利**：股票期权普遍存在陡峭的看跌偏度（虚值 Put 隐含波动率高于等距 Call，恐慌高 IV 期尤甚），因此 10% 虚值 `90 Put` 通常要卖出更贴近现价的 `106–108 Call` 才能接近零净保费，无法对称让渡上行；若为省保费再卖出更深虚值 `75 Put` 组成看跌价差或海鸥结构，一旦股灾跌穿下沿行权价，保护赔付立刻封顶，账户重新暴露在极端左尾中，只适合防守温和回撤。
2. **预警时滞与高 IV 滞后入场**：跨公司财报裂痕常常早于股价拐点 4–8 个季度显现，过早买 Put 或卖 Call 会在持续冲顶行情里反复损耗展期保费甚至打穿卖出 Call；反过来等到财报彻底坐实再入场，IV 又常已拉高，因此阶段性对冲须分批择机，而非指望精准卡点。
3. **个股期权流动性滑点与展期风险**：中小盘或远月个股期权买卖价差极大，多腿结构往返滑点可能吞掉大半保护收益，流动性不足时宁可缩减正股仓位或改用高流动性宽基指数期权／期货；使用领口（Collar）时若股价急涨打穿卖出 Call 行权价，强行平仓展期会造成现金亏损或被迫交出股票。
4. **应税账户的持股期重置与推定出售税雷**：对美国应税证券账户而言，在持有未满一年的浮盈股票上叠加深度保护性 Put 或窄幅领口，可能触发联邦税法 **IRC Section 1092（Straddle 跨式规则）**导致长期资本利得持股期暂停或重置、损失被递延，极端窄领口更可能触及 **IRC Section 1259（Constructive Sale 推定出售）**当期立刻确认应税利得；[^irs-pub550] 动用期权保护前先核对账户税务属性。

执行时还需划清**战术缓冲与逻辑证伪**的界线：一旦核心利润率或客户留存触发预先设定的证伪门槛，应直接减仓退出，不能给逻辑已坏的持仓套上 Collar 领口期权拖延认错（呼应 Stanley Druckenmiller 看错快砍的仓位纪律[^druck-wizards]<sup>，</sup>[^druck-losttree]）。阶段性对冲只用于长期逻辑完好但短期账目与拥挤度逼近临界点的过渡期；合约交收与期权定价细则见[《保证金、对冲与期间现金》](/zh/notebook/settlement-margin-cash/)与[期权策略专题](/zh/notebook/#topic-G)；至于持仓在后续涨跌中何时触发机械再平衡、何时让拐点赢家奔跑以及何时硬性退出，则由下一篇[《组合再平衡、持续跟踪与复盘》](/zh/notebook/portfolio-rebalancing-tracking-review/)承接。

[^aqr-puts]: Roni Israelov（AQR Capital Management），[Pathetic Protection: The Elusive Benefits of Protective Puts](https://www.aqr.com/Insights/Research/White-Papers/Pathetic-Protection-The-Elusive-Benefits-of-Protective-Puts)，2018，实证机械滚动买入保护性看跌期权的波动率风险溢价损耗。
[^aqr-fastslow]: AQR Capital Management，[Tail Risk Hedging: Contrasting Put and Trend Strategies](https://www.aqr.com/Insights/Research/White-Papers/Tail-Risk-Hedging-Contrasting-Put-and-Trend-Strategies)，2020/2022，快跌闪崩与持续慢跌行情下保护性期权的表现边界。
[^tsm-q3]: Taiwan Semiconductor Manufacturing Company，[Q3 2026 Form 6-K 业绩简报](https://www.sec.gov/Archives/edgar/data/1046179/000104617926000726/a3q26presentatione.htm)，2026-10-15 提交；风险溢价基准参考 Aswath Damodaran 公开 S&P 500 隐含股权风险溢价（ERP 3.92%，2026 年 11 月初口径）。
[^asml-q3]: ASML Holding N.V.，[Q3 2026 Form 6-K US GAAP 财务报表](https://www.sec.gov/Archives/edgar/data/937966/000162828026065813/financial_statementsxusx.htm)，2026-10-14 提交。
[^intc-q3]: Intel Corporation，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/50863/000005086326000191/intc-20260926.htm)，2026-10-30 提交。
[^bil]: State Street Global Advisors，[SPDR Bloomberg 1–3 Month T-Bill ETF（BIL）摘要招募说明书](https://www.sec.gov/Archives/edgar/data/1064642/000119312525256752/d50862d497k.htm)，2025-10-31。
[^fred-dtb3]: Federal Reserve Bank of St. Louis FRED，[3-Month Treasury Bill Secondary Market Rate（DTB3）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DTB3&cosd=2007-01-01&coed=2026-10-31)，2026-10-29 观测值 4.00%（票息等价折算 4.097%），及同期 2 年期国债收益率 DGS2（4.61%）。
[^fred-dgs10]: Federal Reserve Bank of St. Louis FRED，[10-Year Treasury Yield（DGS10）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS10&cosd=2007-01-01&coed=2026-10-31)，2026-10-29 观测值 4.98%，及同期 Moody's Aaa（5.98%）与 Baa（6.47%）企业债收益率。
[^amzn-q3]: Amazon.com, Inc.，[Q3 2026 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm)，2026-10-30 提交，AWS 分部利润率与表外承诺披露；文内多路径价值分位（p10 / p50 / p90）为基于该期披露构建的教学演算示例。
[^oic-strat]: Options Industry Council（OIC），[All Strategies](https://prd-web.optionseducation.org/strategies/all-strategies-en)，Put Spread、Collar 与保护性期权行权及盈亏结构；期货与保证金规则另见 OCC 与 CME 公开说明书。
[^druck-wizards]: Jack D. Schwager，[《The New Market Wizards》— Stanley Druckenmiller 访谈（1992）](https://chian.io/projects/stanley-druckenmiller/sources/new-market-wizards-1992)，关于非对称赔率与逻辑证伪时果断止损退出的讨论。
[^druck-losttree]: Stanley Druckenmiller，[Lost Tree Club 演讲与问答（2015 年 1 月）](https://www.danielscrivner.com/stanley-druckenmiller-rare-lost-tree-club-lecture/)，关于集中仓位、流动性敏感度与错误控制的公开记录。

[^svb-fed]: Board of Governors of the Federal Reserve System，[Review of the Federal Reserve's Supervision and Regulation of Silicon Valley Bank](https://www.federalreserve.gov/publications/files/svb-review-20230428.pdf)，2023-04-28，关于 913 亿美元长久期 HTM 债券、逾 150 亿美元未实现亏损与单日 420 亿美元挤兑的官方复盘。
[^irs-pub550]: Internal Revenue Service，[Publication 550: Investment Income and Expenses](https://www.irs.gov/publications/p550)，关于跨式对冲（IRC Section 1092 Straddles）持股期重置及推定出售（IRC Section 1259 Constructive Sales）的联邦税务规则。
