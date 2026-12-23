# 跨资产制衡与相关性翻转

NB-P01 · 投资组合：分散、多资产与风险制衡 · 修订于 2026-11-27

就算股票内部已经分散到不同行业，只要资金全押在权益资产上，利率急升或经济衰退一来，多数股票仍会同步承压。SEC 与 FINRA 的指南都强调分散要分两层：股票内部跨行业，以及**跨资产类别**建立制衡；Druckenmiller 也正是在股市下跌时转向债券、商品与外汇寻找逆势工具（下方对照选取六只常见 ETF 作代理：VOO 跟踪 S&P 500 股票；BIL 跟踪 1–3 个月超短美债，利率抬升时很快滚入更高票息、几乎无久期损伤；TLT 跟踪 20 年以上长久期美债，有效久期约 14.7 年，降息避险时大涨而急加息时深跌；HYG 跟踪美元非投资级高收益企业债，背负与股票同源的企业信用风险；GLD 以实物金条支持、无票息；DBC 通过能源、金属与农产品期货跟踪一篮子商品）。[^sec-alloc]，[^finra-div]，[^druck-losttree]，[^bil]，[^tlt]，[^hyg]，[^gld]，[^dbc]

把六类资产与四套组合放进 **2020 年疫情衰退冲击**与 **2022 年通胀急加息**两段真实行情里并排对照，谁在制衡、谁会突然失效一目了然：

两段真实宏观冲击下的跨资产表现与相关性翻转

Yahoo Finance 调整后收盘价（含分红）· 共同标尺 −40% 至 +25%

两段真实冲击的含分红总回报对照：第一段为 2020 年疫情衰退冲击（2020-02-19 至 2020-03-23）：VOO −34.0%、TLT +14.2%、BIL +0.3%、GLD −3.6%、DBC −25.7%、HYG −21.9%；组合结果：100% VOO −34.0%、40% VOO 加 60% 科技三股（NVDA/AMZN/MSFT） −28.0%、传统 60/40（VOO/TLT） −14.7%、多资产组合（40% VOO、15% TLT、25% BIL、10% GLD、10% DBC） −14.3%。第二段为 2022 年通胀急加息全年（2021-12-31 至 2022-12-30）：VOO −18.2%、TLT −31.2%、BIL +1.4%、GLD −0.8%、DBC +19.3%、HYG −11.0%；组合结果：100% VOO −18.2%、40% VOO 加 60% 科技三股 −32.9%、传统 60/40 −23.4%、多资产组合 −9.8%。VOO 与 TLT 的日收益相关性由 2020 全年的 −0.485 翻正至 2022 全年的 +0.086；2022 年 VOO 与 HYG 的日相关性高达 +0.807。

**实测日收益相关性：VOO 与 TLT 由 2020 全年的 −0.485 翻正至 2022 全年的 +0.086；2022 年 VOO 与 HYG 的日相关性为 +0.807。[查看完整日频数据](https://ou-liu-red-sugar.github.io/notebook/portfolio-basics/cross-asset-daily.csv)。**

两段行情并排暴露出两个容易踩空的规律。第一，**股债相关性会随宏观状态翻转**：衰退降息时 TLT 充当强力避险盾牌，到了通胀推动急加息的年份，长债与美股同步深跌，把固定 60/40 拖到全仓 VOO 以下。第二，**名字带“债”未必对冲股票**：HYG 底层是高收益企业债，两段冲击都紧跟股市同跌；真正托住 2022 年多资产组合的，是几乎无久期损伤的超短美债 BIL、稳住的黄金 GLD 与受益于通胀的商品 DBC（采用 Yahoo Finance 调整后收盘价近似含分红再投资总回报，组合收益按各段起始日固定权重、期间不再平衡计算，不计税费和交易成本；2022 年全年四套组合的最大日回撤依次为：100% VOO −24.5%、40% VOO 加 60% 科技三股 −36.4%、60/40 −27.3%、五类多资产组合 −13.8%）。[^prices]

黄金同样存在一层常被忽略的**流动性挤兑边界**：正因为黄金全球流动性充裕、变现最快，系统性追保潮爆发的最初几天，杠杆机构往往率先抛售黄金和长债套现，让避险资产短线跟着风险资产一起下挫，等恐慌缓和或央行注入流动性后才重拾对冲（2020 年 3 月 9 日至 3 月 19 日美元挤兑最急的 8 个交易日里，GLD 从 157.81 美元急跌至 138.04 美元、单段回撤约 12.5%；同期 TLT 在 3 月 9 日至 18 日从 139.31 美元回落至 117.40 美元、跌约 15.7%。GLD 直到 4 月 14 日才修复至 162.68 美元之上）。至于组合整体跟着大盘晃动的幅度，可先用加权市场敏感度（beta）建立直觉；精确样本回归与对冲张数计算见按需专题[《保证金、对冲与期间现金》](https://ou-liu-red-sugar.github.io/zh/notebook/settlement-margin-cash/)。[^prices]

把现货资产与下一节的衍生合约放进同一张宏观棋盘，就能按冲击类型对照各自的制衡方向：

四种宏观状态下，跨资产与合约工具的风险制衡地图

通常受益 / 提供对冲 中性缓冲 / 视条款 通常承压

四种宏观状态下的多资产与合约制衡地图：一、温和增长：股票受益，短债中性，长债中性，黄金与商品中性，期货空头承压，保护性期权与 CDS 消耗保费或息差。二、衰退降息：股票承压，短债中性缓冲，长久期国债受益对冲，黄金偏稳而需求型商品承压，股指期货空头受益，保护性 Put 受益。三、通胀加息：股票与长久期国债同步承压，短债无久期损伤相对抗跌但高通胀期实际回报仍可能为负，能源与大宗商品受益而黄金受实际利率急升压制表现偏平，利率与股指期货空头受益，债基或股指 Put 受益。四、信用收缩：股票与高收益债承压，短债受益于流动性避风港，长债避险受益但在极端美元挤兑日亦可能短线遭抛售，黄金因变现最快常在追保潮里先被抛售套现、待恐慌缓和后再修复，股指期货空头受益，CDS 与高收益债 Put 产生凸性赔付。

**表征常见传导方向而非固定定律；单次冲击的实际幅度还取决于起始估值、利率起点与政策响应速度。**

[^sec-alloc]: SEC Investor.gov，[Beginners’ Guide to Asset Allocation, Diversification, and Rebalancing](https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset)，资产类别间与类别内两层分散、定期／阈值再平衡及新增资金再平衡说明，2026-11-26 查阅。

[^finra-div]: FINRA，[Asset Allocation and Diversification](https://www.finra.org/investors/investing/investing-basics/asset-allocation-diversification)，集中度风险、低相关性资产互补及集合基金底层分散核查，2026-11-26 查阅。

[^druck-losttree]: Stanley Druckenmiller，[Lost Tree Club 演讲与问答（2015 年 1 月）](https://www.danielscrivner.com/stanley-druckenmiller-rare-lost-tree-club-lecture/)，关于集中下注、盯紧风险及跨股票、债券、商品与外汇多资产选择的公开记录，2026-11-26 查阅。

[^bil]: State Street Global Advisors，[SPDR Bloomberg 1–3 Month T-Bill ETF（BIL）摘要招募说明书](https://www.sec.gov/Archives/edgar/data/1064642/000119312525256752/d50862d497k.htm)，2025-10-31，跟踪 1 至 3 个月美国短期国库券指数。

[^tlt]: BlackRock iShares，[iShares 20+ Year Treasury Bond ETF（TLT）产品资料](https://www.blackrock.com/us/financial-professionals/products/239454/ishares-20-year-treasury-bond-etf)，跟踪剩余期限 20 年以上的美国国债指数，2026 年 10 月披露有效久期约 14.7 年；久期与利率敏感性基础另见 [iShares：Bond duration 101](https://www.ishares.com/us/insights/what-is-bond-duration)。

[^hyg]: BlackRock iShares，[iShares iBoxx USD High Yield Corporate Bond ETF（HYG）](https://www.ishares.com/us/products/239565/ishares-iboxx-high-yield-corporate-bond-etf)，跟踪美元计价的非投资级高收益企业债指数。

[^gld]: World Gold Trust Services，[SPDR Gold Trust（GLD）招募说明书](https://www.sec.gov/Archives/edgar/data/1222333/000119312522257655/d236982d424b3.htm)，2022-10-04，以实物金条支持份额，扣除信托费用后反映金价表现。

[^dbc]: Invesco Capital Management，[Invesco DB Commodity Index Tracking Fund（DBC）招募说明书](https://www.sec.gov/Archives/edgar/data/1328237/000119312525273344/d50866d424b3.htm)，2025-11-10 修订，通过能源、金属与农产品期货合约跟踪商品指数并以短期美债等作保证金管理。

[^prices]: [Yahoo Finance：历史行情](https://finance.yahoo.com/quote/VOO/history/)，2026-11-26 读取 VOO、TLT、BIL、GLD、DBC、HYG、NVDA、AMZN、MSFT、KO 在 2019-12-20 至 2023-01-09 共 768 个共同交易日的调整后收盘价（含分红与拆股调整）。完整复算数列见[跨资产日频数据](https://ou-liu-red-sugar.github.io/notebook/portfolio-basics/cross-asset-daily.csv)。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/portfolio-diversification-hedging/#nb-p01-multi-asset) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/portfolio-diversification-hedging.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/portfolio-diversification-hedging.md)

<!-- Generated from published notebook Markdown. -->
