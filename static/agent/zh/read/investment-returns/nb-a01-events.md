# 事件、预期与市场计价

NB-A01 · Agent 时代的基本面投资 · 修订于 2026-11-29

回到开头的订单：哪怕它确实改善了经营，股价也未必在公告当天上涨。买方按对未来的判断出价，市场早就料到的部分往往在消息落地前就已经写进价格；当合同条款透露出需求持续度、定价能力或资金周转上的超预期变化时，买卖双方才有理由重新定价，财报季的业绩反应也是同样道理。[^earnings]

订单公告前后的股价（示意）

示意图：市场预期 GEV 会取得这笔订单，公告前股价已经逐步上涨，这部分预期已经计入价格。公告时，如果订单内容高于原有预期，价格继续上调；与预期相符，价格变化有限；低于预期，价格下调。

**示意图，不对应某家公司的实际股价。公告以后的价格还会受到同期其他消息的影响。**

把合同条款与二级市场定价合在一起看，还会碰上第二条硬约束——**风险收益守恒**。风险不会凭空消失，它只会在交易对手之间转移，或在不同代价形态之间切换：设备商拿到客户预付定金压低了垫资风险，电厂买方就要承担资金提前锁定与需求落空的风险；投资人想用做空或保险型期权合约截断股市大跌，平时就得付出融资利差、放弃一部分上涨空间，或持续支付保费损耗。既然公开共识已经按常态风险给出了常态回报，主动选股就没有必要到处出手，更适合走**宽漏斗、高拒绝率**的路子：借广谱研究淘汰掉绝大多数赔率平庸或已被充分计价的标的，只在基本面出现非共识拐点、且潜在回报足以同时覆盖经营风险、保护成本与交易税费摩擦时才下重注（关于组合层资本过关门槛与取舍见卷六[《从账户目标与研究到资本取舍》](https://ou-liu-red-sugar.github.io/zh/notebook/account-goals-capital-hurdles/)；不同回报口径的计算规则见[^returns]）。

同样受制于风险收益守恒，账户防守不能靠全年不间断地买下跌保险硬扛——常态市场里偏贵的保费会持续侵蚀复利（实务中即全年滚动买入虚值看跌期权，在平静市场里持续支付隐含波动率溢价与时间价值损耗）。更克制的做法是把保护拆成两道防线：平时依靠不付持续权利金的仓位上限、SPDR Bloomberg 1–3 Month T-Bill ETF（BIL）等计息短债储备与稳健资产负债表抗震；等到上下游账目浮现裂痕且预期高度拥挤时，再按隐含波动率（IV）高低阶段性启用期权组合或期货空头，风险释放后及时撤防（两层防线的分工见下图，具体工具取舍见卷六[《组合共同暴露、共因上限与两层防线》](https://ou-liu-red-sugar.github.io/zh/notebook/portfolio-two-layer-protection/)、按需专题[《信用与尾部风险对冲》](https://ou-liu-red-sugar.github.io/zh/notebook/credit-tail-risk-hedging/)、[《保证金、对冲与期间现金》](https://ou-liu-red-sugar.github.io/zh/notebook/settlement-margin-cash/)及[期权策略专题](https://ou-liu-red-sugar.github.io/zh/notebook/#topic-G)）。[^bil]，[^aqr-puts]，[^universa-2020]

底层原则与两层组合防线

三条底层原则：一、单路径生存底线：账户只在单一时间路径上运行，先排除不可逆归零与低谷强平，再谈长期回报；二、风险收益守恒：风险只会转移给对手盘或换形为保费与折价，进攻潜在补偿需覆盖底层风险、保护成本与交易摩擦；三、宽漏斗拐点选股：多数已计价标的赔率平庸，靠广谱一手研究筛掉绝大多数机会，只在非共识基本面拐点集中配置。

两层组合防线分工：第一层日常零权利金结构防线，包含限制多只股票在同一周期驱动上的共同暴露上限、以 SPDR Bloomberg 1–3 Month T-Bill ETF（BIL）等短期国库券保持近零久期流动性并在正利率期获取票息（低或负实际利率期配合核心底仓防现金拖累），以及按企业发展阶段核对资产负债表缓冲；第二层阶段性合约对冲，当上下游现金流与订单账目出现背离且市场预期拥挤时进入警戒，按隐含波动率（IV）与基本面价值区间选用看跌价差（Put Spread）、领口（Collar）或股指期货空头，并在风险释放或价格回到安全区间后撤防平仓。

**点击切换底层原则与组合防线。日常靠仓位上限与短债储备零保费抗震，出现跨公司基本面裂痕时再阶段性启用衍生品保护。**

[^earnings]: [FINRA：What Is Earnings Season?](https://syndication.finra.org/content/what-earnings-season)，“How Does Earnings Season Impact Stocks?”。

[^returns]: [FINRA：Return and Rate of Return](https://syndication.finra.org/content/key-concepts-return-and-rate-return)。

[^bil]: State Street Global Advisors，[SPDR Bloomberg 1–3 Month T-Bill ETF（BIL）摘要招募说明书](https://www.sec.gov/Archives/edgar/data/1064642/000119312525256752/d50862d497k.htm)，2025-10-31，跟踪 1 至 3 个月美国短期国库券指数。

[^aqr-puts]: Roni Israelov（AQR Capital Management），[Pathetic Protection: The Elusive Benefits of Protective Puts](https://www.aqr.com/Insights/Research/White-Papers/Pathetic-Protection-The-Elusive-Benefits-of-Protective-Puts)，The Journal of Alternative Investments，2018，实证检验保护性 Put 的波动率风险溢价与路径依赖局限。

[^universa-2020]: Mark Spitznagel（Universa Investments），[2020 年 8 月公开访谈记录](https://www.cnbc.com/2020/08/17/universas-mark-spitznagel-on-the-hedge-funds-4000percent-return.html)，关于尾部期权预算与崩盘抄底现金的公开说明。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/investment-returns/#nb-a01-events) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/investment-returns.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/investment-returns.md)

<!-- Generated from published notebook Markdown. -->
