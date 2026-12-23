# 指数的定义与样本

NB-V01 · 指数、基金与 ETF · 修订于 2026-11-28

[《股票、公司与股价》](https://ou-liu-red-sugar.github.io/zh/notebook/stocks-company-price/#nb-s01-ownership)和[《股东回报：分红、回购与增发》](https://ou-liu-red-sugar.github.io/zh/notebook/shareholder-returns-buybacks-issuance/#nb-s02-returns)都跟着同一笔 100 股 AAPL，资金只压在一家公司上。换一种买法，用 10,000 美元买入 Vanguard S&P 500 ETF（VOO），同一笔钱会经过基金分到约 500 家美国公司；只是按 2026 年 6 月 30 日的持仓权重，这 500 家拿到的份额悬殊得多。[^voo-sheet]

10,000 美元买入 VOO，按持仓比例分到各公司

2026 年 6 月 30 日 · 按占基金净资产比例换算

10,000 美元按 VOO 2026 年 6 月 30 日的持仓比例换算：前十大持股公司合计 37.9%，约 3,790 美元；其余持股合计 62.1%，约 6,210 美元。

前十大持股公司分到的金额：NVDA 约 750 美元；AAPL 约 660 美元；Alphabet（GOOGL 与 GOOG 合并）约 580 美元；MSFT 约 430 美元；AMZN 约 360 美元；AVGO 约 280 美元；MU 约 200 美元；META 约 190 美元；TSLA 约 180 美元；LLY 约 150 美元。NVDA、AAPL、MSFT、AVGO 和 MU 属于信息技术，合计约 2,320 美元。

信息技术：半导体 其他信息技术 通信服务 其他行业

**金额为 10,000 美元乘以各公司占 VOO 净资产的比例，忽略费用和买卖价差；GOOGL 与 GOOG 按 Alphabet 一家合并。[基金资料](https://fund-docs.vanguard.com/F0968.pdf) · [图表输入](https://ou-liu-red-sugar.github.io/notebook/index-funds/inputs.json)。**

账户里实际持有的是 VOO 基金份额，股价波动与公司派发的股息先汇入基金资产，再体现在每份 VOO 上。前十家公司就占去近四成资金，按行业统计，整只基金更有 38.0%（约 3,800 美元）落在信息技术上。即便分属不同行业，头部公司也常共享相近的客户与资本开支周期，评估分散度时要把这些共同暴露算进去（公司与行业是两个观察维度，比例不能相加。VOO 原表将 Alphabet 的 GOOGL 与 GOOG 合并为一家公司；前十行取整相加为 37.8%，合计保留源表公布的 37.9%；NVDA、AAPL、MSFT、AVGO 与 MU 属于信息技术，合计约 2,320 美元。时点固定为 2026 年 6 月 30 日）。

VOO 把最多资金分给 NVIDIA（NVDA）、把较少资金分给其余公司，依据的是它所跟踪的指数：VOO 以取得接近 S&P 500 的回报为目标，这份比例来自 S&P 500 的选样与加权规则。[^voo-prospectus]

股票指数是衡量一组股票整体表现的独立标尺，本身并不替任何人管理资金。你可以自己照着成分买一篮子股票，也可以通过基金份额去跟踪它。编制者先把市场切出范围、定好权重，再把涨跌汇总成一条连续点位。[^sp-method]，[^msci]

从股票市场到一条指数曲线：三步规则

选样本 → 定权重 → 算点位

① 划定样本池

S&P 500 · 美国大盘

MSCI World · 23 发达市场

② 分配权重

自由流通市值加权

或按期调回等权

③ 汇总成点位

**只看同指数涨跌幅**

区分价格 vs 总回报口径

**样本范围、权重规则和回报口径共同决定一只指数衡量什么。MSCI World 不含新兴市场；S&P 500 由委员会按规模、流动性与盈利标准调整成分。**

读指数名字时容易被字面误导：MSCI World 听起来像覆盖全球股市，实际只包含发达市场，不包含新兴市场（范围采用 2026 年 8 月 31 日官方资料，覆盖各市场约 85% 的自由流通调整后市值。市场归类依照指数的分类口径；公司被纳入哪个市场，与它在世界各地取得收入的范围是两个维度）。 拿基金业绩和指数对照时，还要把分红、币种、期间和费用口径对齐（价格指数主要记录价格变化；总回报指数还将分红及其再投资计入，税前与税后口径也可能不同；公司拆股、成分变更均依方法调整除数，避免把计量变化当成市场涨跌）。[^index-math]

[^voo-sheet]: Vanguard，[VOO 官方季度资料](https://fund-docs.vanguard.com/F0968.pdf)，2026-06-30，第 2 页持仓公司与行业分布。前十大公司合计 37.9% 采用源表合计。图表输入和设定计算见[本篇数据](https://ou-liu-red-sugar.github.io/notebook/index-funds/inputs.json)与[计算结果](https://ou-liu-red-sugar.github.io/notebook/index-funds/calculations.csv)。

[^voo-prospectus]: Vanguard，[VOO Summary Prospectus](https://www.sec.gov/Archives/edgar/data/36405/000003640526000183/f44783d1.htm)，2026-04-28，投资目标、策略和费用表：管理 0.02%、其他 0.01%、合计 0.03%。

[^sp-method]: S&P Dow Jones Indices，[S&P U.S. Indices Methodology](https://www.spglobal.com/spdji/en/documents/methodologies/methodology-sp-us-indices.pdf)，2026 年 7 月，选样、自由流通市值加权、公司多股类及再平衡。正文只列所需条件类型。

[^msci]: MSCI，[MSCI World Index factsheet](https://www.msci.com/documents/10199/255599/msci-world-index-usd-net.pdf)，2026-08-31，23 个发达市场的大中盘范围及覆盖比例。

[^index-math]: S&P Dow Jones Indices，[S&P U.S. Indices Methodology](https://www.spglobal.com/spdji/en/documents/methodologies/methodology-sp-us-indices.pdf)，2026 年 7 月，第 16 页 Index Calculations、第 21 页 Calculation Return Types，指数计算与价格、总回报口径。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/indices-funds-etfs/#nb-v01-index) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/indices-funds-etfs.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/indices-funds-etfs.md)

<!-- Generated from published notebook Markdown. -->
