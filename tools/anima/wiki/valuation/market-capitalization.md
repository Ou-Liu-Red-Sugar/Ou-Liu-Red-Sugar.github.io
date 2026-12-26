+++
order = 21
catalog_order = 535
related = ["enterprise-value", "price-earnings-ratio", "common-stock", "enterprise-value-bridge"]
aliases = ["股票市值", "Market cap", "市值"]
keywords = ["自由流通市值", "可投资权重因子", "IWF", "float-adjusted market capitalization"]
passages = [
  { url = "/zh/notebook/stocks-company-price/#nb-s01-price", order = 296 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/stocks-company-price/"
zh = "NB-S01 · 股票、公司与股价"
en = "NB-S01 · Stocks, Companies and Share Prices"

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Market Capitalization"
url = "https://www.investor.gov/introduction-investing/investing-basics/glossary/market-capitalization"
lang = "en"
locators = [
  { locator = "Investor.gov glossary" },
]

[[references]]
author = "Berkshire Hathaway"
title = "Comparative Rights and Relative Prices of Berkshire Class A and Class B Stock"
url = "https://www.berkshirehathaway.com/compab.pdf"
lang = "en"
locators = [
  { page = 1, locator = "Conversion rights and relative prices" },
]

[[references]]
author = "标普道琼斯指数"
title = "标普流通量调整编制方法，2026 年 9 月"
url = "https://www.spglobal.com/spdji/zh/documents/index-policies/methodology-sp-float-adjustment-chinese.pdf"
lang = "zh"
locators = [
  { page = 7, locator = "可投资权重因子的计算" },
]

[[references]]
author = "S&P Dow Jones Indices"
title = "S&P Float Adjustment Methodology, September 2026"
url = "https://www.spglobal.com/spdji/en/documents/index-policies/methodology-sp-float-adjustment.pdf"
lang = "en"
locators = [
  { page = 4, locator = "Float Adjustment Rules" },
  { page = 7, locator = "Calculation of Investable Weight Factors" },
]

[[references]]
author = "S&P Dow Jones Indices"
title = "The S&P 500 and The Dow"
url = "https://www.spglobal.com/spdji/en/research-insights/index-literacy/the-sp-500-and-the-dow/"
lang = "en"
locators = [
  { locator = "Weighting" },
]

[[references]]
author = "Microsoft"
title = "Form 8-K, October 13, 2023"
url = "https://www.sec.gov/Archives/edgar/data/789019/000119312523255762/d537928d8k.htm"
lang = "en"
locators = [
  { locator = "Item 2.01, merger consideration and equity awards" },
]
+++

# 总市值

同一天收盘时，甲公司每股 400 美元，乙公司每股 50 美元。甲的股价是乙的 8 倍，哪家公司的普通股合起来更值钱？要比较两家公司的**总市值**，还得知道各有多少股发行在外。

## 定义

一家公司的**总市值**是某一时点该公司全部发行在外的[[common-stock|普通股]]的市场价值。若公司只有一类普通股，记每股市价为 $P$，发行在外的股数为 $N$，则总市值为 $M=PN$。

若有 $m$ 类普通股，记同一时点第 $k$ 类普通股的每股市价为 $P_k$，发行在外的股数为 $N_k$。将各类股价折成同一货币后，总市值为
$$
M=\sum_{k=1}^m P_kN_k.
$$

创始人、母公司或政府长期持有的普通股也计入发行在外的股数。公司[[share-repurchase|回购]]后留作库存股的股份不计入。

## 例子

假设甲、乙都只发行了一类普通股。收盘时，甲有 2,500 万股发行在外，乙有 40 亿股。股数以亿股计，算出的总市值以亿美元计。
$$
\begin{aligned}
M_\text{甲}&=400\times 0.25=100,\\
M_\text{乙}&=50\times40=2{,}000.
\end{aligned}
$$
乙的股价只有甲的八分之一，股数却是甲的 160 倍，所以乙的总市值是甲的 20 倍，达到 2,000 亿美元。

**多类普通股.** Berkshire Hathaway 的 A 类股（`BRK.A`）和 B 类股（`BRK.B`）各有报价。按两类股各自当天的收盘价计算，公司的总市值为
$$
M=P_A N_A+P_B N_B.
$$

每股 A 类股都可以换成 1,500 股 B 类股。如果把全部 A 类股折算成 B 类股，再统一按 B 类股当天的收盘价计价，估算出的总市值为
$$
\widehat M=P_B(1{,}500N_A+N_B).
$$
两种算法的差额为
$$
M-\widehat M=N_A(P_A-1{,}500P_B).
$$
有 A 类股发行在外时，两种算法得出相同结果的条件是 $P_A=1{,}500P_B$。由于 B 类股不能反过来换成 A 类股，1,500 股 B 类股的合计市价可能低于一股 A 类股的市价。这时，按 B 类股的价格折算就会低估总市值。

如果另一家公司有一类普通股没有单独报价，但能按固定比例换成上市普通股，就可以用上市普通股的市价来估算这一类的价值。估算时要注明转换比例，并说明所用的定价假设，即两类股按该比例折算后等值。

## 性质

**股数的日期.** 今天能查到的最新股数，可能来自上个季度的报告。若此后公司增发或回购过股份，就要按截至报价日已知的变动调整股数。若仍无法确定报价日的股数，可用调整后的股数估算，并分别注明股数和报价的日期。

**自由流通市值.** 假设甲公司的一位战略股东持有 1,000 万股。这些股份计入甲的总市值，计算甲在指数中的权重时也都要算进去吗？

S&P 500 按自由流通市值加权。假设按标普的规则，甲的 2,500 万股中只有这 1,000 万股不计入自由流通股。这里的可投资权重因子（IWF）表示自由流通股占发行在外股数的比例。下式中股数以万股计，甲的 IWF 为
$$
\mathrm{IWF}=\frac{2{,}500-1{,}000}{2{,}500}=0.60.
$$
甲的总市值仍是 100 亿美元，自由流通市值为 $100\times0.60=60$ 亿美元。

**实际成交价.** 计算甲的总市值时，全部股票都按每股 400 美元的收盘价计价。若这位战略股东想立即卖出手里的 1,000 万股，这个价位未必有足够的买单，成交均价就可能低于 400 美元。

收购整家公司时，收购协议会约定普通股股东能拿到多少对价，以及如何处理股票期权。2023 年 Microsoft（`MSFT`）收购 Activision Blizzard（原代码 `ATVI`）时，股东每持有一股符合协议条件的普通股，就获得 95 美元。已归属的期权按每股 95 美元超出行权价的部分结算，尚未归属的期权则原则上由 Microsoft 承接。

## 关联

从总市值推算合并经营业务的[[enterprise-value|企业价值]]，要加上有息债务、优先股和非控股权益等，再扣除超额现金等非经营资产。各项如何加减，见[[enterprise-value-bridge|企业价值与权益桥接]]。

用总市值计算[[price-earnings-ratio|市盈率]]和[[price-book-ratio|市净率]]时，分母分别取归属于母公司普通股股东的净利润和账面权益。

# market capitalization

At the close of trading, Company A's shares are priced at USD 400 each and Company B's at USD 50. A's share price is eight times B's. Which company's common shares are worth more in total? To compare their **market capitalizations**, we also need to know how many shares each has outstanding.

## Definition

**Market capitalization** is the market value of all outstanding shares of a company's [[common-stock|common stock]] at a given time. For a single class of common stock, market cap is $M=PN$, where $P$ is the price per share and $N$ the number of shares outstanding.

For $m$ classes, let $P_k$ and $N_k$ be the price per share and number of shares outstanding for class $k$ at that same time. With all prices expressed in the same currency, market cap is
$$
M=\sum_{k=1}^m P_kN_k.
$$

Shares held by founders, parent companies or governments count as outstanding, even if those holders rarely trade. Shares the company has [[share-repurchase|repurchased]] and holds in treasury do not.

## Examples

Suppose A and B each have one class of common stock. At the close, A has 25 million shares outstanding and B has 4 billion. With share counts in millions, the market capitalizations in millions of US dollars are
$$
\begin{aligned}
M_A&=400\times25=10{,}000,\\
M_B&=50\times4{,}000=200{,}000.
\end{aligned}
$$
B has 160 times as many shares as A. Even at one-eighth the price per share, B has a market cap of USD 200 billion, 20 times A's.

**Multiple share classes.** Berkshire Hathaway's Class A (`BRK.A`) and Class B (`BRK.B`) shares trade separately. Using each class's closing price on the same day gives a market cap of
$$
M=P_A N_A+P_B N_B.
$$

Each Class A share can be converted into 1,500 Class B shares. If we express the entire share count in Class B equivalents and use the Class B closing price, we get the estimate
$$
\widehat M=P_B(1{,}500N_A+N_B).
$$
The difference is
$$
M-\widehat M=N_A(P_A-1{,}500P_B).
$$
As long as some Class A shares are outstanding, the two figures agree only if $P_A=1{,}500P_B$. Holders cannot convert Class B shares back into Class A shares, so 1,500 Class B shares can be worth less on the market than one Class A share. In that case, using the Class B price throughout understates market cap.

This approach is useful when one class has no quoted price but converts into a listed class at a fixed ratio. An estimate based on the listed share price should state the conversion ratio and the assumption that each unquoted share is worth as much as the listed shares into which it can be converted.

## Properties

**Share count dates.** The latest available share count may come from last quarter's report. Adjust it for any known share issues and repurchases between the date of that count and the pricing date. If the exact count on the pricing date is still unavailable, use the adjusted count, give both dates and label the result as an estimate.

**Float-adjusted market capitalization.** Suppose a strategic shareholder owns 10 million shares of Company A. Those shares count toward its market cap. Would an index count them too?

The S&P 500 weights stocks by float-adjusted market capitalization. Assume S&P's rules exclude only this block from A's float. The investable weight factor (IWF) gives the fraction of outstanding shares counted as float. With share counts in millions, A's IWF is
$$
\mathrm{IWF}=\frac{25-10}{25}=0.60.
$$
A's full market cap is still USD 10 billion. Applying the IWF gives a float-adjusted market cap of USD 6 billion ($10\times0.60=6$).

**Transaction prices.** A's market cap values every share at the closing price of USD 400. If the strategic shareholder tried to sell all 10 million shares immediately, there might be too few buy orders at that price. The average sale price could fall below USD 400.

In a takeover, the acquisition agreement specifies what common shareholders receive and how stock options are treated. When Microsoft (`MSFT`) acquired Activision Blizzard (formerly `ATVI`) in 2023, shareholders received USD 95 for each eligible common share. Holders of vested options received the excess, if any, of USD 95 over the strike price per share. Microsoft generally assumed unvested options.

## Connections

To estimate [[enterprise-value|enterprise value]] for consolidated operations from market cap, add interest-bearing debt, preferred stock and noncontrolling interests, then subtract excess cash and other nonoperating assets. See the [[enterprise-value-bridge|enterprise-to-equity value bridge]] for further adjustments.

When calculating [[price-earnings-ratio|P/E]] or [[price-book-ratio|P/B]] from market cap, use earnings or book equity attributable to the parent's common shareholders, respectively.
