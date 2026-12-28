+++
order = 16
catalog_order = 548
related = ["market-capitalization", "common-stock", "share-dilution", "earnings-per-share"]
aliases = ["拆股", "拆细股份", "正向拆股", "forward split"]
keywords = ["合股", "反向拆股", "reverse stock split", "share consolidation"]
passages = [
  { url = "/zh/notebook/stocks-company-price/#nb-s01-splits", order = 298 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/stocks-company-price/"
zh = "NB-S01 · 股票、公司与股价"
en = "NB-S01 · Stocks, Companies and Share Prices"

[[references]]
author = "FINRA"
title = "Corporate Actions by Public Companies—What You Should Know"
url = "https://syndication.finra.org/content/corporate-actions-public-companies-what-you-should-know"
lang = "en"
locators = [{ locator = "§ 2, Stock Splits" }]

[[references]]
author = "General Electric Company"
title = "GE Reverse Stock Split Frequently Asked Questions, September 21, 2021"
url = "https://www.ge.com/sites/default/files/GE_Reverse_Stock_Split_FAQs.pdf"
lang = "en"
locators = [{ locator = "p. 1, effective date and split-adjusted trading", page = 1 }, { locator = "p. 2, registered and beneficial shareholders", page = 2 }]

[[references]]
author = "NVIDIA Corporation"
title = "Fiscal 2025 Form 10-K"
url = "https://www.sec.gov/Archives/edgar/data/1045810/000104581025000023/nvda-20250126.htm"
lang = "en"
locators = [{ locator = "Item 5, Stock Split" }, { locator = "Note 1, Stock Split" }]

[[references]]
author = "S&P Dow Jones Indices"
title = "Icons: The S&P 500 and The Dow"
url = "https://www.spglobal.com/spdji/en/research-insights/index-literacy/the-sp-500-and-the-dow/"
lang = "en"
locators = [{ locator = "Weighting" }]

[[references]]
author = "S&P Dow Jones Indices"
title = "Index Mathematics Methodology"
url = "https://www.spglobal.com/spdji/en/documents/methodologies/methodology-index-math.pdf"
lang = "en"
locators = [{ locator = "p. 4, capitalization weighting", page = 5 }, { locator = "p. 15, Price Weighted Indices", page = 16 }]

[[references]]
author = "Options Clearing Corporation"
title = "Information Memo 54623, NVIDIA Corporation – 10 For 1 Stock Split"
url = "https://infomemo.theocc.com/infomemos?number=54623"
lang = "en"
locators = [{ locator = "Contract Adjustment, effective June 10, 2024", page = 1 }, { locator = "Strike price adjustment from 1,200 to 120", page = 8 }]

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Exchange Act Release No. 34-102245, January 17, 2025"
url = "https://www.sec.gov/files/rules/sro/nasdaq/2025/34-102245.pdf"
lang = "en"
locators = [{ locator = "Nasdaq Rule 5810(c)(3)(A), nn. 9–10", page = 2 }]

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Exchange Act Release No. 34-102201, January 15, 2025"
url = "https://www.sec.gov/files/rules/sro/nyse/2025/34-102201.pdf"
lang = "en"
locators = [{ locator = "NYSE Listed Company Manual § 802.01C, Price Criteria", page = 2 }, { locator = "Regaining compliance following shareholder approval", page = 4 }]

[[references]]
author = "Internal Revenue Service"
title = "Stocks (options, splits, traders)"
url = "https://www.irs.gov/faqs/capital-gains-losses-and-sale-of-home/stocks-options-splits-traders"
lang = "en"
locators = [{ locator = "Stock splits and allocation of basis to separate lots" }]

[[references]]
author = "NVIDIA Corporation"
title = "Amendment to Restated Certificate of Incorporation, June 7, 2024"
url = "https://www.sec.gov/Archives/edgar/data/1045810/000104581024000144/bodapproved-projectsundaex.htm"
lang = "en"
locators = [{ locator = "Form 8-K, Exhibit 3.1, Third, Article IV.A" }]
+++

# 股票拆分

一家公司把每股普通股拆成 10 股。你原来持有 100 股，拆股后就有 1,000 股。公司发行在外的普通股也增至原来的 10 倍，所以你的持股比例没变。既然现在的 10 股才相当于原来的 1 股，拆股当天的涨跌又该怎么算？

## 定义

::: definition [股票拆分] {#def-split}
**股票拆分**（拆股）指公司按统一比例将某一类别的股份拆成较多的同类股份，股东无须追加出资。记每股旧股折合的新股数为 $k$，拆股时 $k>1$。
:::

::: definition [并股] {#def-reverse-split}
**并股**（合股、反向拆股）指公司按统一比例将某一类别的股份合并成较少的同类股份。记每股旧股折合的新股数为 $k$，并股时 $0<k<1$。
:::

## 例子

**拆股当天的涨跌幅.**

假设一拆十前的最后一个交易日收盘价为每股 120 美元。按拆股后的股数折算，前收盘价就是每股 $120/10=12$ 美元。这是衡量涨跌的基准，实际开盘价还要看当时的买卖订单。

若拆股后首个交易日收在每股 12.60 美元，无论比较每股新股的价格，还是比较你手里全部股票的市值，算出的涨幅都相同。

$$
\frac{12.60}{12}-1
=\frac{1{,}000\times12.60}{100\times120}-1
=5\%.
$$

## 性质

**持股比例与每股数据.**

设公司只有一类[[common-stock|普通股]]，发行在外的普通股共 $N$ 股，其中你持有 $n$ 股。只要所有股东的股数都严格按比例换算，拆股或并股就不会[[share-dilution|稀释]]你的持股比例。

$$
\frac{kn}{kN}=\frac{n}{N}.
$$

并股时，换算后不足一整股的部分有时会折成现金。General Electric（`GE`）于 2021 年 7 月 30 日完成八合一并股，8 月 2 日起以合并后的股份为单位交易。

在 GE 举的例子里，一位登记股东原持有 85 股，折合 $85/8=10+\tfrac{5}{8}$ 股。按并股方案，他得到 10 股，余下的 $\tfrac{5}{8}$ 股折成现金。这样一来，持股比例就可能改变。若由券商代持，零股的处理方式可能不同。

**历年的每股数据.** 比较不同年度的每股收益（EPS）时，要用相同的股份单位。假设一家公司在拆股前的一个完整财年里每股赚了 6 美元。一拆十后重算这一年，利润不变，加权平均在外股数增至原来的 10 倍，每股收益就成了 $6/10=0.60$ 美元。历年的每股股息也可按同一比例折算，股东当时收到的总额不变。

有些报表已经做过这一步。NVIDIA（`NVDA`）在 2024 年 6 月一拆十，2025 财年的 10-K 已追溯调整以前年度的每股数据。用这份年报逐年比较时，无须再把拆股前年度的每股收益除以 10。

## 关联

**拆股对指数权重的影响.**

以折算后的前收盘价计算，拆股增加的股数恰好抵消了每股价格的下降，股票的[[market-capitalization|总市值]]不变。S&P 500 按自由流通市值加权。只考虑这次拆股，若自由流通比例也不变，这只股票在指数中的权重就不变。

Dow Jones 工业平均指数（DJIA）按股价加权，相当于每只成分股都取一股。假设按这种方法编制一个只有 A、B 两只股票的指数，两只股票原来每股都是 100 美元。A 一拆十后，指数仍然只取一股 A，相当于原来的十分之一股。

![按股价加权，股票 A 和 B 原本各占一半。A 一拆十后价格折为 10 美元，权重降至约 9.09%，B 升至约 90.91%。](#fig-price-weight)
*两条横带各代表指数的全部权重。比较时只考虑 A 的拆股，两只股票的市值都没变。*

拆股前后，怎样让指数点位接得上？设拆股前的指数除数为 $d$。把除数调到原来的 $110/200$，按图中价格算出的指数点位就相同。

$$
\frac{100+100}{d}=\frac{10+100}{(110/200)d}.
$$

不过，调整除数并不能恢复 A 原来的权重。从图中两组价格分别出发，假设 A 上涨 $1\%$、B 不动。按拆股前的权重，指数上涨 $50\%\times1\%=0.50\%$。按拆股后的权重，指数只上涨 $(10/110)\times1\%\approx0.091\%$。

## 补充

### 股票期权的调整

按美国期权清算公司（OCC）第 54623 号通知，2024 年 6 月 10 日起，原来持有 1 张 `NVDA` 标准[[call-option|看涨期权]]的投资者改持 10 张，每张仍可买入 100 股。原行权价为每股 1,200 美元的合约，调整后行权价为每股 120 美元。全部行权所需的款项（美元）不变。

$$
\begin{aligned}
1\times100\times1{,}200&=120{,}000,\\
10\times100\times120&=120{,}000.
\end{aligned}
$$

### 并股与最低股价要求

假设一只股票每股报价为 0.35 美元。二十合一时，每股旧股折合 $k=1/20=0.05$ 股新股，每股新股的参考价为 $0.35/0.05=7$ 美元。单凭这个折算价还不能判定公司已恢复合规。

以美国证券交易委员会（SEC）2025 年 1 月文件列出的持续上市标准为例，Nasdaq 看收盘买价是否连续 30 个营业日低于 1 美元，纽约证券交易所（NYSE）看连续 30 个交易日的平均收盘价是否低于 1 美元。两者判定的都是何时不达标。要恢复合规，交易所还会考察之后一段时间的市场报价或成交价。

### 计税成本与面值

按美国联邦所得税规则，普通的同比例拆股若不涉及现金分配，股东通常无须就增加的股数当期纳税。若分批买入，每批股票的计税成本总额各自不变。记每股旧股折合的新股数为 $k$，各批股票拆股后的每股计税成本为原来的 $1/k$。

计税成本用于计算股东出售股票时的应税损益。股票面值则由公司章程规定。`NVDA` 这次拆股后的普通股面值为每股 0.001 美元。

# stock split

A company splits each common share into ten. Your 100 shares become 1,000. The total number of shares outstanding also rises tenfold, so your ownership percentage stays the same. If ten new shares represent the same stake as one old share, how do you measure the change in the stock price on the day of the split?

## Definition

::: definition [Stock split] {#def-split}
In a **stock split**, a company divides each share of a given class into a larger number of shares of the same class at a uniform ratio. Shareholders contribute no additional capital. If $k$ is the number of new shares per old share, then $k>1$.
:::

::: definition [Reverse split] {#def-reverse-split}
In a **reverse split** (share consolidation), a company combines shares of a given class into a smaller number of shares of the same class at a uniform ratio. If $k$ is the number of new shares per old share, then $0<k<1$.
:::

## Examples

**Price return on the split date.**

Suppose the stock closes at USD 120 on the last trading day before a 10-for-1 split. The previous close is equivalent to $120/10=12$ dollars per new share. That is the reference price for measuring the return. The actual opening price depends on the buy and sell orders in the market.

If the stock closes at USD 12.60 on the first day of split-adjusted trading, you get the same return whether you compare prices per new share or the market value of your entire holding.

$$
\frac{12.60}{12}-1
=\frac{1{,}000\times12.60}{100\times120}-1
=5\%.
$$

## Properties

**Ownership and per-share figures.**

Suppose you own $n$ of the $N$ shares outstanding in a company with a single class of [[common-stock|common stock]]. A split in either direction causes no [[share-dilution|ownership dilution]] if all holdings scale in proportion.

$$
\frac{kn}{kN}=\frac{n}{N}.
$$

A reverse split can leave a fraction of a share to be settled in cash. General Electric (`GE`) completed a 1-for-8 reverse split on July 30, 2021. Trading on the new basis began on August 2.

In GE’s example, a registered shareholder’s 85 shares correspond to $85/8=10+\tfrac{5}{8}$ new shares. The shareholder receives 10 shares and cash in lieu of the remaining $\tfrac{5}{8}$ of a share. The ownership percentage can therefore change. Brokers may handle fractional shares differently.

**Comparing per-share figures across years.** Suppose a company reported earnings per share (EPS) of USD 6 for a full fiscal year before a 10-for-1 split. On the new basis, earnings for that year are unchanged, but the weighted average number of shares outstanding is ten times as large. EPS for the year becomes $6/10=0.60$ dollars. Historical dividends per share can be adjusted the same way without changing the amount shareholders actually received.

Some reports already reflect the adjustment. NVIDIA (`NVDA`) split its shares 10 for 1 in June 2024. Its fiscal 2025 Form 10-K presents prior years’ per-share figures on the new basis, so you can compare the years directly without dividing earlier EPS figures by ten again.

## Connections

**Index weights after a split.**

At the split-adjusted prior close, the increase in shares outstanding exactly offsets the lower price per share, leaving the stock’s [[market-capitalization|market capitalization]] unchanged. The S&P 500 weights its constituents by float-adjusted market capitalization. If the percentage of shares available for public trading stays the same, the split alone leaves the stock’s weight unchanged.

The Dow Jones Industrial Average (DJIA) weights its components by price, as if it held one share of each stock. Consider a price-weighted index of just two stocks, A and B, both priced at USD 100. After A splits 10 for 1, the index still counts just one share of A, equivalent to a tenth of an old share.

![A and B start with equal weights. After A splits 10 for 1, its price adjusts to USD 10 and its weight falls to about 9.09%. B now accounts for about 90.91%.](#fig-price-weight)
*Each bar represents the full index. The only change is the split in A. Both companies retain their original market capitalizations.*

How can the index level stay the same when A’s price falls from USD 100 to USD 10? Let $d$ be the index divisor before the split. Multiplying it by $110/200$ keeps the index level unchanged at the prices shown.

$$
\frac{100+100}{d}=\frac{10+100}{(110/200)d}.
$$

Adjusting the divisor does not restore A’s original weight. Starting from each set of prices in the chart, suppose A rises $1\%$ and B is unchanged. With the pre-split weights, the index would gain $50\%\times1\%=0.50\%$. With the post-split weights, it would gain only $(10/110)\times1\%\approx0.091\%$.

## Supplements

### Adjustments to stock options

Under Options Clearing Corporation (OCC) Information Memo 54623, each standard `NVDA` [[call-option|call option]] became ten contracts on June 10, 2024. Each contract still covered 100 shares. A strike of USD 1,200 per share fell to USD 120. The total amount in US dollars needed to exercise all the calls stayed the same.

$$
\begin{aligned}
1\times100\times1{,}200&=120{,}000,\\
10\times100\times120&=120{,}000.
\end{aligned}
$$

### Reverse splits and minimum prices

Suppose a stock is quoted at USD 0.35 per share. In a 1-for-20 reverse split, the number of new shares per old share is $k=1/20=0.05$. The reference price is $0.35/0.05=7$ dollars per new share. That price alone does not establish that the company has regained compliance.

Under the continued listing standards described in January 2025 SEC orders, Nasdaq looked for a closing bid below USD 1 on each of 30 consecutive business days. The NYSE looked for an average closing price below USD 1 over 30 consecutive trading days. These tests establish when a deficiency arises. To assess a return to compliance, the exchanges also consider bids or closing prices over a subsequent period.

### Tax basis and par value

Under U.S. federal income tax rules, an ordinary pro rata split with no cash distribution generally creates no current tax liability. Each tax lot retains its total basis. If each old share becomes $k$ new shares, the basis per share in each lot falls to $1/k$ of its previous amount.

Tax basis helps determine a shareholder’s gain or loss on a sale. The corporate charter sets par value. After the split, `NVDA` common stock had a par value of USD 0.001 per share.

# 图源 / Figure sources

```tikz fig-price-weight zh
\begin{tikzpicture}[every node/.style={font=\footnotesize,inner sep=0pt}]
\definecolor{firmA}{HTML}{006353}
\definecolor{firmB}{HTML}{CFE1EA}
\node[anchor=west] at (0,2.94) {拆股前};
\node[anchor=east] at (6.6,2.94) {每股价格（美元）\quad $100+100$};
\fill[firmA] (0,1.99) rectangle (3.3,2.63);
\fill[firmB] (3.3,1.99) rectangle (6.6,2.63);
\node[white] at (1.65,2.31) {A\quad $50\%$};
\node at (4.95,2.31) {B\quad $50\%$};
\node[anchor=west] at (0,1.29) {股票 A 一拆十后};
\node[anchor=east] at (6.6,1.29) {$10+100$};
\fill[firmA] (0,.34) rectangle (.6,.98);
\fill[firmB] (.6,.34) rectangle (6.6,.98);
\node[white] at (.3,.66) {A};
\node at (3.6,.66) {B\quad $90.91\%$};
\draw[firmA] (.3,.34) -- (.3,.06) -- (.69,.06);
\node[anchor=west,text=firmA] at (.78,.06) {$10/(10+100)\approx 9.09\%$};
\end{tikzpicture}
```

```tikz fig-price-weight en
\begin{tikzpicture}[every node/.style={font=\footnotesize,inner sep=0pt}]
\definecolor{firmA}{HTML}{006353}
\definecolor{firmB}{HTML}{CFE1EA}
\node[anchor=west] at (0,2.94) {Before};
\node[anchor=east] at (6.6,2.94) {Prices in USD\quad $100+100$};
\fill[firmA] (0,1.99) rectangle (3.3,2.63);
\fill[firmB] (3.3,1.99) rectangle (6.6,2.63);
\node[white] at (1.65,2.31) {A\quad $50\%$};
\node at (4.95,2.31) {B\quad $50\%$};
\node[anchor=west] at (0,1.29) {After A splits 10 for 1};
\node[anchor=east] at (6.6,1.29) {$10+100$};
\fill[firmA] (0,.34) rectangle (.6,.98);
\fill[firmB] (.6,.34) rectangle (6.6,.98);
\node[white] at (.3,.66) {A};
\node at (3.6,.66) {B\quad $90.91\%$};
\draw[firmA] (.3,.34) -- (.3,.06) -- (.69,.06);
\node[anchor=west,text=firmA] at (.78,.06) {$10/(10+100)\approx 9.09\%$};
\end{tikzpicture}
```
