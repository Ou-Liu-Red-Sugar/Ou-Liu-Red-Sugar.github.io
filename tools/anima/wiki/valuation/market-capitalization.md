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

同一天，甲公司的收盘价为每股 400 美元，乙公司为每股 50 美元。甲的股价是乙的 8 倍。按各自的收盘价算，哪家公司的普通股合起来更值钱？要比较两家公司的**总市值**，还得知道各有多少股发行在外。

## 定义

**总市值**是指在某一时点，公司发行在外的全部[[common-stock|普通股]]的市场价值。若公司只有一类普通股，记每股市价为 $P$，发行在外的股数为 $N$，则总市值为
$$
M=PN.
$$

若有 $m$ 类普通股，记同一时点第 $k$ 类普通股的每股市价为 $P_k$，发行在外的股数为 $N_k$。将各类股价折成同一货币后，总市值为
$$
M=\sum_{k=1}^m P_kN_k.
$$

创始人、母公司或政府长期持有的普通股也计入发行在外的股数。公司[[share-repurchase|回购]]后留作库存股的股份不计入。

## 例子

假设甲、乙都只有一类普通股。当天收盘时，甲有 2,500 万股（0.25 亿股）发行在外，乙有 40 亿股。下式中股数以亿股计，总市值以亿美元计。
$$
\begin{aligned}
M_\text{甲}&=400\times 0.25=100,\\
M_\text{乙}&=50\times40=2{,}000.
\end{aligned}
$$
乙的股价只有甲的八分之一，股数却是甲的 160 倍，所以乙的总市值是甲的 20 倍，达到 2,000 亿美元。

**多类普通股.** 计算总市值时，能把同一家公司的两类普通股折成一类吗？Berkshire Hathaway 的 A 类股（`BRK.A`）和 B 类股（`BRK.B`）各有报价。按两类股票各自当天的收盘价计算，总市值为
$$
M=P_A N_A+P_B N_B.
$$

一股 A 类股可以换成 1,500 股 B 类股。把全部 A 类股按这个比例折算成 B 类股，再统一按 B 类股当天的收盘价估算总市值，得到
$$
\widehat M=P_B(1{,}500N_A+N_B).
$$
两种算法的差额为
$$
M-\widehat M=N_A(P_A-1{,}500P_B).
$$
只要还有 A 类股发行在外，两种算法得出相同结果的条件就是 $P_A=1{,}500P_B$。换股比例固定，为什么两边的市价还可能不同？

Berkshire 只允许把 A 类股换成 B 类股。即使一股 A 类股比 1,500 股 B 类股合起来更贵，投资者也不能买入这 1,500 股 B 类股再换回一股 A 类股。因此，B 类股相对于 A 类股的折价可能持续存在。这时统一按 B 类股的收盘价估算，就会低估总市值。

如果另一家公司有一类普通股没有单独报价，却能按固定比例换成上市普通股，就可以借用上市普通股的市价估算这类股份的价值。这种估算假定转换前后的股份等值。给出估算值时，要注明转换比例和这项假设。

## 性质

**股数的日期.** 公司今天披露的股数可能是上季度末的余额。要算今天的总市值，就得根据上季度末以来实际增发或回购的股数调整这个余额。仅获批准、尚未执行的回购不影响股数。如果期间发生拆股，拆股后的股价要配上拆股后的股数。若仍无法确定报价日的股数，就要注明总市值是估算值，并列明原股数对应的日期、报价日和所作的调整。

**自由流通市值.** 回到甲公司。假设一位战略股东持有甲的 1,000 万股。这些股份计入总市值，计算甲在指数中的权重时也都要算进去吗？

S&P 500 按自由流通市值加权。假设按标普的规则，甲的 2,500 万股中只有这 1,000 万股不计入自由流通股。这里的可投资权重因子（IWF）表示自由流通股占发行在外股数的比例。下式中股数以万股计，市值以亿美元计。
$$
\begin{aligned}
\mathrm{IWF}&=\frac{2{,}500-1{,}000}{2{,}500}=0.60,\\
M_{\text{自由流通}}&=100\times0.60=60.
\end{aligned}
$$

**实际成交价.** 甲的总市值仍是 100 亿美元。总市值比自由流通市值多出的 40 亿美元，正是这位战略股东按收盘价计算的持股市值。如果他想立即卖出全部 1,000 万股，每股 400 美元的价位未必有足够的买单，实际成交均价就可能低于 400 美元。

如果买方收购整家公司，普通股股东每股能拿到多少钱，要看收购协议。2023 年 Microsoft（`MSFT`）收购 Activision Blizzard（原代码 `ATVI`）时，股东每持有一股符合协议条件的普通股，就可获得 95 美元现金。

协议还规定了股票期权的处理办法。已归属的期权在合并生效时注销。设每股行权价为 $K$ 美元，则每股标的股票对应的税前现金对价为 $\max(95-K,0)$ 美元。除协议另有约定外，尚未归属的期权由 `MSFT` 承接，转换为以 `MSFT` 普通股为标的的相应奖励。

## 关联

总市值只计普通股。用它计算[[price-earnings-ratio|市盈率]]和[[price-book-ratio|市净率]]时，分母分别取归属于母公司普通股股东的净利润和账面权益。

若要从总市值推算合并经营业务的[[enterprise-value|企业价值]]，还要加上有息债务、优先股和非控股权益等，再扣除超额现金等非经营资产。各项如何加减，见[[enterprise-value-bridge|企业价值与权益桥接]]。

# market capitalization

Company A's shares close at USD 400 and Company B's at USD 50 on the same day. A's share price is eight times B's, but which company's common shares are worth more in total? To compare their **market capitalizations**, we also need to know how many shares each company has outstanding.

## Definition

**Market capitalization** (market cap) is the market value of a company's outstanding [[common-stock|common stock]] at a given time. If the company has a single class of common stock, let $P$ be its price per share and $N$ the number of shares outstanding. Its market cap is
$$
M=PN.
$$

For $m$ classes, let $P_k$ and $N_k$ be the price per share and number of shares outstanding for class $k$ at that same time. With all prices expressed in the same currency, market cap is
$$
M=\sum_{k=1}^m P_kN_k.
$$

Shares held by founders, parent companies or governments count as outstanding, even if those holders rarely trade. Shares the company has [[share-repurchase|repurchased]] and holds in treasury do not.

## Examples

Suppose A and B each have one class of common stock. At the close, A has 25 million shares outstanding and B has 4 billion. With both share counts in millions, the market caps in millions of US dollars are
$$
\begin{aligned}
M_A&=400\times25=10{,}000,\\
M_B&=50\times4{,}000=200{,}000.
\end{aligned}
$$
B has 160 times as many shares as A. Even at one-eighth the price per share, B has a market cap of USD 200 billion, 20 times A's.

**Multiple share classes.** Can we value two classes of stock using just one of their prices? Berkshire Hathaway's Class A (`BRK.A`) and Class B (`BRK.B`) shares trade separately. Using the closing prices of both classes on the same day gives a market cap of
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
As long as Class A shares are outstanding, the two figures agree exactly when $P_A=1{,}500P_B$. Why might the prices differ despite the fixed conversion ratio?

Berkshire allows conversion only from Class A to Class B. Even if one Class A share costs more than 1,500 Class B shares combined, investors cannot buy those 1,500 shares and convert them into a Class A share. The discount on Class B shares can therefore persist. When it does, the estimate based on the Class B price understates market cap.

This approach is useful when one class has no quoted price but converts into a listed class at a fixed ratio. An estimate based on the listed share price should state the conversion ratio and the assumption that each unquoted share is worth as much as the listed shares into which it can be converted.

## Properties

**Date of the share count.** A company reporting today may give the number of shares outstanding at the end of last quarter. For today's market cap, adjust that count for shares actually issued or repurchased since quarter-end. A buyback authorization alone leaves the share count unchanged. If the stock has split, pair the post-split price with the post-split share count. If the exact count on the pricing date is still unavailable, label the result as an estimate and give the date of the original count, the pricing date and the adjustments made.

**Float-adjusted market capitalization.** Suppose a strategic shareholder owns 10 million shares of Company A. Those shares count toward its market cap. Would an index count them too?

The S&P 500 weights stocks by float-adjusted market capitalization. Suppose that under S&P's rules only this block is excluded from A's float. Here, the investable weight factor (IWF) is the fraction of outstanding shares counted as float. Share counts below are in millions and market caps in billions of US dollars.
$$
\begin{aligned}
\mathrm{IWF}&=\frac{25-10}{25}=0.60,\\
M_{\text{float}}&=10\times0.60=6.
\end{aligned}
$$

**Transaction prices.** Company A's full market cap is still USD 10 billion. The USD 4 billion difference between its full and float-adjusted market caps is the value of the strategic shareholder's stake at the closing price. If the shareholder tried to sell all 10 million shares immediately, buyers might not be willing to take the entire block at USD 400 per share. The average sale price could be lower.

In a merger, the agreement sets out what common shareholders receive. When Microsoft (`MSFT`) acquired Activision Blizzard (formerly `ATVI`) in 2023, shareholders received USD 95 in cash for each eligible common share.

The agreement also specified how to treat stock options. Vested options were canceled when the merger took effect. For a strike price of $K$ US dollars per share, the pretax payout was $\max(95-K,0)$ US dollars per underlying share. With certain exceptions, `MSFT` assumed unvested options and converted them into corresponding awards tied to its own common stock.

## Connections

Market cap covers only common equity. When we use it as the numerator of the [[price-earnings-ratio|price-to-earnings ratio]] (P/E), the denominator is net income attributable to the parent company's common shareholders. For the [[price-book-ratio|price-to-book ratio]] (P/B), the denominator is the book value of their equity.

To estimate [[enterprise-value|enterprise value]] for consolidated operations from market cap, add interest-bearing debt, preferred stock and noncontrolling interests, then subtract excess cash and other nonoperating assets. See the [[enterprise-value-bridge|enterprise-to-equity value bridge]] for further adjustments.
