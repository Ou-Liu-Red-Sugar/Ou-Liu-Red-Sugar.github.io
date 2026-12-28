+++
order = 21
catalog_order = 553
related = ["securities-settlement", "market-microstructure-orders", "limit-order", "market-order", "credit-spread-and-repo-funding"]
aliases = ["市场流动性"]
keywords = ["变现能力", "盘口深度", "市场深度", "买盘深度", "即时性", "恢复速度", "Amihud", "ILLIQ", "market depth", "order book depth", "immediacy", "resiliency"]
passages = [
  { url = "/zh/notebook/investment-horizon-cash/#nb-a02-liquidity", order = 226 },
  { url = "/zh/notebook/quotes-orders-execution/#nb-b02-orders", order = 256 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/investment-horizon-cash/"
zh = "NB-A02 · 投资期限与现金需要"
en = "NB-A02 · Horizon and Cash Needs"

[[sources]]
collection = "notebook"
url = "/zh/notebook/quotes-orders-execution/"
zh = "NB-B02 · 报价、订单与实际成交"
en = "NB-B02 · Quotes, Orders and Execution"

[[references]]
author = "Committee on the Global Financial System"
title = "Fixed income market liquidity, CGFS Papers No. 55"
url = "https://www.bis.org/publications/cgfs-paper-55-fixed-income-market-liquidity.pdf"
lang = "en"
locators = [{ locator = "p. 5, market liquidity and its dimensions", page = 11 }]

[[references]]
author = "William C. Dudley"
title = "Regulation and Liquidity Provision"
url = "https://www.newyorkfed.org/newsevents/speeches/2015/dud150930"
lang = "en"
locators = [{ locator = "What do we mean by liquidity and how can we measure it?" }]

[[references]]
author = "William C. Dudley"
title = "Market and funding liquidity – an overview"
url = "https://www.bis.org/speeches/20160502-market-and-funding-liquidity-overview"
lang = "en"
locators = [{ locator = "Opening remarks on market liquidity and funding liquidity, May 2016" }]

[[references]]
author = "Yakov Amihud"
title = "Illiquidity and stock returns: cross-section and time-series effects, Journal of Financial Markets 5 (2002)"
url = "https://www.cis.upenn.edu/~mkearns/finread/amihud.pdf"
lang = "en"
locators = [{ locator = "p. 34, § 2.1, equation (1)", page = 4 }, { locator = "p. 37, § 2.3.1, scaling", page = 7 }]

[[references]]
author = "ICMA European Repo Council"
title = "Haircuts and initial margins in the repo market"
url = "https://www.icmagroup.org/assets/documents/Maket-Practice/Regulatory-Policy/Repo-Markets/Haircuts%20and%20initial%20margins%20in%20the%20repo%20market_8%20Feb%202012.pdf"
lang = "en"
locators = [{ locator = "p. 4, §§ 2.1–2.2", page = 4 }]

[[references]]
author = "Markus K. Brunnermeier and Lasse Heje Pedersen"
title = "Market Liquidity and Funding Liquidity, The Review of Financial Studies 22(6), 2009"
url = "https://w4.stern.nyu.edu/facdir/lpederse/papers/Mkt_Fun_Liquidity.pdf"
lang = "en"
locators = [{ locator = "pp. 2204–2205, Figure 2 and the two liquidity spirals", page = 4 }]
+++

# 流动性

两只股票的最高买价都是每股 50 元，在这个价位上都有至少 100 股的买单。现在各卖 100 股，所得价款相同。如果要马上各卖 1 万股呢？

这就要看每个价位上买家愿意买进多少股。卖方要让价多少才能立即卖完，反映了股票的市场流动性。若有一笔款项今天到期，还得看卖股款什么时候能转出。要是赶不上付款，能否及时借到钱就涉及付款人的融资流动性。

## 定义

::: definition [市场流动性] {#def-market-liquidity}
**市场流动性**（market liquidity）是交易者在短时间内以较低成本买卖一定数量的资产、又不显著影响其价格的能力。比较时要指明买卖方向、数量和允许的成交时间。
:::

::: definition [融资流动性] {#def-funding-liquidity}
**融资流动性**（funding liquidity）是投资者或机构在需要用钱时以可承受的条件筹足资金的能力。这里考察有担保和无担保借款。
:::

::: definition [Amihud 非流动性指标] {#def-amihud}
给定一只股票和一个考察期，取其中有收益率数据且成交金额为正的 $D>0$ 个交易日。记第 $d$ 日的简单收益率为 $r_d$，当日成交金额为 $V_d$。**Amihud 非流动性指标**定义为

$$
\mathrm{ILLIQ}=\frac{1}{D}\sum_{d=1}^D\frac{|r_d|}{V_d}.
$$

收益率用小数表示，成交金额须统一币种和单位。
:::

## 例子

**相同的价差，不同的深度.**

把这两只股票分别记作甲、乙。假设最低卖价都是 50.02 元，两只股票的[[market-microstructure-orders|买卖价差]]就都是 0.02 元。再看[[market-microstructure-orders|订单簿]]。在每股 50 元这一档，甲有 1 万股买单，乙只有 100 股。乙的下一档买价是 49.90 元，买单合计至少有 9,900 股。

假设一开始就用[[market-order|市价单]]各卖 1 万股。只考虑簿上可见的买单，成交期间没有其他订单变动，卖单从最高买价起逐档成交，不计费用。

![甲的买家愿以每股 50 元买入 1 万股。乙的买家只愿以 50 元买入 100 股，其余 9,900 股按 49.90 元成交。](#fig-depth)
*两条色带各代表 1 万股，宽度按成交股数绘制。乙最左边的窄条只占全长的 $1\%$。*

从第 101 股起，成交价才有了差别。甲仍能卖到 50 元，乙每股少卖 0.10 元。记卖出甲、乙所得的价款分别为 $C_A$ 和 $C_B$，单位为元。于是

$$
\begin{aligned}
C_A&=10{,}000\times50=500{,}000,\\
C_A-C_B&=9{,}900\times0.10=990,\\
C_B&=499{,}010.
\end{aligned}
$$

乙的成交均价为 $499{,}010/10{,}000=49.901$ 元。若改用[[limit-order|限价单]]卖出乙 1 万股，把限价定在每股 50 元，按原来的买盘只能立即成交 100 股。其余 9,900 股若继续挂在簿上，就得等愿意出价 50 元或更高的买家。

## 性质

**盘口与日线数据.**

在给定价格范围内可以成交的数量称为**市场深度**。上例中，若要求每股至少卖到 50 元，甲的可见买盘比乙多 9,900 股。若愿意卖到 49.90 元，两边的买单都足以接下 1 万股。

一张盘口快照能显示当时的价差和可见深度。要评估**即时性**，得看在指定价格条件下卖完 1 万股要等多久。大单成交后，买卖价差要多久才能收窄，买盘又要多久才能补回来？这反映了市场受到冲击后的**恢复速度**。

若只有日线数据，就看不到这个过程。一天成交 100 万股，可能是很多小单陆续成交的结果，不能据此判断眼下能按最高买价卖出多少股。要从日线数据估计流动性，可以比较每天的成交金额和当天股价的变动幅度。

**Amihud 指标的计算.** 假设某只股票连续两天的收益率分别为 $1\%$ 和 $-2\%$，成交金额分别为 100 万元和 400 万元。成交金额以 100 万元为单位，这两天的 Amihud 非流动性指标为

$$
\mathrm{ILLIQ}=\frac12\left(\frac{0.01}{1}
+\frac{0.02}{4}\right)=0.0075.
$$

第二天的绝对收益率是第一天的两倍，成交金额却是第一天的四倍。所以每 100 万元成交金额对应的绝对收益率从 $0.01$ 降到了 $0.005$。取平均时，两天的权重相同。

指标越大，单位成交金额对应的绝对收益率平均越高。这里算得 $0.0075$，即每 100 万元成交金额平均对应 $0.75\%$ 的绝对收益率。公司发布新消息也会引起股价波动，因此不能据此推断卖出 100 万元的股票会使股价下跌 $0.75\%$。

## 关联

**卖出、交收与融资.**

假设开头那笔款项今天下午就得支付，券商却要等到明天[[securities-settlement|交收]]后才允许转出卖股款。即使现在能按最高买价卖出全部股票，也赶不上这次付款。若付款人另有债券，还可以通过[[credit-spread-and-repo-funding|回购融资]]借款，前提是借款能在付款前到账。

设用于回购的债券市值为 $V$，[[credit-spread-and-repo-funding|回购折扣率]]为 $h$，可借金额为 $C=(1-h)V$。假设债券市值为 1,000 万元，折扣率为 $2\%$，借款人已借足 980 万元，利息另付。到期续借时，债券市值不变，折扣率却升到 $5\%$，只能借到 950 万元。本金缺口为

$$
1{,}000\times(0.05-0.02)=30\ \text{万元}.
$$

若卖债款能在还款前到账，借款人可以卖出手头其他同类债券来补足本金。买盘浅时，卖出这些债券可能压低市价。如果用于回购的那批债券估值也随之下降，即使折扣率维持在 $5\%$，能借到的钱还会进一步减少。

# liquidity

Two stocks have the same best bid of 50 yuan (CNY) per share. At that price, buyers are willing to take at least 100 shares of either stock. Selling 100 shares of each now would bring in the same amount. What if you need to sell 10,000 shares of each immediately?

That depends on how many shares buyers will take at each price. The price concession needed for an immediate sale is one measure of market liquidity. If you have a bill due today, you also need to know when you can withdraw the proceeds. If the money will arrive too late, can you borrow in time to pay the bill? That is a question of funding liquidity.

## Definition

::: definition [Market liquidity] {#def-market-liquidity}
**Market liquidity** is the ability to buy or sell a given quantity of an asset quickly, at low cost and with little impact on its price. To compare markets, specify the side of the trade, its size and the time allowed for execution.
:::

::: definition [Funding liquidity] {#def-funding-liquidity}
**Funding liquidity** is the ability of an investor or institution to raise enough cash when needed on terms it can afford. Here we consider secured and unsecured borrowing.
:::

::: definition [Amihud illiquidity measure] {#def-amihud}
For a given stock over a specified period, take the $D>0$ trading days with a recorded return and positive trading value. Let $r_d$ be the simple return and $V_d$ the value traded on day $d$. The **Amihud illiquidity measure** is

$$
\mathrm{ILLIQ}=\frac{1}{D}\sum_{d=1}^D\frac{|r_d|}{V_d}.
$$

Use decimal returns and a common currency and unit for trading value.
:::

## Examples

**Same spread, different depth.**

Call the two stocks A and B. Suppose both have a best ask of CNY 50.02, so the [[market-microstructure-orders|bid–ask spread]] is CNY 0.02 for each. The [[market-microstructure-orders|order book]] for A shows bids for exactly 10,000 shares at CNY 50. For B, the bid size at CNY 50 is just 100 shares. The next bid is CNY 49.90 for at least 9,900 shares.

Suppose you submit a [[market-order|market order]] to sell 10,000 shares of each stock instead of 100. Assume that only the displayed bids are available, no other orders change, and the trades go through from the highest bid down. Ignore fees.

![Bids at CNY 50 cover 10,000 shares of A but only 100 shares of B. The remaining 9,900 shares of B sell for CNY 49.90 each.](#fig-depth)
*Each bar represents 10,000 shares. The width of each segment shows how many shares sell at that price. For B, the segment at the best bid accounts for just $1\%$ of the sale.*

The first 100 shares sell at the same price. Starting with the 101st share, you still get CNY 50 for A but CNY 0.10 less for B. Let $C_A$ and $C_B$ denote the proceeds in yuan from selling A and B, respectively.

$$
\begin{aligned}
C_A&=10{,}000\times50=500{,}000,\\
C_A-C_B&=9{,}900\times0.10=990,\\
C_B&=499{,}010.
\end{aligned}
$$

The average execution price for B is $499{,}010/10{,}000=49.901$ yuan per share. Against the original bids, a [[limit-order|limit order]] to sell 10,000 shares of B at CNY 50 would fill just 100 shares immediately. If you leave the remaining 9,900 shares on the book, you have to wait for buyers willing to pay CNY 50 or more.

## Properties

**Order books and daily data.**

**Market depth** is the quantity available for trading within a given price range. At CNY 50 or better, displayed bids cover 9,900 more shares of A than of B. At CNY 49.90 or better, there are enough bids for all 10,000 shares of either stock.

A snapshot shows the spread and displayed depth at a point in time. **Immediacy** concerns how long it takes to sell all 10,000 shares on the specified terms. After a large sale, how quickly does the spread narrow and how soon do buyers replenish the bids? These are measures of **resiliency**.

Daily data miss that sequence of events. A million shares can trade over the course of a day in a series of small orders. That tells you little about how many shares you can sell at the best bid right now. One way to estimate liquidity from daily data is to compare the value traded each day with the size of the stock’s return that day.

**Calculating the Amihud measure.** Suppose a stock returns $1\%$ and $-2\%$ on successive days. The value traded is CNY 1 million on the first day and CNY 4 million on the second. With trading value in millions of yuan,

$$
\mathrm{ILLIQ}=\frac12\left(\frac{0.01}{1}
+\frac{0.02}{4}\right)=0.0075.
$$

The absolute return doubles on the second day, but the value traded quadruples. The daily ratios are $0.01$ and $0.005$ per million yuan traded. Each day carries equal weight in the average.

A higher reading means a larger absolute return per unit of trading value on average. Here the average is $0.0075$, or $0.75\%$ per million yuan traded. News about the company can also move the share price. The figure does not imply that selling CNY 1 million of stock would cause a $0.75\%$ drop.

## Connections

**Sale proceeds, settlement and funding.**

Suppose the bill is due this afternoon, but your broker will not let you withdraw the proceeds until [[securities-settlement|settlement]] tomorrow. Even if you sell all your shares at the best bid right now, the money will arrive too late. If you also hold bonds, you could use [[credit-spread-and-repo-funding|repo funding]] to pay the bill, provided the cash arrives in time.

If the bonds backing the repo are worth $V$ and the [[credit-spread-and-repo-funding|repo haircut]] is $h$, the amount available to borrow is $C=(1-h)V$. Suppose the bonds are worth CNY 10 million, the haircut is $2\%$ and the borrower takes the full CNY 9.8 million. Interest is paid separately. At renewal, the value of the bonds is unchanged but the haircut rises to $5\%$. The borrower can now raise only CNY 9.5 million, leaving a principal shortfall of

$$
10\times(0.05-0.02)=0.30\ \text{million yuan}.
$$

The borrower could sell other bonds of the same kind to cover the shortfall if the proceeds arrive in time for repayment. In a shallow market, that sale could depress prices. If the bonds backing the repo are then marked down, borrowing capacity falls further even if the haircut stays at $5\%$.

# 图源 / Figure sources

```tikz fig-depth zh
\begin{tikzpicture}[>=Stealth,every node/.style={font=\footnotesize,inner sep=0pt}]
\definecolor{bid}{HTML}{205C54}
\definecolor{lowerbid}{HTML}{8B411F}
\node[anchor=west] at (1.35,3.05) {股数及每股成交价（元）};
\node at (.58,2.34) {甲};
\fill[bid] (1.35,2) rectangle (7.35,2.68);
\node[white] at (4.35,2.34) {$10{,}000\times50.00$};
\node at (.58,.59) {乙};
\fill[bid] (1.35,.25) rectangle (1.41,.93);
\fill[lowerbid] (1.41,.25) rectangle (7.35,.93);
\node[white] at (4.38,.59) {$9{,}900\times49.90$};
\draw[bid,->,semithick] (1.81,1.52)--(1.38,1.52)--(1.38,.98);
\node[anchor=west,text=bid] at (1.95,1.52) {$100\times50.00$};
\end{tikzpicture}
```

```tikz fig-depth en
\begin{tikzpicture}[>=Stealth,every node/.style={font=\footnotesize,inner sep=0pt}]
\definecolor{bid}{HTML}{205C54}
\definecolor{lowerbid}{HTML}{8B411F}
\node[anchor=west] at (1.35,3.05) {Shares and price per share (CNY)};
\node at (.58,2.34) {A};
\fill[bid] (1.35,2) rectangle (7.35,2.68);
\node[white] at (4.35,2.34) {$10{,}000\times50.00$};
\node at (.58,.59) {B};
\fill[bid] (1.35,.25) rectangle (1.41,.93);
\fill[lowerbid] (1.41,.25) rectangle (7.35,.93);
\node[white] at (4.38,.59) {$9{,}900\times49.90$};
\draw[bid,->,semithick] (1.81,1.52)--(1.38,1.52)--(1.38,.98);
\node[anchor=west,text=bid] at (1.95,1.52) {$100\times50.00$};
\end{tikzpicture}
```
