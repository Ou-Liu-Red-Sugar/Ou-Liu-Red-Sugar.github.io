# 基金费用与投资者所得

NB-V01 · 指数、基金与 ETF · 修订于 2026-11-28

把选股和日常管理交给基金，持续发生的管理费与运营开支会汇总成年度总费用率，直接从基金资产里扣除并反映在净值中，账户里不会出现单独扣款。VOO 年度总费用率 0.03%（10,000 美元每年约 3 美元），CGDV 为 0.33%（约 33 美元），CHAT 为 0.75%（约 75 美元）（分别取自 2026 年 4 月 28 日、8 月 1 日与 8 月 27 日产品文件；VOO 含管理费 0.02% 与其他费用 0.01%，CGDV 与 CHAT 全部为管理费；实际扣费金额随基金净值上下变动）。[^fee-rules]，[^voo-prospectus]，[^cgdv]，[^chat-fee] 被扣掉的资金无法继续滚存，时间一拉长，微小的费率差会滚出数千美元的差距：

与年度费用率 0.03% 相比，少留下的金额

0.33% 0.75%

本金 10,000 美元、费用前年收益 6% 时，年度费用率 0.33% 和 0.75% 与 0.03% 相比：第 5 年分别少 199 和 474 美元；第 10 年分别少 529 和 1,245 美元；第 15 年分别少 1,052 和 2,451 美元；第 20 年分别少 1,860 和 4,291 美元。

20 年后，三档费用率分别留下 31,879、30,020 和 27,588 美元。

**本金 10,000 美元，三档采用同样的费用前年收益 6%，每年末按资产扣除相应比例，金额单位为美元，不代表三只实际基金的业绩。[查看计算数据](https://ou-liu-red-sugar.github.io/notebook/index-funds/calculations.csv) · [费表摘录](https://ou-liu-red-sugar.github.io/notebook/index-funds/fund-fee-extracts.md) · [计算方法](https://ou-liu-red-sugar.github.io/notebook/index-funds/model.py)。**

因为基金公布的净值回报已经扣过持续费用，比较历史业绩时不要再重复减去一次费率；对比主动基金，关键看扣除费用后的结果是否值得这笔额外支出（文中三只产品所核费用表均无当期减免使净费率低于总费率；其他产品若列有费率减免，需留意净费率及到期日。上图按 6% 费用前年收益、年末扣费 \(10000[(1+0.06)(1-f)]^{20}\) 测算，不计税费与销售费；实际基金通常按日计提）。[^voo-sheet]

除持有期间的持续费用外，买入和退出两个节点也可能扣费，完整持有一轮的成本结构如下：[^aivsx]

一段完整持有过程中的收费

以传统投顾渠道 AIVSX Class A 最高前端费作对比

买入时，部分传统渠道场外份额收取销售费用，ETF 主要面临买卖价差（主流美股券商多零佣金，部分市场另有低佣或印花税）；持有时，基金承担年度持续费用，渠道还可能另收账户或投顾费用；卖出或赎回时，可能有赎回费或后端销售费，ETF 同样主要是买卖价差及部分市场低佣或印花税。AIVSX Class A 例：投入 10,000 美元，按最高前端销售费 5.75% 先付 575 美元，买入份额的资金为 9,425 美元；持有期间每年持续费用 0.55%，从基金资产中扣除；该份额属于前端收费 Class A，常规赎回不另收后端销售费，具体按份额条款与销售安排确定。

一次性销售费直接削减起投本金，年度持续费则每年按资产比例滚扣，两者发生时点与分母不同，不能简单相加；同一只基金在不同份额类别和销售渠道下的成本也可能相差很大（The Investment Company of America Class A（AIVSX）年度持续费用 0.55% 含 0.23% 管理费、0.08% 其他费用和 0.24% 持续销售服务费 12b-1，取自产品页标注的 2026 年 3 月 1 日招募书；5.75% 为最高前端销售费，具体折扣、豁免及合并账户资格依销售安排确定，不能与 0.55% 相加称作每年 6.30%）。 上述 5.75% 属于传统投顾或银行代销份额（Class A）的最高标牌前端费，并非如今自助投资的常态：个人直接购买无销售费（No-Load）指数基金（如 Vanguard 自家共同基金不收前后端销售费，国内三方平台申购费也常打折至约 0.1%–0.15%）或零佣金场内 ETF 已非常普遍，只需重点盯住年度持续费率与场内买卖价差即可。[^vanguard-fees]，[^fee-rules]

真正下单买入 VOO 时，屏幕报价怎样变成实际成交价、买卖价差又从何而来，下一篇[《报价、订单与实际成交》](https://ou-liu-red-sugar.github.io/zh/notebook/quotes-orders-execution/)接着展开。

[^fee-rules]: SEC Investor.gov，[Mutual Fund and ETF Fees and Expenses](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/mutual-fund-and-etf-fees-and-expenses-investor-bulletin)，2025-07-23，持续费用、销售费用、基金资产扣费及费率表外的交易和中介成本。

[^voo-prospectus]: Vanguard，[VOO Summary Prospectus](https://www.sec.gov/Archives/edgar/data/36405/000003640526000183/f44783d1.htm)，2026-04-28，投资目标、策略和费用表：管理 0.02%、其他 0.01%、合计 0.03%。

[^cgdv]: Capital Group，[CGDV Summary Prospectus](https://www.sec.gov/Archives/edgar/data/1870128/000005193126000736/cgdv497k.htm)，2026-08-01，投资目标、主动持仓与 0.33% 总费用率；[CGDV 产品资料](https://www.capitalgroup.com/advisor/investments/exchange-traded-funds/details/cgdv)，主要业绩比较基准为 S&P 500。

[^chat-fee]: Roundhill，[CHAT Prospectus](https://www.sec.gov/Archives/edgar/data/1924868/000199937126018651/chat-485bpos_082526.htm)，2026-08-27，管理费及年度总费用率均为 0.75%。

[^voo-sheet]: Vanguard，[VOO 官方季度资料](https://fund-docs.vanguard.com/F0968.pdf)，2026-06-30，第 2 页持仓公司与行业分布。前十大公司合计 37.9% 采用源表合计。图表输入和设定计算见[本篇数据](https://ou-liu-red-sugar.github.io/notebook/index-funds/inputs.json)与[计算结果](https://ou-liu-red-sugar.github.io/notebook/index-funds/calculations.csv)。

[^aivsx]: Capital Group，[AIVSX 产品与费用表](https://www.capitalgroup.com/individual/investments/mutual-funds/details/ica-a)，产品页标注最近招募书日期为 2026-03-01，费用数据取自该页；[Class A 销售费及折扣](https://www.capitalgroup.com/individual/investments/share-class-information/reducing-sales-charges.html)。最高前端费 5.75%，持续总费用 0.55%，适用收费依销售安排和资格确定。

[^vanguard-fees]: Vanguard，[共同基金费用与最低投资额](https://investor.vanguard.com/investment-products/mutual-funds/fees)，不收前后端销售负担，持续费用及部分买入/赎回费用另列，2026-09-27 查阅。

---

[原文位置](https://ou-liu-red-sugar.github.io/zh/notebook/indices-funds-etfs/#nb-v01-fees) · [本篇全文](https://ou-liu-red-sugar.github.io/llms/zh/notebook/indices-funds-etfs.md) · [资料与口径](https://ou-liu-red-sugar.github.io/agent/zh/indices-funds-etfs.md)

<!-- Generated from published notebook Markdown. -->
