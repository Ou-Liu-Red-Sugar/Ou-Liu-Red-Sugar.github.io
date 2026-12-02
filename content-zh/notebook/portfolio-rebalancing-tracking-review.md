{
  "title": "组合再平衡、持续跟踪与复盘",
  "description": "在真实持仓波动中划清机械再平衡、让拐点赢家奔跑（Let Winner Run）与硬性退出三条边界：区分纯价格漂移、非价格基本面路径升级与逻辑证伪，按低摩擦税费顺序执行再平衡，并以事前调仓日志分离决策过程质量与短期市场噪音。",
  "layout": "entry",
  "notebookid": "zh-portfolio-rebalancing-tracking-review",
  "math": true,
  "body_format": "markdown",
  "translationKey": "zh-portfolio-rebalancing-tracking-review"
}

<link rel="stylesheet" href="/notebook/flow-figures.css?v=20261127d">
<script src="/notebook/flow-figures.js?v=20261012-6" defer></script>

建好组合只是起点。真正拉开长期复利差距的时刻，往往出现在某只重仓股半年翻倍、仓位冲破上限，或者连续两季财报不及预期、浮亏逼近三成之后。民间投资里流传最广的两句口诀——“涨了一倍先卖一半落袋为安”与“跌了 20% 越跌越买摊低成本”——恰好把三种性质完全不同的经济变化混为一谈。

承接[《对手盘分析、四分法拆解与前向更新》](/zh/notebook/counterparty-analysis-firewall/)的双向观察路标与上一篇[《组合共同暴露、共因上限与两层防线》](/zh/notebook/portfolio-two-layer-protection/)的仓位上限规则，本篇为卷六收官：先拆清调仓三叉决策树，再划定**机械再平衡**、**让拐点赢家奔跑**与**硬性退出**的明确边界，并建立把过程质量同短期噪音拆开的长期复盘闭环。

## 价格漂移、路径升级与证伪：三叉决策树 {#nb-m05-three-way-fork}

股价本身只是一面不断晃动的报价牌，单凭“涨了 60%”或“跌了 25%”根本无法决定该加仓还是减仓。每当单票或同周期赛道权重偏离预设边界，或者财报季触发剧烈重估时，首要动作是回到冻结后的非价格事实与事前写死的双向观察指标，把眼前的变化分进三条互不混淆的岔路：

<figure class="flow-figure" id="nb-m05-fork-fig">
<div class="ff-head"><p class="ff-title">持仓变动三叉决策树：先查非价格事实，再定调仓动作</p><span class="ff-sub">同样是权重超限或剧烈波动，纯价格漂移、基本面升级与逻辑证伪对应截然不同的处理</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 218" role="img" aria-label="持仓变动三叉决策树：左侧起点为持仓权重超偏离阈值或股价大幅重估，先核查最新非价格经营事实与事前双向证伪指标。上方分支一为纯价格漂移（路径与共同暴露上限未变、仅股价波动拉高占比或压薄赔率），进入低摩擦机械再平衡；中间分支二为基本面路径升级（新订单、预收或盈利事实实质抬升价值中枢且现价仍留厚实净补偿、未破生存红线），执行让拐点赢家奔跑并同步上移估值锚与警示期保护线；下方分支三为逻辑证伪（触碰事前经营证伪线或融资姿态失血滑向断裂），果断减仓或清仓，拒绝回本锚定。" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="m05-fk-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker>
    <marker id="m05-fk-a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#a8743f"/></marker>
    <marker id="m05-fk-r" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#b5483a"/></marker>
  </defs>
  <rect x="14" y="60" width="150" height="98" rx="9" fill="#fbfbf6" stroke="#23695a" stroke-width="1.5"/>
  <text x="89" y="88" text-anchor="middle" font-size="12.5" font-weight="700" fill="#22392f">权重偏离或剧烈波动</text>
  <text x="89" y="112" text-anchor="middle" font-size="11" fill="#3c4c44">先对照非价格事实</text>
  <text x="89" y="132" text-anchor="middle" font-size="11" fill="#5e6d65">与事前双向观察线</text>
  <path d="M164 86 C192 86 196 42 224 42" fill="none" stroke="#a8743f" stroke-width="2" marker-end="url(#m05-fk-a)"/>
  <line x1="164" y1="109" x2="224" y2="109" stroke="#23695a" stroke-width="2" marker-end="url(#m05-fk-g)"/>
  <path d="M164 132 C192 132 196 176 224 176" fill="none" stroke="#b5483a" stroke-width="2" marker-end="url(#m05-fk-r)"/>
  <rect x="230" y="14" width="256" height="56" rx="8" fill="#fcf8f3" stroke="#ead9c4" stroke-width="1.4"/>
  <text x="244" y="36" font-size="12" font-weight="700" fill="#8f6033">① 纯价格漂移（路径与中枢未变）</text>
  <text x="244" y="56" font-size="10.5" fill="#3c4c44">仅估值扩张推高占比，条件回报压薄</text>
  <rect x="230" y="81" width="256" height="56" rx="8" fill="#f3f8f4" stroke="#23695a" stroke-width="1.5"/>
  <text x="244" y="103" font-size="12" font-weight="700" fill="#23695a">② 基本面路径升级（中枢实质抬升）</text>
  <text x="244" y="123" font-size="10.5" fill="#3c4c44">新事实抬高估值区间，赔率仍厚且未破上限</text>
  <rect x="230" y="148" width="256" height="56" rx="8" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="244" y="170" font-size="12" font-weight="700" fill="#b5483a">③ 逻辑证伪（击穿路标或融资断裂）</text>
  <text x="244" y="190" font-size="10.5" fill="#3c4c44">利润率塌方或 Minsky 姿态失血恶化</text>
  <line x1="486" y1="42" x2="516" y2="42" stroke="#a8743f" stroke-width="2" marker-end="url(#m05-fk-a)"/>
  <line x1="486" y1="109" x2="516" y2="109" stroke="#23695a" stroke-width="2" marker-end="url(#m05-fk-g)"/>
  <line x1="486" y1="176" x2="516" y2="176" stroke="#b5483a" stroke-width="2" marker-end="url(#m05-fk-r)"/>
  <rect x="522" y="14" width="184" height="56" rx="8" fill="#fcf8f3" stroke="#a8743f" stroke-width="1.4"/>
  <text x="614" y="38" text-anchor="middle" font-size="12" font-weight="700" fill="#8f6033">机械再平衡</text>
  <text x="614" y="56" text-anchor="middle" font-size="10.5" fill="#5e6d65">优先现金流冲淡／控税减回上限</text>
  <rect x="522" y="81" width="184" height="56" rx="8" fill="#23695a"/>
  <text x="614" y="105" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">让拐点赢家奔跑</text>
  <text x="614" y="123" text-anchor="middle" font-size="10.5" fill="#d7e8df">上移估值锚 · 必要时配阶段保护</text>
  <rect x="522" y="148" width="184" height="56" rx="8" fill="#b5483a"/>
  <text x="614" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">硬性减仓或清仓</text>
  <text x="614" y="190" text-anchor="middle" font-size="10.5" fill="#fce8e5">斩断回本锚定 · 回收现金</text>
</svg>
</div>
<figcaption>把“涨多了”拆分成估值透支还是盈利中枢升级，把“跌多了”拆分成情绪错杀还是逻辑证伪，调仓才不会沦为条件反射。</figcaption>
</figure>

拆开这三条分支之后，很多困扰持仓者的两难就解开了：机械再平衡只管“经营没变、比例飘了”，让赢家奔跑只留给“非价格事实改写了估值天花板”，而硬性退出则兜住“原来那套商业剧本已经失效”的下行底线。

## 机械再平衡的边界与低摩擦执行次序 {#nb-m05-mechanical-rebalance}

关于再平衡最常见的误解，是以为频繁“高抛低吸”能稳赚一笔额外超额收益。Vanguard 针对多资产组合的长期实证早已给出了冷静结论：再平衡的核心职责是**把组合风险拉回预设目标，防止资产漂移让账户暗中变成高波动单边押注**，而非刻意追逐收益增强。[^vanguard-rebal]

当业务演化路径与共同暴露上限都未发生变化，仅仅因为行情起伏导致某类资产或某只个股权重越过偏离阈值（常见实操为相对目标权重偏离 ±5 个百分点，或触及单一产业链共同暴露硬红线）时，就该启动机械再平衡。[^sec-alloc] 执行顺序因账户税务形态而异：在免利得税账户、免征个人股票资本利得税的辖区（如 A 股、港股、新加坡）或卖出持平／浮亏批次时，低／零佣金时代大盘标的的执行价差极轻（约 0.05%），直接调仓阻力很小（港股／A 股另计印花税）；而在美股等应税账户面临厚重浮盈时，即期资本利得税才是大头，宜按如下三阶顺序压低税负：

<figure class="flow-figure" id="nb-m05-rebal-order-fig">
<div class="ff-head"><p class="ff-title">机械再平衡的三阶低摩擦执行梯队</p><span class="ff-sub">先用新增现金流与股息自然冲淡偏离，确需卖出时再严控税负与冲击成本</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 186" role="img" aria-label="低摩擦机械再平衡三阶梯队：第一梯队零卖出摩擦，把新增存入资金、股息分红与到期短期国债优先投入低配端，自然拉回权重比例；第二梯队零实现税调仓，优先在免税／递延退休账户或免利得税市场内卖出超配资产，低佣下纯价差摩擦极轻；第三梯队应税账户阈值卖出，配合年度或半年度检视与约 5 个百分点偏离门槛，优先挑选持有满一年适用长期税率的批次或配对已实现亏损冲抵，避免每月无阈值调仓反复缴税。" xmlns="http://www.w3.org/2000/svg">
  <defs><marker id="m05-rb-g" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 1.2 L9 5 L0 8.8 z" fill="#23695a"/></marker></defs>
  <rect x="14" y="20" width="210" height="146" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.5"/>
  <text x="119" y="46" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">第一优先：现金流冲淡</text>
  <text x="28" y="74" font-size="11" fill="#3c4c44">• 新增薪资／存入资金</text>
  <text x="28" y="96" font-size="11" fill="#3c4c44">• 持仓股息与到期短债回款</text>
  <text x="28" y="118" font-size="11" fill="#3c4c44">• 定向补入低配资产或短债</text>
  <text x="119" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#23695a">零卖出税负 · 零双边滑点</text>
  <line x1="224" y1="93" x2="250" y2="93" stroke="#23695a" stroke-width="2" marker-end="url(#m05-rb-g)"/>
  <rect x="256" y="20" width="208" height="146" rx="9" fill="#fbfbf6" stroke="#b9d0c2" stroke-width="1.4"/>
  <text x="360" y="46" text-anchor="middle" font-size="12.5" font-weight="700" fill="#22392f">第二优先：免税／无税先调</text>
  <text x="270" y="74" font-size="11" fill="#3c4c44">• 税优账户、免利得税辖区或</text>
  <text x="270" y="96" font-size="11" fill="#3c4c44">  持平／浮亏批次（零实现税）</text>
  <text x="270" y="118" font-size="11" fill="#3c4c44">• 从整体家庭资产表看权重</text>
  <text x="360" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#22392f">跨账户协同 · 延迟税单兑现</text>
  <line x1="464" y1="93" x2="490" y2="93" stroke="#23695a" stroke-width="2" marker-end="url(#m05-rb-g)"/>
  <rect x="496" y="20" width="210" height="146" rx="9" fill="#fcf8f3" stroke="#a8743f" stroke-width="1.4"/>
  <text x="601" y="46" text-anchor="middle" font-size="12.5" font-weight="700" fill="#8f6033">第三顺位：应税阈值卖出</text>
  <text x="510" y="74" font-size="11" fill="#3c4c44">• 触及 ±5% 阈值或集中红线</text>
  <text x="510" y="96" font-size="11" fill="#3c4c44">• 优先挑满一年长期税率批次</text>
  <text x="510" y="118" font-size="11" fill="#3c4c44">• 结合亏损仓冲抵应税利得</text>
  <text x="601" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#8f6033">仅当风险超界时才付税卖出</text>
</svg>
</div>
<figcaption>对美股等应税大额浮盈账户，三阶梯队能显著延迟税单兑现；在免利得税且低／零佣金的账户里，设 ±5% 偏离阈值则主要为了避免过早截断趋势、减少频繁操作失误以及控制非美市场印花税。</figcaption>
</figure>

<span data-text-versions id="nb-m05-text-freq">在检视频率上，高频无阈值调仓往往得不偿失——即便免佣金免利得税，频繁小幅逆向调仓也会过早切掉中期动量并诱发情绪化操作<span data-text-detail>（Vanguard 研究测算显示，月度、季度与年度再平衡在风险调整后表现上差异甚微，月度无阈值调仓却会制造数倍换手；在应税高浮盈账户里叠加密集税单损耗尤甚，在应税账户里，参考 IRS Topic 409 与 Publication 550，将调仓节奏锚定在半年度／年度例检或偏离超 5 个百分点触发，并优先动用持有超一年的低税率批次，能大幅减少复利漏损）</span>。[^vanguard-rebal]<sup>，</sup>[^irs-tc409]<sup>，</sup>[^irs-pub550]<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

## 让拐点赢家奔跑与硬性退出红线 {#nb-m05-let-winners-run}

机械再平衡一旦被生搬硬套到少数真正迎来商业拐点的成长龙头上，就会犯下投资者最痛惜的错误——**在企业基本面加速改善的中途，仅因股价翻倍就一刀刀把最好的筹码卖光**。反过来，若对所有大涨持仓都喊着“长期持有”，又会在周期股泡沫顶部坐完过山车。

区分“估值透支该减仓”与**“让拐点赢家奔跑（Let Winner Run）”**，只需要逐项核对三条硬判据：第一，推动上涨的究竟是倍数膨胀，还是新增订单预收、产能良率或市场份额等**非价格事实**把路径价值中枢实质抬上了新台阶；第二，用现价对照上移后的新价值区间，扣完当期 `DTB3` 短债或替代基准（2026-10 截面约 4.1%，随利率体制平移）与保护成本后，是否依然留出充足净进攻补偿；第三，该持仓加同周期关联标的仍未突破账户单路径生存红线。这里最隐蔽的陷阱是**把周期顶部的短暂盈利暴增误判成结构性拐点**：缺芯涨价、疫情需求透支或大宗商品冲顶期，当季财报同样会亮出翻倍的利润率与现金流，因此即便经营数字跳升，仍要严守单票与同周期共因仓位上限，并用上下游产能扩建与库存周期交叉校验持续性。

<figure class="flow-figure" id="nb-m05-winners-fig" data-ff-views>
<div class="ff-head"><p class="ff-title">两类大涨重仓股分化与逻辑证伪后的硬性退出纪律</p><div class="ff-switch" role="group" aria-label="切换情景" hidden><button type="button" data-ff-view-choice="run" aria-pressed="true">估值扩张 vs. 拐点赢家奔跑</button><button type="button" data-ff-view-choice="exit" aria-pressed="false">证伪红线：告别回本锚定</button></div></div>
<div class="rel-svg-wrap business-exchange" data-ff-only="run">
<svg viewBox="0 0 720 198" role="img" aria-label="两只大涨重仓股处理对照：左侧为纯估值扩张（以 CAT 在 623.94 美元对照 340.20 美元跨周期中枢为例），传统周期路径中枢未同步抬升、条件回报跌破短债基准且主题资金拥挤，应果断触发机械再平衡减仓落袋并转回短债；右侧为已闭环的历史拐点赢家实证（Meta Platforms 2022 至 2024 财年营收由 1,166 亿美元增至 1,645 亿美元、营业利润由 289 亿美元增至 694 亿美元、营业利润率由 24.8% 跃升至 42.2% 且稀释股数缩减至 25.74 亿股），现价相对新中枢仍有厚实净补偿且未破生存底线，不因涨多机械止盈，改为同步上移估值锚并在账目拥挤期配合阶段性期权保护过渡。" xmlns="http://www.w3.org/2000/svg">
  <rect x="14" y="18" width="334" height="162" rx="9" fill="#fcf8f3" stroke="#a8743f" stroke-width="1.4"/>
  <text x="181" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#8f6033">甲股：纯估值扩张（如 CAT $623.94）</text>
  <text x="30" y="72" font-size="11.5" fill="#3c4c44">• 非价格路径中枢仍锚定 ~$340，涨幅由倍数推动</text>
  <text x="30" y="96" font-size="11.5" fill="#b5483a">• 未来 2 年条件回报远低于 DTB3 4.10% 基准</text>
  <text x="30" y="120" font-size="11.5" fill="#3c4c44">• 买方对手盘拥挤于单一电力主题与无价限回购</text>
  <rect x="30" y="136" width="302" height="30" rx="6" fill="#faeae7"/>
  <text x="181" y="155" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b5483a">动作：触发再平衡减仓，收回现金转短债等待</text>
  <rect x="372" y="18" width="334" height="162" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.5"/>
  <text x="539" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">META（FY22–24）：基本面升级（拐点赢家）</text>
  <text x="388" y="72" font-size="11.5" fill="#3c4c44">• 2022–24 营收 1,166→1,645 亿 · 营业利润率 25%→42%</text>
  <text x="388" y="96" font-size="11.5" fill="#23695a">• 现价相对新中枢仍留出厚实净进攻补偿与凸性</text>
  <text x="388" y="120" font-size="11.5" fill="#3c4c44">• 单票与同周期总敞口仍严守账户单路径生存上限</text>
  <rect x="388" y="136" width="302" height="30" rx="6" fill="#23695a"/>
  <text x="539" y="155" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">动作：保留赢家 · 上移估值锚，必要时配阶段保护</text>
</svg>
</div>
<div class="rel-svg-wrap business-exchange" data-ff-only="exit" hidden>
<svg viewBox="0 0 720 198" role="img" aria-label="硬性退出纪律对照：左侧回本锚定陷阱表现为核心假设失效后仍盯住买入成本死扛，或给证伪仓位套上领口期权拖延认错，导致资金长期锁死乃至永久折损；右侧事前硬性退出纪律设定两条不可协商的红线——一、关键经营指标连续击穿事前双向证伪门槛（如云业务利润率塌方或客户留存流失），二、资产负债表无缓冲滑向庞氏融资断裂（如高收益债停发触发低价救援增发），触线即执行减仓或清仓。" xmlns="http://www.w3.org/2000/svg">
  <rect x="14" y="18" width="334" height="162" rx="9" fill="#faeae7" stroke="#e4c2bc" stroke-width="1.4"/>
  <text x="181" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#b5483a">致命误区：回本锚定与假对冲拖延</text>
  <text x="30" y="72" font-size="11.5" fill="#3c4c44">• 盯住买入成本，幻想“等涨回原价就卖”</text>
  <text x="30" y="96" font-size="11.5" fill="#3c4c44">• 把事前证伪线改成“再多看两个季度试试”</text>
  <text x="30" y="120" font-size="11.5" fill="#b5483a">• 给逻辑已坏的持仓套 Collar 掩耳盗铃</text>
  <text x="30" y="152" font-size="11" font-weight="600" fill="#5e6d65">后果：浪费机会成本并在融资恶化期承受永久减记</text>
  <rect x="372" y="18" width="334" height="162" rx="9" fill="#f3f8f4" stroke="#23695a" stroke-width="1.5"/>
  <text x="539" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#23695a">硬性退出双红线（触线即切）</text>
  <text x="388" y="72" font-size="11.5" fill="#22392f">1. 经营证伪：击穿事前双向观察指标截止线</text>
  <text x="388" y="96" font-size="11.5" fill="#5e6d65">   （如 AMZN AWS 利润率持续跌破核心门槛）</text>
  <text x="388" y="120" font-size="11.5" fill="#22392f">2. 融资断裂：扣 CapEx 无缓冲滑入庞氏窗口关闭</text>
  <text x="388" y="144" font-size="11.5" fill="#5e6d65">   （如 CRWV 面临无担保闭门与低价救援稀释）</text>
  <text x="388" y="166" font-size="11" font-weight="700" fill="#23695a">→ 呼应 Stanley Druckenmiller：逻辑证伪即刻清仓</text>
</svg>
</div>
<figcaption>点击切换两类大涨对照与硬性退出红线。让赢家奔跑的前提是基本面中枢同步抬升且未破生存边界；一旦核心路标证伪则零妥协退出。</figcaption>
</figure>

对照 Caterpillar（CAT）与先进制程等真正经历产能和订单上修的龙头，差异一目了然：当股价上涨只靠主题溢价拉高倍数、把未来两年的条件回报压到短期国债以下时，及时再平衡锁住利润并回补短债干粉，是在兑现纪律；[^cat-10q-26q3]<sup>，</sup>[^fred-dtb3] 相反，若持续攀升的客户预收款与产能利用率让企业内在价值中枢逐季上移（如 TSMC（TSM）长协与高毛利兑现阶段），守住赢家仓位并在行业账目出现过热拥挤时改用[《组合共同暴露、共因上限与两层防线》](/zh/notebook/portfolio-two-layer-protection/)的警示期看跌价差或领口保护，才能真正吃到复利的长尾。[^tsm-q3]

另一端的**硬性退出纪律**同样不容讨价还价。呼应[《亏损、波动与持有能力》](/zh/notebook/loss-volatility-holding-capacity/)对回本锚定的剖析，以及 Stanley Druckenmiller 反复强调的“看错逻辑立刻认赔离场”原则，[^druck-wizards]<sup>，</sup>[^druck-losttree] 一旦财报证实核心盈利前提崩塌（如 Amazon（AMZN）核心云利润率长期跌穿预设底线），或高杠杆标的在扣 CapEx 庞氏状态下撞上融资窗口关闭（如 CoreWeave（CRWV）被迫低价增发），此时应果断减仓或清仓，绝不靠买看跌期权替失效逻辑续命。

<span data-text-versions id="nb-m05-text-meta-run">历史上走完完整周期的拐点赢家正例，可以看 **Meta Platforms**（META）2022 至 2024 财年的经营跃迁：公司收紧费用并借助 AI 推荐提效，两年间营业利润翻倍有余、营业利润率由 24.8% 跃升至 **42.2%**，自由现金流与回购净缩股同步兑现<span data-text-detail>（据 META FY2024 Form 10-K：FY2022–FY2024 营收由 116,609 M 增至 134,902 M 再至 164,501 M 美元；营业利润由 28,944 M 增至 46,751 M 再至 69,380 M 美元；经营现金流由 50,475 M 增至 91,328 M 美元，2024 年 FCF 达 52,103 M 美元；加权稀释股数由 2,629 M 稳步降至 2,574 M 股）</span>。[^meta-10k-24] 若在 2023 年股价刚反弹 40% 时就机械触发再平衡卖光，就会错失随后由盈利驱动的主升段；只有当赢家市值涨破**单票或同周期生存上限**时，才启动**分档减仓阶梯**，并在应税账户里逐笔核算**税务锁仓效应（Tax Lock-in）**<span data-text-detail>（实操可设超限 5 个百分点先减超额部分一半、保留核心仓位继续吃复利；换仓前确认新标的预期年化超额收益足以覆盖卖出浮盈旧仓当期缴纳的资本利得税拖拽）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>[^amzn-10q-26q3]<sup>，</sup>[^crwv-10q-26q2]

## 事前调仓日志与过程、结果分离复盘 {#nb-m05-decision-journal}

二级市场短期走势夹杂着大量估值情绪波动，这给复盘埋下了一颗天然暗雷：**如果只按半年后股价涨没涨来打分，坏习惯常常会被好运气奖赏，好纪律反倒容易被短期踏空惩罚**。<span data-text-versions id="nb-m05-text-journal">为了避免事后诸葛亮篡改记忆，每一次加仓、减仓、再平衡或启用对冲之前，都应先留下一份不可事后涂改的**事前调仓日志**，把触发依据与后续证伪路标锁在交易发生之前<span data-text-detail>（日志至少固化五项字段：① 触发分支属于价格漂移、路径升级还是逻辑证伪；② 支撑判断的一手非价格事实出处与披露日；③ 更新后的路径价值区间；④ 扣除税费与保护成本后的替代资产测算；⑤ 下一季改主意的双向观察指标）</span>。<button type="button" class="text-version-toggle" data-text-version-toggle hidden></button></span>

<figure class="flow-figure" id="nb-m05-journal-fig">
<div class="ff-head"><p class="ff-title">决策过程质量 × 短期行情结果的四象限复盘矩阵</p><span class="ff-sub">事前留档锁住当下依据，防止好运掩盖风控漏洞，也防止卖飞泡沫否定正确纪律</span></div>
<div class="rel-svg-wrap business-exchange">
<svg viewBox="0 0 720 205" role="img" aria-label="过程质量与短期结果四象限复盘矩阵：左上角好过程配好结果属于可复制复利，保持纪律；右上角好过程配短期不利结果（例如按门槛减仓后标的继续泡沫化上涨，或按红线止损后短暂反弹）属于短期噪音与合理保费，不因情绪乱改规则；左下角坏过程配好结果（如突破共同暴露上限硬扛碰巧大涨）是最危险的运气奖赏，最易诱发下一次爆仓；右下角坏过程配坏结果暴露系统性盲区，直接修订账户风控与研究清单。" xmlns="http://www.w3.org/2000/svg">
  <rect x="124" y="12" width="282" height="26" rx="5" fill="#e7f2ee"/>
  <text x="265" y="29" text-anchor="middle" font-size="12" font-weight="700" fill="#23695a">短期行情有利（账面盈利／卖在高点）</text>
  <rect x="418" y="12" width="288" height="26" rx="5" fill="#f5ebdf"/>
  <text x="562" y="29" text-anchor="middle" font-size="12" font-weight="700" fill="#8f6033">短期行情不利（账面回撤／卖后继续涨）</text>
  <rect x="14" y="46" width="100" height="72" rx="7" fill="#f3f8f4" stroke="#b9d0c2"/>
  <text x="64" y="77" text-anchor="middle" font-size="12" font-weight="700" fill="#23695a">过程合规</text>
  <text x="64" y="96" text-anchor="middle" font-size="10" fill="#5e6d65">事实＋门槛完备</text>
  <rect x="124" y="46" width="282" height="72" rx="8" fill="#f3f8f4" stroke="#23695a" stroke-width="1.4"/>
  <text x="265" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#23695a">可复制复利</text>
  <text x="265" y="94" text-anchor="middle" font-size="11" fill="#3c4c44">验证路径与门槛有效，记录关键驱动供复用</text>
  <rect x="418" y="46" width="288" height="72" rx="8" fill="#fbfbf6" stroke="#cfd6ce" stroke-width="1.3"/>
  <text x="562" y="72" text-anchor="middle" font-size="12.5" font-weight="700" fill="#22392f">合理损耗 ／ 短期市场噪音</text>
  <text x="562" y="94" text-anchor="middle" font-size="11" fill="#5e6d65">减仓后错失泡沫尾部属正常代价，绝不破坏规则</text>
  <rect x="14" y="126" width="100" height="72" rx="7" fill="#faeae7" stroke="#e4c2bc"/>
  <text x="64" y="157" text-anchor="middle" font-size="12" font-weight="700" fill="#b5483a">过程越界</text>
  <text x="64" y="176" text-anchor="middle" font-size="10" fill="#5e6d65">情绪／拍脑袋</text>
  <rect x="124" y="126" width="282" height="72" rx="8" fill="#fcf8f3" stroke="#a8743f" stroke-width="1.4"/>
  <text x="265" y="152" text-anchor="middle" font-size="12.5" font-weight="700" fill="#8f6033">最危险的“运气奖赏”</text>
  <text x="265" y="174" text-anchor="middle" font-size="11" fill="#3c4c44">超限硬扛碰巧赚大钱，易放大下次单路径爆仓风险</text>
  <rect x="418" y="126" width="288" height="72" rx="8" fill="#faeae7" stroke="#b5483a" stroke-width="1.4"/>
  <text x="562" y="152" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b5483a">系统性漏洞暴露</text>
  <text x="562" y="174" text-anchor="middle" font-size="11" fill="#3c4c44">拆清漏查事实还是忽视红线，直接修补账户纪律</text>
</svg>
</div>
<figcaption>每隔一至三年再把事前日志里的经营预期同实际兑现的财报结果对账，才能持续打磨真正站得住脚的组合能力。</figcaption>
</figure>

到了这一步，从资金期限、单家企业生意与财报、多路径估值到真实账户的组合筛选、两层防线与再平衡，整套基本面投资骨架已经全部合拢。可真正要把这套方法落到几十家上下游企业、每季度上百份 SEC 申报与电话会原件的持续跟踪上，纯靠人工翻表很快会撞上带宽天花板。进入最后卷七的第一篇[《Agent 协作分工：机制判断与事实核对》](/zh/notebook/agent-collaboration-judgment-verification/)，我们来看怎样把广谱原件检索与算术验算安全地交给 Agent 与确定性程序，而把商业机制判断牢牢留在研究者手里。

[^vanguard-rebal]: Vanguard Research，[Rational Rebalancing: An Analytical Approach to Multiasset Portfolio Rebalancing Decisions and Insights](https://corporate.vanguard.com/content/dam/corp/research/pdf/rational_rebalancing_analytical_approach_to_multiasset_portfolio_rebalancing.pdf)，2026-12-02 查阅，关于再平衡风险控制目标、频率与阈值及交易税费成本权衡的实证研究。
[^sec-alloc]: U.S. Securities and Exchange Commission（Investor.gov），[Beginners' Guide to Asset Allocation, Diversification, and Rebalancing](https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset-allocation-diversification-rebalancing)，关于利用新增资金、股息与偏离阈值执行组合再平衡的官方指引。
[^irs-tc409]: Internal Revenue Service，[Tax Topic No. 409: Capital Gains and Losses](https://www.irs.gov/taxtopics/tc409)，2026-12-02 查阅，长短期资本利得持有期限分界与亏损抵扣规则。
[^irs-pub550]: Internal Revenue Service，[Publication 550: Investment Income and Expenses](https://www.irs.gov/publications/p550)，投资账户税务批次与资本利得计算口径。
[^cat-10q-26q3]: Caterpillar Inc.，[2026 年第三季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm)，2026-11-04 提交，对照 623.94 美元现价与 340.20 美元跨周期估值中枢。
[^fred-dtb3]: Federal Reserve Bank of St. Louis FRED，[3-Month Treasury Bill Secondary Market Rate（DTB3）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DTB3&cosd=2007-01-01&coed=2026-10-31)，2026-10-29 票息等价收益率 4.097%。
[^tsm-q3]: Taiwan Semiconductor Manufacturing Company，[Q3 2026 Form 6-K 业绩简报](https://www.sec.gov/Archives/edgar/data/1046179/000104617926000726/a3q26presentatione.htm)，2026-10-15 提交，先进制程需求与毛利率兑现参照。
[^druck-wizards]: Jack D. Schwager，[《The New Market Wizards》— Stanley Druckenmiller 访谈（1992）](https://chian.io/projects/stanley-druckenmiller/sources/new-market-wizards-1992)，关于紧握基本面兑现的赢家与看错逻辑时迅速离场的仓位纪律。
[^druck-losttree]: Stanley Druckenmiller，[Lost Tree Club 演讲与问答（2015 年 1 月）](https://www.danielscrivner.com/stanley-druckenmiller-rare-lost-tree-club-lecture/)，关于集中持仓风险控制与回撤管理的公开讨论。
[^amzn-10q-26q3]: Amazon.com, Inc.，[2026 年第三季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm)，2026-10-30 提交，AWS 分部营业利润率观察基线。
[^crwv-10q-26q2]: CoreWeave, Inc.，[2026 年第二季度 Form 10-Q](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm)，2026-08-12 提交，高杠杆扩张下的偿债覆盖与融资窗口边界。

[^meta-10k-24]: Meta Platforms, Inc.，[FY2024 Form 10-K（截至 2024-12-31）](https://www.sec.gov/Archives/edgar/data/1326801/000132680125000017/meta-20241231.htm)，2025-01-30 提交，FY2022–FY2024 三年比较利润表、现金流量表（2024 年经营现金流 91,328 M 美元、FCF 52,103 M 美元）及加权稀释股数。
