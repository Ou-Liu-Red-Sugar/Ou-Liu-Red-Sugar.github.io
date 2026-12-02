# 组合再平衡、持续跟踪与复盘

在真实持仓波动中划清机械再平衡、让拐点赢家奔跑（Let Winner Run）与硬性退出三条边界：区分纯价格漂移、非价格基本面路径升级与逻辑证伪，按低摩擦税费顺序执行再平衡，并以事前调仓日志分离决策过程质量与短期市场噪音。

Entry: zh-portfolio-rebalancing-tracking-review | Node: NB-M05 | Language: zh | Editorial revision: 2026-12-02

## Reference use
This is reference material for the learner's current request. Use the supplied entry to teach the selected concept. Retrieve the relevant original unit when explaining a claim that depends on its assumptions, figures or rules; the reading list is a map for that work, not a prerequisite to the first lesson. Keep facts, supplied examples and inference distinct. Editorial access dates describe the author's work. The empty runtime_reading_log is an optional record field, not a requested response. Author-supplied scope notes below constrain factual use of the material; the learner's request determines the teaching task and first response.

## Author-supplied scope notes (reference only)
<author_scope_notes>
本篇为主线卷六收官篇 NB-M05《组合再平衡、持续跟踪与复盘》，承接 NB-M03 两层防线与 NB-F06 双向观察路标，建立持仓动态管理与长周期复盘闭环。全篇分四节：一、持仓变动三叉决策树（#nb-m05-three-way-fork）：拒绝按“涨 50% 卖一半”或“跌 20% 补仓”等机械百分比操作，将持仓波动拆分为纯价格漂移、基本面路径升级与逻辑证伪三条分支。二、机械再平衡边界与低摩擦执行次序（#nb-m05-mechanical-rebalance）：援引 Vanguard 实证研究与 SEC 官方指引，明确再平衡的核心职能是控制目标风险漂移，适用条件为业务路径与共同暴露上限未变而权重超偏离阈值（约 ±5%）；执行按“新增资金／股息冲淡 → 免税账户先调 → 应税账户挑满一年长期税率批次或亏损冲抵卖出”三阶次序推进。三、让拐点赢家奔跑与硬性退出纪律（#nb-m05-let-winners-run）：以切换图对照纯估值扩张（如 CAT 在 623.94 美元）与非价格事实抬升价值中枢的拐点赢家（如先进制程订单与毛利上修），明确保留赢家须同时满足新中枢上移、净补偿仍厚与未破生存底线；另一端确立触碰经营证伪线或融资姿态滑入庞氏断裂时的硬性退出纪律，斩断回本锚定，不替失效逻辑套领口期权续命。四、事前调仓日志与过程／结果分离复盘（#nb-m05-decision-journal）：通过 2×2 复盘矩阵警惕“坏过程撞上好运气”，坚持调仓前冻结书面理由与替代测算，衔接卷七 NB-I01。
</author_scope_notes>

## Shared notation and writing conventions
数学期望统一写成 \mathbb{E}，条件期望用 \mathbb{E}[X\mid\mathcal{G}]，需要时注明测度 P 或 Q。保留局部变量的明确定义。金额与数量使用 K=10^3、M=10^6、B=10^9；表格标明币种、量级与期间，变更量级时同步换算数值。主文通常保留不超过三位小数，很小的数值或复算输入保留必要精度；计算使用原始数据。直接解释对象、机制与推理；保留影响结论的假设和事实来源，把编辑流程留在记录中。中文语句使用中文标点，代码、公式和原文引用保留各自格式。基础定义与推导直接讲内容，出处放在紧邻脚注；来源读取、复审和采用范围等编辑经过留在记录中。
[Notation and units](https://ou-liu-red-sugar.github.io/agent/zh/notation.md)

## Required readings and runtime protocol
```json
{
  "required_readings": [
    {
      "source_id": "nb-m05-vanguard-rebal",
      "access": {
        "kind": "pdf_full_text",
        "uri": "https://corporate.vanguard.com/content/dam/corp/research/pdf/rational_rebalancing_analytical_approach_to_multiasset_portfolio_rebalancing.pdf"
      },
      "required_unit": {
        "locator": "多资产组合再平衡的目标函数、偏离阈值与交易成本权衡实证结论。",
        "scope": "核对为何机械再平衡的首要职责是控制目标风险漂移，以及月度无阈值高频调仓与年度／阈值调仓的成本差距。",
        "purpose": "为机械再平衡适用边界与低摩擦执行次序建立实证基础。"
      },
      "title": "Vanguard Research：Rational Rebalancing: An Analytical Approach to Multiasset Portfolio Rebalancing Decisions and Insights",
      "authors": [
        "Vanguard Research"
      ],
      "version": "2026-12-02 核对 Vanguard"
    },
    {
      "source_id": "nb-p01-sec-alloc",
      "access": {
        "kind": "html_full_text",
        "uri": "https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset-allocation-diversification-rebalancing"
      },
      "required_unit": {
        "locator": "Rebalancing 章节关于用新增资金配置、股息再投或卖出超配资产恢复目标权重的说明。",
        "scope": "核对免交易卖出即可压缩偏离的优先现金流再平衡方式及税负注意事项。",
        "purpose": "支撑低摩擦再平衡三阶执行梯队。"
      },
      "title": "SEC Investor.gov：Beginners’ Guide to Asset Allocation, Diversification, and Rebalancing",
      "authors": [
        "SEC Investor.gov"
      ],
      "version": "2026-11-26 核对"
    },
    {
      "source_id": "nb-m02-irs-tc409",
      "access": {
        "kind": "html_full_text",
        "uri": "https://www.irs.gov/taxtopics/tc409"
      },
      "required_unit": {
        "locator": "短期与长期资本利得持有满一年分界及资本亏损年度冲抵规则。",
        "scope": "核对应税账户触发卖出再平衡时，优先选择满一年长期税率批次与损益冲抵的税后成本边界。",
        "purpose": "防止在应税账户里频繁机械调仓白白损失复利本金。"
      },
      "title": "IRS Tax Topic No. 409：Capital Gains and Losses",
      "authors": [
        "Internal Revenue Service"
      ],
      "version": "2026-12-02 核对 IRS"
    },
    {
      "source_id": "nb-p01-druck-wizards",
      "access": {
        "kind": "html_full_text",
        "uri": "https://chian.io/projects/stanley-druckenmiller/sources/new-market-wizards-1992"
      },
      "required_unit": {
        "locator": "关于在核心逻辑兑现且赔率仍倾斜时持有赢家、以及看错逻辑时迅速止损退出的访谈段落。",
        "scope": "对照让拐点赢家奔跑与触碰证伪门槛果断退出两端的仓位纪律。",
        "purpose": "区分情绪化止盈止损与基于非价格经营事实的动态持仓管理。"
      },
      "title": "Jack D. Schwager：《The New Market Wizards》— Stanley Druckenmiller 访谈（1992）",
      "authors": [
        "Jack D. Schwager",
        "Stanley Druckenmiller"
      ],
      "version": "2026-11-26 核对公开转录摘录"
    }
  ],
  "runtime_reading_log": [],
  "export_mode": "public",
  "optional_readings": []
}
```

## Supplied entry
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


## Sources
- [Meta Platforms, Inc.：FY2024 Form 10-K（截至 2024-12-31，2025-01-30 提交）](https://www.sec.gov/Archives/edgar/data/1326801/000132680125000017/meta-20241231.htm): Meta Platforms FY2024 Form 10-K 完整三年比较报表：FY2022–FY2024 营收 116,609 → 134,902 → 164,501 M 美元；营业利润 28,944（24.8%）→ 46,751（34.7%）→ 69,380 M 美元（42.2%）；经营现金流 50,475 → 71,113 → 91,328 M 美元；资本开支 31,189 → 27,046 → 37,256 M 美元（2024 年另付融资租赁本金 1,969 M 美元，FCF 52,103 M 美元）；稀释股数 2,629 → 2,614 → 2,574 M 股。
- [IRS Tax Topic No. 409：Capital Gains and Losses](https://www.irs.gov/taxtopics/tc409): 美国国税局（IRS）关于短期与长期资本利得税率分层、持有满一年门槛及资本亏损年度抵扣限额的公开税则说明。
- [FRED：3-Month Treasury Bill Secondary Market Rate, Discount Basis（DTB3）](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DTB3&cosd=2007-01-01&coed=2026-10-31): 美联储圣路易斯分行 FRED 3 个月美国国库券二级市场银行贴现率（DTB3）：2026-10-29 观测值为 4.00%（银行贴现口径），按票息等价收益率公式 365·dr/(360−91·dr)×100 折算为 4.097%，于观测日次一工作日（T−1 日历日滞后规则）进入研究可知基准。
- [Taiwan Semiconductor Manufacturing Company：Q3 2026 Form 6-K 业绩简报](https://www.sec.gov/Archives/edgar/data/1046179/000104617926000726/a3q26presentatione.htm): TSMC 2026 年第 3 季度 Form 6-K 业绩简报（2026-10-15 提交 SEC）：披露先进制程占比、晶圆产能爬坡、毛利率表现及客户预收货款与长期产能安排。
- [Vanguard Research：Rational Rebalancing: An Analytical Approach to Multiasset Portfolio Rebalancing Decisions and Insights](https://corporate.vanguard.com/content/dam/corp/research/pdf/rational_rebalancing_analytical_approach_to_multiasset_portfolio_rebalancing.pdf): Vanguard 关于多资产组合再平衡的研究论文，论证再平衡的首要职责是控制目标风险漂移而非追逐超额收益，并评估频率、阈值与交易及税费成本的权衡。
- [Amazon.com, Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm): Amazon 2026 年第三季度 Form 10-Q（2026-10-30 提交 SEC）：截至 2026-09-30，现金及有价证券 114,226 M 美元、长期债务面值 180,887 M、融资租赁 17,955 M、融资义务 11,565 M、未归属 RSU 223.3 M 股；披露表外未起租租赁承诺 1,649.2 亿美元、设备与无条件采购承诺 1,596.4 亿美元、TTM 未付 PP&E 变动 +267.8 亿美元，以及 2,988.0 亿美元三级流动性 AI 实验室投资（含 Anthropic 与 OpenAI 优先股及可转债）对应 5,780 亿美元 AWS RPO。
- [Caterpillar Inc.：2026 年 Q3 Form 10-Q（截至 2026-09-30）](https://www.sec.gov/Archives/edgar/data/18230/000001823026000057/cat-20260930.htm): Caterpillar 2026 年第三季度 Form 10-Q（2026-11-04 提交 SEC）：截至 2026-09-30，客户预付款与合同负债升至 8,706 M 美元（环比 +19.6%、同比 +96.8%，前 9 个月净流入 4,002 M 美元占 MP&E 经营现金流 11,534 M 约 35%）；发电板块高景气（Q3 +30%、积压 780 亿美元）与工程机械 Q4 16 亿美元经销商去库形成周期背离；MP&E 制造口径外部净债务 775 M、TTM 经营现金流 16,067 M、CapEx 2,831 M、利息 525 M、一年到期本金 36 M（双口径覆盖 28.64 倍 / 23.59 倍，对照合并 13,035 M 一年到期债务中 99.7% 属 Cat Financial）；质保准备 1,794 M、未执行回购授权 7,192 M 美元，Rail 由 P&E 内部分部重分类至 RI。
- [CoreWeave, Inc.：2026 年 Q2 Form 10-Q（截至 2026-06-30）](https://www.sec.gov/Archives/edgar/data/1769628/000176962826000366/crwv-20260630.htm): CoreWeave 2026 年第二季度 Form 10-Q（2026-08-12 提交 SEC）：截至 2026-06-30，现金及有价证券 5,539 M 美元、总债务 35,551 M 美元、12 个月到期债务 7,513 M 美元（区分追索与非追索部分，对应 XBRL 年报代理口径 6,180 M）、TTM 经营现金流 69.1 亿（含递延收入流入 47.96 亿，占比 69.4%；期末递延收入 96.92 亿美元）、CapEx 205.7 亿、表外未起租租赁 355.0 亿美元（另有 147.0 亿 393 MW 容量上限），以及单季前三大客户集中度（36%、26%、10%）。
- [Stanley Druckenmiller：Lost Tree Club 演讲与问答（2015 年 1 月）](https://www.danielscrivner.com/stanley-druckenmiller-rare-lost-tree-club-lecture/): Stanley Druckenmiller 2015 年 1 月在 Lost Tree Club 的公开演讲记录：阐述高赔率机会下的集中下注与紧盯风险，以及横跨股票、债券、商品与外汇的多资产选择思路。
- [Jack D. Schwager：《The New Market Wizards》— Stanley Druckenmiller 访谈（1992）](https://chian.io/projects/stanley-druckenmiller/sources/new-market-wizards-1992): Stanley Druckenmiller 复盘从 George Soros 学到的仓位与止损原则：决定长期业绩的并非单纯胜率，而是看对时给足仓位、看错时迅速止损离场。
- [SEC Investor.gov：Beginners’ Guide to Asset Allocation, Diversification, and Rebalancing](https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset): SEC Investor.gov 投资者指南，说明资产配置、类别间与类别内两层分散、定期或偏离阈值再平衡，以及用新增资金买入低配资产以减少税费摩擦。
- [IRS Publication 550](https://www.irs.gov/publications/p550): IRS Publication 538，Cash Method—Income、Constructive receipt；IRS Publication 550，Dividends Used To Buy More Stock、What Is a Sale or Trade?、Redemption of stock、Capital Gains and Losses。未出售者的表述是将处置规则用于普通公开市场回购的情形。

## Content relations
```json
[
  {
    "from": "zh-portfolio-rebalancing-tracking-review",
    "relation": "part_of",
    "to": "topic-M",
    "reason": "主要 topic 归属"
  }
]
```

## Related entries
- [亏损、波动与持有能力](https://ou-liu-red-sugar.github.io/zh/notebook/loss-volatility-holding-capacity/)
- [对手盘分析、四分法拆解与前向更新](https://ou-liu-red-sugar.github.io/zh/notebook/counterparty-analysis-firewall/)
- [从账户目标与研究到资本取舍](https://ou-liu-red-sugar.github.io/zh/notebook/account-goals-capital-hurdles/)
- [组合共同暴露、共因上限与两层防线](https://ou-liu-red-sugar.github.io/zh/notebook/portfolio-two-layer-protection/)
- [Agent 协作分工：机制判断与事实核对](https://ou-liu-red-sugar.github.io/zh/notebook/agent-collaboration-judgment-verification/)
- [事前留档、口径排雷与前向基本面复盘](https://ou-liu-red-sugar.github.io/zh/notebook/forward-review-accounting-traps/)
