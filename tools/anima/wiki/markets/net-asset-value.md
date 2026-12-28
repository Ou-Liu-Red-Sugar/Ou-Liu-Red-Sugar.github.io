+++
order = 33
catalog_order = 565
related = ["etf-creation-redemption-and-arbitrage", "expense-ratio", "liquidity", "balance-sheet"]
aliases = ["单位净值", "单位资产净值", "基金净值", "基金资产净值", "net asset value", "NAV per share", "每份净值"]
keywords = ["NAV", "基金净资产", "net assets", "公允价值"]
passages = [
  { url = "/zh/notebook/indices-funds-etfs/#nb-v01-nav", order = 221 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/indices-funds-etfs/"
zh = "NB-V01 · 指数、基金与 ETF"
en = "NB-V01 · Indices, Funds and ETFs"

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Net Asset Value"
url = "https://www.investor.gov/introduction-investing/investing-basics/glossary/net-asset-value"
lang = "en"
locators = [{ locator = "Fund NAV, per share NAV and redemption fees" }]

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "17 CFR § 270.2a-4 · Current net asset value"
url = "https://www.ecfr.gov/current/title-17/chapter-II/part-270/section-270.2a-4"
lang = "en"
locators = [{ locator = "(a)(1)–(6), (b)" }]

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "17 CFR § 270.18f-3 · Multiple class companies"
url = "https://www.ecfr.gov/current/title-17/chapter-II/part-270/section-270.18f-3"
lang = "en"
locators = [{ locator = "(a)(1), (c)(1)" }]

[[references]]
author = "Fidelity Investments"
title = "Q&A: Mutual Fund Distributions"
url = "https://www.fidelity.com/bin-public/060_www_fidelity_com/documents/mutual-funds/year-end-distribution-Q-A.pdf"
lang = "en"
locators = [{ locator = "Q17–18, effect on NAV and total return", page = 7 }, { locator = "Q21, record, ex-dividend and payable dates", page = 8 }]

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Form N-1A"
url = "https://www.sec.gov/about/forms/form-n-1a.pdf"
lang = "en"
locators = [{ locator = "Average Annual Total Return Quotation, instruction 2", page = 63 }]

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "17 CFR § 270.22c-1 · Pricing of redeemable securities"
url = "https://www.ecfr.gov/current/title-17/chapter-II/part-270/section-270.22c-1"
lang = "en"
locators = [{ locator = "(a), (a)(3)" }]

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Good Faith Determinations of Fair Value, Release No. IC-34128"
url = "https://www.sec.gov/files/rules/final/2020/ic-34128.pdf"
lang = "en"
locators = [{ locator = "Impact of fund valuations on shareholders", page = 5 }, { locator = "Foreign securities, notes 76–77", page = 26 }, { locator = "Foreign market closing prices, notes 354–355", page = 93 }]

[[references]]
author = "Financial Accounting Standards Board"
title = "ASU 2011-04 · Fair Value Measurement (Topic 820)"
url = "https://storage.fasb.org/ASU2011-04.pdf"
lang = "en"
locators = [{ locator = "ASC 820-10-35-37 to 37A, fair value hierarchy", page = 224 }]

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "17 CFR § 270.2a-5 · Fair value determination and readily available market quotations"
url = "https://www.ecfr.gov/current/title-17/chapter-II/part-270/section-270.2a-5"
lang = "en"
locators = [{ locator = "(a)(2)(iii), (c), (e)(1)–(2)" }]

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "17 CFR § 270.6c-11 · Exchange-traded funds"
url = "https://www.ecfr.gov/current/title-17/chapter-II/part-270/section-270.6c-11"
lang = "en"
locators = [{ locator = "(a)(1), Market price and Premium or discount" }]

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Publicly Traded Closed-End Funds"
url = "https://www.investor.gov/introduction-investing/investing-basics/investment-products/closed-end-funds/publicly-traded-closed-end-funds"
lang = "en"
locators = [{ locator = "Share repurchases and trading on an exchange" }]
+++

# 基金份额净值

假设你持有某只基金的 1,000 份。这笔持仓对应多少净资产？每份对应的净资产叫作**基金份额净值**。如果这 1,000 份都属于同一类，每份净值为 10 美元，你的持仓就对应 1 万美元。

基金资料中，NAV（net asset value）有时指整只基金的净资产总额，有时指每份净值。两者都可能只标美元，还要看栏目名称。

## 定义

::: definition [基金资产净值] {#def-total-nav}
在估值时点 $t$，以同一币种计量基金的资产总额 $A_t$ 和负债总额 $L_t$。**基金资产净值**（net asset value，NAV）为
$$
B_t=A_t-L_t.
$$
资产包括证券、现金和应收股息等，证券按时点 $t$ 的估值计入。负债包括借款和已计提但尚未支付的费用等。
:::

::: definition [基金份额净值] {#def-nav-per-share}
设基金只有一类份额。在估值时点 $t$，基金的净资产为 $B_t$，流通在外的基金份额总数为 $N_t>0$。**基金份额净值**（NAV per share）为
$$
V_t=\frac{B_t}{N_t}.
$$
若基金有多类份额，计算某一类的每份净值时，$B_t$ 和 $N_t$ 分别取同一时点归属于该类的净资产和该类流通在外的份额数。
:::

## 例子

**费用与现金分配.**

沿用《指数、基金与 ETF》里的例子。基金有 101 万美元资产、1 万美元负债，发行在外的 10 万份都属于同一类。以美元计，
$$
\begin{aligned}
B&=1{,}010{,}000-10{,}000=1{,}000{,}000,\\
V&=\frac{1{,}000{,}000}{100{,}000}=10.
\end{aligned}
$$
你持有的 1,000 份占总份额的 1%，对应这 100 万美元净资产中的 1 万美元。

**管理费.** 假设这 1 万美元负债全是已计提的管理费。基金计提管理费时就已确认这笔负债。在其他条件不变的情况下，每份净值随之减少 $10{,}000/100{,}000=0.10$ 美元。付款时，现金和应付管理费各减少 1 万美元，净资产仍是 100 万美元，净值不会再降一次。

管理费只是基金运营费用的一项。要看一段时期内各项运营费用合计占平均净资产的比例，可以查[[expense-ratio|基金费用率]]。

**现金分配.** 假设基金每份分配 0.20 美元。你持有的 1,000 份都符合分配条件，你选择领取现金。其他条件不变，除息日每份净值从 10 美元降到 9.80 美元。你仍持有 1,000 份，另有 200 美元现金待领。持仓价值和应收现金合计为
$$
1{,}000\times9.80+200=10{,}000\quad\text{（美元）}.
$$
单看每份净值，跌幅是 2%。算上应收现金，不计税费，这次除息本身带来的总回报率为零。

若要比较较长时期的回报，还要看分到的钱如何处理。美国共同基金按美国证券交易委员会（SEC）的 N-1A 表披露税前年均复合总回报率时，假定各次分配都按招募说明书规定的价格再投资。再投资时若收取销售费，也计入这一价格。

## 性质

**赎回款与余下份额的净值.**

把份额交还给基金，能按刚看到的净值拿钱吗？以美国普通开放式共同基金为例，基金或获授权的机构收到有效赎回申请后，下一次计算出的每份净值通常才是赎回定价的依据。你下单时，一般还不知道这次净值。若有赎回费，还要从赎回款中扣除。

这次估值也会影响继续持有基金的人。假设另一只基金只有一类份额，共 10 万份，上次公布的每份净值为 10 美元。到本次估值时，基金持有的证券跌了价，净资产已降至 90 万美元，每份只值 9 美元。

若基金误用上次的净值支付赎回款，余下每份会损失多少？图中两种情形都假设投资者赎回 2 万份，基金有足够的现金付款，不计税费和交易成本。

![赎回前净资产 90 万美元，赎回 2 万份。按每份 9 美元付出 18 万美元，余下 8 万份对应 72 万美元，每份 9 美元。按每份 10 美元付出 20 万美元，余下 8 万份只对应 70 万美元，每份 8.75 美元。](#fig-redemption)
*两种情形下，基金都从跌价后的 90 万美元中支付赎回款。右侧显示误用旧净值付款的结果。*

按旧净值赎回的人每份多拿 1 美元，留给余下 8 万份的净资产就少了 2 万美元。余下每份的额外损失为
$$
\frac{20{,}000\times(10-9)}{80{,}000}=0.25\quad\text{（美元）}.
$$
每份净值从 10 美元跌到 9 美元，原因是基金持有的证券跌了价。从 9 美元再降到 8.75 美元，才是多付赎回款造成的损失。

## 关联

**场内价格与净值.**

交易所交易基金（ETF）和上市封闭式基金的份额都可以在场内买卖。你卖出份额时，买方按成交价付款。记同一时点、同一币种下的每份市价为 $P$，每份净值为 $V>0$，则[[etf-creation-redemption-and-arbitrage|折溢价率]]为
$$
d=\frac{P-V}{V}.
$$
正值表示溢价，负值表示折价。

**跨时区交易.** 假设一只持有日本股票的开放式 ETF 按美国《1940 年投资公司法》注册，适用 SEC 规则 6c-11。它在纽约收盘时计算每份净值，并以同一时点基金份额的官方收盘价计算折溢价率。

假设汇率不变，按东京收盘价折算，每份对应 100 美元的净资产。东京收盘后传来利好消息，ETF 在纽约的官方收盘价为 102.50 美元，比按东京收盘价算出的净值高 2.5%。基金披露的溢价率也是 2.5% 吗？

仅凭时差，还不能断定东京收盘价已不可靠。如果这则消息涉及的重大事件很可能已改变相关证券的价值，原报价就不再可靠。此时基金不能再沿用东京收盘价，须另行确定这些证券的公允价值。若重估后纽约收盘时的每份净值为 102 美元，溢价率就是
$$
\frac{102.50-102}{102}\approx0.49\%.
$$
盘中能否利用价差做[[etf-creation-redemption-and-arbitrage|申赎套利]]，还得看当时一篮子证券和 ETF 份额各自能以什么价格成交。

**上市封闭式基金.** 即使市价和净值可以直接比较，持有人也未必能按净值赎回。例如一只美国上市封闭式基金每份净值为 20 美元，同一时点的市价为 16.80 美元，折溢价率为
$$
\frac{16.80-20}{20}=-16\%.
$$
这类基金通常没有义务随时按净值买回持有人的份额。以 16.80 美元买入，并不能靠赎回锁定这 3.20 美元的差价。

## 补充

### 公允价值的输入值

美国注册基金计算净值时，若某只证券有符合条件的市场报价，就按当前市值计量。按 SEC 规则 2a-5，报价须来自基金在计量日可以进入的活跃市场。它必须是同一只证券的报价，可靠且未经调整。缺少这样的报价时，基金须依规善意确定公允价值。

例如，证券的[[liquidity|流动性]]较差时，基金有时要自行估计影响价格的因素。这些估计和直接采用的市场报价都是估值所用的输入值。

按美国会计准则 ASC 820，先找出对整体计量有重大影响的输入值，其中层次最低的一项决定该项公允价值计量的层次。只要有一项这样的输入值不可观察，计量就归入第三层次（Level 3）。单凭这个分类，无法判断估值是否偏高或是否及时反映了跌价。

# net asset value per share

How much of a fund’s net assets do your 1,000 shares represent? The amount attributable to one share is the **net asset value per share**. If all 1,000 shares belong to the same class and its net asset value is USD 10 per share, your holding represents USD 10,000 in net assets.

In a fund report, NAV (net asset value) can refer to the fund’s total net assets or to the amount per share. Both figures may be quoted in dollars, so check the column heading.

## Definition

::: definition [Net asset value] {#def-total-nav}
Let $A_t$ and $L_t$ be a fund’s total assets and total liabilities measured in the same currency at valuation time $t$. Its **net asset value** (NAV) is
$$
B_t=A_t-L_t.
$$
Assets include securities valued as of $t$, cash and dividends receivable. Liabilities include borrowings and expenses accrued but unpaid.
:::

::: definition [Net asset value per share] {#def-nav-per-share}
For a fund with a single class of shares, let $B_t$ be net assets and $N_t>0$ the number of shares outstanding at the same valuation time $t$. **Net asset value per share** is
$$
V_t=\frac{B_t}{N_t}.
$$
If the fund has several share classes, use the net assets attributable to the class in question for $B_t$ and the number of shares of that class outstanding at the same time for $N_t$.
:::

## Examples

**Fees and cash distributions.**

In the example from Indices, Funds and ETFs, the fund has USD 1,010,000 in assets and USD 10,000 in liabilities. All 100,000 shares outstanding belong to one class. In dollars,
$$
\begin{aligned}
B&=1{,}010{,}000-10{,}000=1{,}000{,}000,\\
V&=\frac{1{,}000{,}000}{100{,}000}=10.
\end{aligned}
$$
Your 1,000 shares account for 1% of the shares outstanding, so they represent USD 10,000 of the fund’s USD 1 million in net assets.

**Management fee.** Suppose the entire USD 10,000 liability is an accrued management fee. All else equal, recognizing the expense and the corresponding liability reduced NAV per share by $10{,}000/100{,}000=0.10$ dollars. When the fund pays the fee, cash and the payable both fall by USD 10,000. Net assets stay at USD 1 million.

The management fee is just one of the fund’s operating expenses. The [[expense-ratio|expense ratio]] measures total operating expenses over a period relative to average net assets.

**Cash distribution.** Suppose the fund distributes USD 0.20 per share. You qualify for the distribution on all 1,000 shares and elect to receive cash. All else equal, NAV per share falls from USD 10 to USD 9.80 on the ex-dividend date. You still own 1,000 shares, and the fund now owes you USD 200. The combined value in dollars is
$$
1{,}000\times9.80+200=10{,}000.
$$
NAV per share has fallen 2%, but the total return from the distribution alone is zero before taxes and fees.

Over longer periods, what you do with the distributions also matters. US mutual funds report average annual total returns before taxes on Form N-1A of the US Securities and Exchange Commission (SEC). The calculation assumes that all distributions are reinvested at the prices specified in the prospectus, including any sales charge on reinvestment.

## Properties

**Redemptions and the shares left outstanding.**

When you redeem shares, can you count on receiving the last published NAV per share? For a conventional US mutual fund, the timing of your request matters. The redemption price is generally based on the next NAV per share calculated after the fund or its authorized agent receives a valid request. You usually do not know that NAV when you place the order. A redemption fee, if any, reduces the proceeds.

The valuation also affects investors who stay in the fund. Suppose another fund has 100,000 shares outstanding, all in one class. Its last published NAV was USD 10 per share. By the next valuation, a decline in the value of its holdings has reduced net assets to USD 900,000, or USD 9 per share.

How much does each remaining share lose if the fund mistakenly pays out at the old NAV? In both cases below, investors redeem 20,000 shares for cash. The fund has enough cash to pay them, and we ignore taxes, fees and transaction costs.

![Out of USD 900,000 in net assets, paying USD 9 on each of 20,000 shares leaves USD 720,000 for 80,000 shares, worth USD 9 each. Paying USD 10 leaves USD 700,000, or USD 8.75 per remaining share.](#fig-redemption)
*Both scenarios start with USD 900,000 in net assets after the decline. In the scenario on the right, the fund pays out at the old NAV by mistake.*

At the old NAV, redeeming investors receive an extra dollar per share. That leaves USD 20,000 less for the remaining 80,000 shares. The additional loss per remaining share, in dollars, is
$$
\frac{20{,}000\times(10-9)}{80{,}000}=0.25.
$$
The decline in the value of the portfolio accounts for the first drop, from USD 10 to USD 9. The overpayment accounts for the second, from USD 9 to USD 8.75.

## Connections

**Market price and NAV.**

When you sell shares of an exchange-traded fund (ETF) or a listed closed-end fund on an exchange, the buyer pays the trade price. Let $P$ be the market price per share and $V>0$ the NAV per share, both measured at the same time in the same currency. The [[etf-creation-redemption-and-arbitrage|premium or discount]] is
$$
d=\frac{P-V}{V}.
$$
A positive value indicates a premium and a negative value a discount.

**Trading across time zones.** Consider an open-end ETF that holds Japanese equities. It is registered under the US Investment Company Act of 1940 and operates under SEC Rule 6c-11. It calculates NAV per share at the New York close and uses the ETF’s official closing price at that time to measure the premium or discount.

Assume the exchange rate stays the same. Valuing the holdings at Tokyo closing prices gives net assets of USD 100 per ETF share. Good news arrives after Tokyo closes. The ETF’s official closing price in New York is USD 102.50, or 2.5% above that valuation. Will the fund report a premium of 2.5%?

Tokyo’s earlier close does not by itself make the closing prices unreliable. If the news concerns a significant event that is likely to have changed the value of the stocks, the fund can no longer rely on those prices. It must determine the fair value of the affected holdings. If the resulting NAV per share at the New York close is USD 102, the premium is
$$
\frac{102.50-102}{102}\approx0.49\%.
$$
Whether an intraday [[etf-creation-redemption-and-arbitrage|arbitrage trade]] is possible also depends on the prices at which the ETF shares and the securities in the basket can actually be traded.

**Listed closed-end funds.** Even if the market price and NAV per share are measured at the same time, shareholders may have no right to redeem at NAV. Suppose shares of a US-listed closed-end fund trade at USD 16.80 when NAV per share is USD 20. Using the sign convention above, we get
$$
\frac{16.80-20}{20}=-16\%.
$$
The fund generally has no obligation to buy back shares on demand at NAV. An investor who buys at USD 16.80 therefore cannot count on redeeming at USD 20 to lock in the USD 3.20 difference.

## Supplements

### Inputs to fair value measurements

When calculating NAV, a US-registered fund uses current market value for securities with readily available market quotations. Under SEC Rule 2a-5, the quote must be for the identical security in an active market the fund can access on the measurement date. It must also be reliable and unadjusted. Without a qualifying quote, the fund must determine fair value in good faith.

When a security is [[liquidity|illiquid]], for example, the fund may have to estimate some of the factors that affect its price. Both those estimates and market quotations can serve as inputs to a fair value measurement.

Under US accounting standard ASC 820, a fair value measurement takes the lowest level of any input significant to the measurement as a whole. If any such input is unobservable, the measurement falls into Level 3. That classification alone cannot tell us whether the valuation is too high or how promptly it reflects a decline in price.

# 图源 / Figure sources

```tikz fig-redemption zh
\begin{tikzpicture}[every node/.style={inner sep=1pt,font=\normalsize},line cap=round]
\definecolor{normal}{HTML}{00634D}
\definecolor{stale}{HTML}{923C20}
\definecolor{muted}{HTML}{384B55}
\node at (4.15,5.87) {赎回前的净资产 90 万美元};
\node[muted] at (4.15,5.32) {10 万份中赎回 2 万份};
\draw[->,normal,thick] (4.15,4.99) -- (4.15,4.77) -- (2,4.77) -- (2,4.36);
\draw[->,stale,thick] (4.15,4.99) -- (4.15,4.77) -- (6.30,4.77) -- (6.30,4.36);
\fill[normal!6,rounded corners=4pt] (0,4.30) rectangle (4,.06);
\fill[stale!6,rounded corners=4pt] (4.3,4.30) rectangle (8.3,.06);
\node[normal] at (2,3.91) {每份付 9 美元};
\node[stale] at (6.30,3.91) {每份付 10 美元};
\node at (2,3.24) {付出 18 万美元};
\node at (6.30,3.24) {付出 20 万美元};
\node at (2,2.59) {剩下 72 万美元};
\node at (6.30,2.59) {剩下 70 万美元};
\draw[normal,->,thick] (2,2.25)--(2,1.78);
\draw[stale,->,thick] (6.30,2.25)--(6.30,1.78);
\node[muted] at (2,1.38) {余下 8 万份};
\node[muted] at (6.30,1.38) {余下 8 万份};
\node[normal] at (2,.60) {每份 9.00 美元};
\node[stale] at (6.30,.60) {每份 8.75 美元};
\end{tikzpicture}
```

```tikz fig-redemption en
\begin{tikzpicture}[every node/.style={inner sep=1pt,font=\normalsize},line cap=round]
\definecolor{normal}{HTML}{00634D}
\definecolor{stale}{HTML}{923C20}
\definecolor{muted}{HTML}{384B55}
\node at (4.15,5.87) {Net assets before redemption, \$900,000};
\node[muted] at (4.15,5.32) {20,000 of 100,000 shares redeemed};
\draw[->,normal,thick] (4.15,4.99) -- (4.15,4.77) -- (2,4.77) -- (2,4.36);
\draw[->,stale,thick] (4.15,4.99) -- (4.15,4.77) -- (6.30,4.77) -- (6.30,4.36);
\fill[normal!6,rounded corners=4pt] (0,4.30) rectangle (4,.06);
\fill[stale!6,rounded corners=4pt] (4.3,4.30) rectangle (8.3,.06);
\node[normal] at (2,3.91) {\$9 per share};
\node[stale] at (6.30,3.91) {\$10 per share};
\node at (2,3.24) {\$180,000 paid out};
\node at (6.30,3.24) {\$200,000 paid out};
\node at (2,2.59) {\$720,000 left};
\node at (6.30,2.59) {\$700,000 left};
\draw[normal,->,thick] (2,2.25)--(2,1.78);
\draw[stale,->,thick] (6.30,2.25)--(6.30,1.78);
\node[muted] at (2,1.38) {80,000 shares left};
\node[muted] at (6.30,1.38) {80,000 shares left};
\node[normal] at (2,.60) {\$9.00 per share};
\node[stale] at (6.30,.60) {\$8.75 per share};
\end{tikzpicture}
```
