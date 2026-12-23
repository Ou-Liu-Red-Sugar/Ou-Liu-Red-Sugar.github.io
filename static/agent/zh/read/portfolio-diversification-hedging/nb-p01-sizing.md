# 持仓理由、赔率与仓位大小

NB-P01 · 投资组合：分散、多资产与风险制衡 · 修订于 2026-11-27

[《亏损、波动与持有能力》](https://ou-liu-red-sugar.github.io/zh/notebook/loss-volatility-holding-capacity/)看的是单只股票的 Risk–Reward 与回撤。回到真实账户，我们手里常常同时拿着宽基基金、几只个股、债券和现金：占总资金 10% 的股票腰斩，组合只掉 5%；可一旦利率急升、通胀抬头或行业周期转向，几笔重仓股一起下跌，整套账户的回撤才会考验持有能力。

2022 年美联储持续加息，跟踪 S&P 500 的 Vanguard S&P 500 ETF（VOO）含分红全年跌去约 18.2%，20 年以上长期美债 ETF（iShares 20+ Year Treasury Bond ETF，TLT）同步大跌约 31.2%，传统 60/40 股债组合全年跌约 23.4%，回撤超过单买 VOO。[^prices]，[^tlt] 只靠股票内部多买几只代码，或套用固定不变的股债比例，都挡不住所有宏观冲击。把整套账户搭稳，要把仓位大小、跨资产制衡与合约级对冲放在一起看。

挑中一家有吸引力的公司以后，进组合前先要回答：给它 5%、15%、30% 还是 50% 的仓位？教科书常提醒投资者“不要把鸡蛋放在一个篮子里”[^sec-alloc]；可宏观基金经理 Stanley Druckenmiller 结合早年从 George Soros 学到的经验指出，决定长期业绩的分水岭是**看对时赚了多少、看错时亏了多少**，把资金无差别摊进几十个平庸标的反而会稀释研究价值。[^druck-wizards]，[^druck-losttree]

高集中仓位离不了迅速认错的纪律与良好流动性。要是只学了重仓下注，真碰上基本面恶化又像[《亏损、波动与持有能力》](https://ou-liu-red-sugar.github.io/zh/notebook/loss-volatility-holding-capacity/#nb-a03-fisv-reset)里的 Fiserv（FISV）那样等回本，仓位越重，账户越难缓过来。拖动下面的滑块，比较同一只股票涨 +80% 与腰斩 −50% 在不同权重下的不对称后果：

单票仓位的双刃剑：拉动收益与砸坑幅度

假设 100,000 美元组合 · 其余仓位价格暂不变

单票仓位 30%

当前投入金额：**30,000 美元** （其余仓位合计占剩余比例）

在 100,000 美元组合中比较单票仓位为 5%、15%、30% 和 50% 时的不对称影响：看对涨 80% 时，对总组合净值分别拉动 +4.0%、+12.0%、+24.0% 和 +40.0%；看错腰斩下跌 50% 时，对总组合净值分别拖累 −2.5%、−7.5%、−15.0% 和 −25.0%。若该股腰斩后不再回升，其余仓位分别需整体上涨 +2.6%、+8.8%、+21.4% 和 +50.0% 才能把总资产拉回 100,000 美元。

若这只股票腰斩后不再回升，其余 70% 的仓位需整体上涨 +21.4% 才能把总组合拉回 100,000 美元。 其余仓位填坑所需涨幅 **+21.4%**

**默认展示 30% 仓位；横条以组合净值变动 50% 为满格。仓位升至 50% 时，单票腰斩会迫使剩余半仓涨满 +50% 才能回本。**

小仓位即便看对也很难拉动整体净值，重仓一旦看错则会给其余持仓留下极陡的填坑门槛。因此仓位大小同时受制于两件事：研究把握与赔率有多高，以及一旦证伪能不能及时退出。研究透彻、证伪信号清晰的标的可以配高一些，把握尚浅或难以跟踪的标的就该控在较小权重。

[^prices]: [Yahoo Finance：历史行情](https://finance.yahoo.com/quote/VOO/history/)，2026-11-26 读取 VOO、TLT、BIL、GLD、DBC、HYG、NVDA、AMZN、MSFT、KO 在 2019-12-20 至 2023-01-09 共 768 个共同交易日的调整后收盘价（含分红与拆股调整）。完整复算数列见[跨资产日频数据](https://ou-liu-red-sugar.github.io/notebook/portfolio-basics/cross-asset-daily.csv)。

[^tlt]: BlackRock iShares，[iShares 20+ Year Treasury Bond ETF（TLT）产品资料](https://www.blackrock.com/us/financial-professionals/products/239454/ishares-20-year-treasury-bond-etf)，跟踪剩余期限 20 年以上的美国国债指数，2026 年 10 月披露有效久期约 14.7 年；久期与利率敏感性基础另见 [iShares：Bond duration 101](https://www.ishares.com/us/insights/what-is-bond-duration)。

[^sec-alloc]: SEC Investor.gov，[Beginners’ Guide to Asset Allocation, Diversification, and Rebalancing](https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset)，资产类别间与类别内两层分散、定期／阈值再平衡及新增资金再平衡说明，2026-11-26 查阅。

[^druck-wizards]: Jack D. Schwager，[《The New Market Wizards》— Stanley Druckenmiller 访谈（1992）](https://chian.io/projects/stanley-druckenmiller/sources/new-market-wizards-1992)，关于看对赚多少与看错亏多少及快速止损的公开转录摘录，2026-11-26 查阅。

[^druck-losttree]: Stanley Druckenmiller，[Lost Tree Club 演讲与问答（2015 年 1 月）](https://www.danielscrivner.com/stanley-druckenmiller-rare-lost-tree-club-lecture/)，关于集中下注、盯紧风险及跨股票、债券、商品与外汇多资产选择的公开记录，2026-11-26 查阅。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/portfolio-diversification-hedging/#nb-p01-sizing) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/portfolio-diversification-hedging.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/portfolio-diversification-hedging.md)

<!-- Generated from published notebook Markdown. -->
