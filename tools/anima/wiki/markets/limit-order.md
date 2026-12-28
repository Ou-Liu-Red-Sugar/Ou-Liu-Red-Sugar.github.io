+++
order = 18
catalog_order = 550
related = ["market-order", "market-microstructure-orders", "liquidity", "option-greeks"]
aliases = ["限价委托"]
keywords = ["可成交限价单", "marketable limit order", "限价买单", "限价卖单", "IOC", "FOK", "GTC", "time in force"]
passages = [
  { url = "/zh/notebook/quotes-orders-execution/#nb-b02-orders", order = 254 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/quotes-orders-execution/"
zh = "NB-B02 · 报价、订单与实际成交"
en = "NB-B02 · Quotes, Orders and Execution"

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Types of Orders"
url = "https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders"
lang = "en"
locators = [{ locator = "Limit orders and market orders" }]

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Regulation NMS, NMS security designation and definitions"
url = "https://www.ecfr.gov/current/title-17/chapter-II/part-242/section-242.600"
lang = "en"
locators = [{ locator = "17 CFR § 242.600(b)(56), (60), (103), marketable limit order, national best quotes and time of order receipt" }]

[[references]]
author = "The Nasdaq Stock Market LLC"
title = "SR-NASDAQ-2022-056, Exhibit 5, Equity 4"
url = "https://www.sec.gov/files/rules/sro/nasdaq/2022/34-96069-ex5.pdf"
lang = "en"
locators = [{ locator = "p. 20, Rule 4757(a)(1)(A)–(B) and (2), price, display and time priority", page = 1 }]

[[references]]
author = "FINRA"
title = "Trading Terms: Time Parameters and Qualifiers on Stock Orders"
url = "https://www.finra.org/investors/insights/time-parameters-qualifiers-stock-orders"
lang = "en"
locators = [{ locator = "Day, GTC, FOK and IOC" }]
+++

# 限价单

如果整笔买单的成交均价低于限价，最后几股能不能买得比限价贵？不能。限价单约束的是每一次成交的价格。

## 定义

::: definition [限价单] {#def-limit}
**限价单**是指定最高买入价或最低卖出价的委托。设限价为 $L$，第 $i$ 笔成交的单价为 $p_i$，不含交易费用。每笔成交都要满足

$$
\begin{cases}
p_i\le L & \text{买入},\\
p_i\ge L & \text{卖出}.
\end{cases}
$$
:::

::: definition [可成交限价单] {#def-marketable-limit}
在单个交易场所的连续竞价[[market-microstructure-orders|订单簿]]中，一笔限价单到达时，若限价允许它与已有的对手方挂单成交，就称为**可成交限价单**（marketable limit order）。设这笔订单的限价为 $L$，当时簿上的最优卖价为 $p_{\rm ask}$，最优买价为 $p_{\rm bid}$。两个方向的价格条件分别为

$$
\begin{cases}
L\ge p_{\rm ask} & \text{买入},\\
L\le p_{\rm bid} & \text{卖出}.
\end{cases}
$$
:::

## 例子

**限价与成交均价.**

假设你想买 1,000 股。订单簿上最便宜的 400 股每股要价 50.00 美元，下一档 800 股每股要价 50.05 美元。

我们只看这一个交易场所，假设所有挂单都公开显示。撮合时价格优先，成交价取原有挂单的价格。撮合期间没有其他人下单或撤单。

**限价 50.05 美元.** 你先以 50.00 美元买下 400 股，再以 50.05 美元买到 600 股。第二档还剩 200 股待售。你买到的 1,000 股成交均价为

$$
\begin{aligned}
\bar p&=\frac{400\times50.00+600\times50.05}{1{,}000}\\
&=50.03\ \text{美元}.
\end{aligned}
$$

**限价 50.04 美元.** 回到下单前的订单簿，只把限价调低 1 美分。上一次的成交均价 50.03 美元仍低于新限价，可第二档的卖价已经超出新限价 1 美分。你只能立即买到第一档的 400 股，第二档的 800 股全都还在。两次下的都是可成交限价单，只有第一次能立即买足 1,000 股。

## 性质

**余下的 600 股.**

限价 50.04 美元的买单还有 600 股未成交。余下的委托是否继续有效、能保留多久，取决于下单时选的有效期。

以美国股票交易为例，若指定立即成交、剩余撤销（IOC），买到 400 股后就撤销余下的 600 股。当日有效（Day）的买单可以继续挂到指定交易时段结束，届时未成交的部分失效。撤销前有效（GTC）的买单可以跨日保留，券商通常另有最长期限。

假设你选了当日有效。余下的 600 股以每股 50.04 美元的买价挂在订单簿上，排在买方队列最前面。另一位买家随后也出价 50.04 美元买 200 股。同价按时间先后成交，他就排在你后面。

这时，卖方在同一交易场所下单卖出 500 股，限价也是 50.04 美元。假设订单簿没有其他变动。

![同价买单中，A 的 600 股排在 B 的 200 股之前。A 买下新卖单的全部 500 股，成交后 A 的买单还剩 100 股，B 的买单还剩 200 股。](#fig-queue)
*A 是你，B 是后来的买家。越靠左的买单越先成交。*

你下单时买到 400 股，这次又买到 500 股，累计买到 900 股。B 在市场成交记录里看到 500 股按他的限价成交，但他的买单仍在排队，一股也没成交。

## 关联

**限价与流动性.**

回到最初的两档卖价。一笔 1,000 股的[[market-order|市价买单]]买完第一档后，还能按第二档的价格买足余下的 600 股。限价 50.04 美元的买单则只能与第一档卖单成交。

你在下单时就买到了簿上待售的 400 股，消耗了已有的[[liquidity|流动性]]。余下的 600 股挂进订单簿时，你又为后来的卖方提供了流动性。

卖方愿意按你的限价成交，可能是因为刚传出了不利消息。限价约束了你买入时付的价格，买入后股价仍可能下跌。

## 补充

### 全部立即成交或撤销

仍从最初的订单簿出发。你以 50.04 美元为限价买入 1,000 股，指定全部立即成交或撤销（FOK）。在限价内能立即买到的只有 400 股，不够 1,000 股，整笔委托就会撤销，一股也不成交。

### 全美最优买卖报价

美国 Regulation NMS 对可成交限价单的认定还涉及其他交易场所的报价。假设收单时，这只股票的主要上市市场已发布首组有效且未交叉的双边报价，全美最优买卖报价（NBBO）也正在发布。这时，买单的限价与收单时全美最低卖价比较，卖单的限价与全美最高买价比较。

假设本场所最低卖价仍为 50.00 美元，另一交易场所报出全美最低卖价 49.99 美元。一笔限价 49.99 美元的买单按全美报价属于可成交限价单，但在本场所找不到能与它成交的卖单。

# limit order

Can you pay more than your limit for the last few shares if the average price stays below the limit? No. The limit applies to every fill.

## Definition

::: definition [Limit order] {#def-limit}
A **limit order** specifies a maximum purchase price or a minimum sale price. Let $L$ be the limit and $p_i$ the price per share on the $i$th fill, excluding fees. Each fill must satisfy

$$
\begin{cases}
p_i\le L & \text{buy},\\
p_i\ge L & \text{sell}.
\end{cases}
$$
:::

::: definition [Marketable limit order] {#def-marketable-limit}
In a single venue’s continuous [[market-microstructure-orders|order book]], a **marketable limit order** is priced to trade against a resting order on the opposite side of the book when it arrives. Let $L$ denote the order’s limit price. With $p_{\rm ask}$ and $p_{\rm bid}$ denoting the venue’s best ask and best bid at that moment, the price conditions are

$$
\begin{cases}
L\ge p_{\rm ask} & \text{buy},\\
L\le p_{\rm bid} & \text{sell}.
\end{cases}
$$
:::

## Examples

**Limit price and average fill price.**

Suppose you want to buy 1,000 shares. The best offer is for 400 shares at USD 50.00. The next offer is for 800 shares at USD 50.05.

Consider a single trading venue where all orders are displayed. Better prices take priority, and trades execute at the prices of the resting orders. No other orders arrive or are canceled during matching.

**Limit of USD 50.05.** You buy 400 shares at USD 50.00 and 600 at USD 50.05, leaving 200 shares on offer at the second price. Your average price for the 1,000 shares is

$$
\begin{aligned}
\bar p&=\frac{400\times50.00+600\times50.05}{1{,}000}\\
&=50.03\ \text{USD}.
\end{aligned}
$$

**Limit of USD 50.04.** Start again from the original book and lower only the limit by one cent. The earlier average of USD 50.03 is still below your new limit, but the second offer is one cent too high. You buy just 400 shares immediately. All 800 shares at the second price remain on offer. Both orders were marketable, but only the first could be filled in full on arrival.

## Properties

**The remaining 600 shares.**

Your order at USD 50.04 still has 600 shares unfilled. The time-in-force instruction determines whether the remainder stays active and for how long.

In U.S. stock trading, an immediate-or-cancel (IOC) instruction would cancel the remaining 600 shares as soon as you bought the first 400. A day order can remain active until the end of the specified session, when any unfilled portion expires. A good ’til canceled (GTC) order can carry over to subsequent days, usually subject to a time limit set by the broker.

Suppose you placed a day order. Your bid for the remaining 600 shares is first in line at USD 50.04. Another buyer then bids for 200 shares at the same price. Since displayed orders at the same price have time priority in this book, the second buyer joins the queue behind you.

A limit order to sell 500 shares at USD 50.04 now arrives in the same book. Assume no other changes.

![A’s bid for 600 shares is ahead of B’s bid for 200. A buys all 500 shares from the seller and still has 100 ahead of B’s 200.](#fig-queue)
*You are buyer A. Buyer B came later. The front of the queue is on the left.*

You bought 400 shares when your order arrived and another 500 from the new seller, for a total of 900. Buyer B sees a trade for 500 shares at the limit price but is still waiting for a first fill.

## Connections

**Price limits and liquidity.**

With the two original offers, a [[market-order|market order]] to buy 1,000 shares could take all 400 shares at the best price and the remaining 600 at the next price. Your USD 50.04 limit order could trade only at the first price.

By buying 400 shares on arrival, your limit order took [[liquidity|liquidity]] from the book. Once the remaining bid for 600 shares was posted, it supplied liquidity to incoming sellers.

Bad news can prompt a seller to accept your bid. The limit caps the price you pay, but the stock can still fall after you buy.

## Supplements

### Fill or kill

Start with the original offers and a fill-or-kill (FOK) order to buy 1,000 shares at a limit of USD 50.04. Only 400 shares are available immediately within the limit, so the entire order is canceled without a fill.

### National best bid and offer

Under U.S. Regulation NMS, quotes on other venues can affect how an ordinary limit order is classified. Suppose that when the order is received, the primary listing market has already published its first firm, uncrossed two-sided quote for the stock and the national best bid and offer (NBBO) is being disseminated. Marketability is then assessed against the national best offer for a buy order or the national best bid for a sell order, in each case at the time of receipt.

Suppose the best offer on this venue is still USD 50.00, but another venue posts the national best offer of USD 49.99. A buy order with a limit of USD 49.99 qualifies as marketable under that national benchmark even though no seller on this venue is offering shares at or below the limit.

# 图源 / Figure sources

```tikz fig-queue zh
\begin{tikzpicture}[every node/.style={font=\footnotesize,inner sep=0pt},>=Stealth]
\definecolor{me}{HTML}{005D53}
\definecolor{next}{HTML}{D2E2EC}
\node[anchor=west] at (0,3.00) {成交前};
\node[anchor=east] at (7.2,3.00) {每格 100 股};
\foreach \i in {0,...,5} {\fill[me] (.9*\i,2.10) rectangle ++(.86,.62);}
\foreach \i in {6,7} {\fill[next] (.9*\i,2.10) rectangle ++(.86,.62);}
\foreach \i in {0,...,5} {\node[white] at (.9*\i+.43,2.41) {A};}
\foreach \i in {6,7} {\node at (.9*\i+.43,2.41) {B};}
\draw[gray] (0,1.98)--(0,1.79)--(4.46,1.79)--(4.46,1.98);
\node[inner sep=0pt] at (2.23,1.48) {A 买下了全部 500 股};
\draw[->,me] (4.93,1.99) -- (4.93,1.32) -- (.43,.75);
\draw[->,black!55] (6.28,1.99) -- (6.28,1.32) -- (1.78,.75);
\fill[me] (0,0) rectangle ++(.86,.62);
\foreach \i in {1,2} {\fill[next] (.9*\i,0) rectangle ++(.86,.62);}
\node[white] at (.43,.31) {A};
\foreach \i in {1,2} {\node at (.9*\i+.43,.31) {B};}
\node[anchor=east] at (7.2,.31) {成交后仍有 300 股挂单};
\end{tikzpicture}
```

```tikz fig-queue en
\begin{tikzpicture}[every node/.style={font=\footnotesize,inner sep=0pt},>=Stealth]
\definecolor{me}{HTML}{005D53}
\definecolor{next}{HTML}{D2E2EC}
\node[anchor=west] at (0,3.00) {Before};
\node[anchor=east] at (7.2,3.00) {100 shares per block};
\foreach \i in {0,...,5} {\fill[me] (.9*\i,2.10) rectangle ++(.86,.62);}
\foreach \i in {6,7} {\fill[next] (.9*\i,2.10) rectangle ++(.86,.62);}
\foreach \i in {0,...,5} {\node[white] at (.9*\i+.43,2.41) {A};}
\foreach \i in {6,7} {\node at (.9*\i+.43,2.41) {B};}
\draw[gray] (0,1.98)--(0,1.79)--(4.46,1.79)--(4.46,1.98);
\node[inner sep=0pt] at (2.23,1.48) {A buys all 500 shares};
\draw[->,me] (4.93,1.99) -- (4.93,1.32) -- (.43,.75);
\draw[->,black!55] (6.28,1.99) -- (6.28,1.32) -- (1.78,.75);
\fill[me] (0,0) rectangle ++(.86,.62);
\foreach \i in {1,2} {\fill[next] (.9*\i,0) rectangle ++(.86,.62);}
\node[white] at (.43,.31) {A};
\foreach \i in {1,2} {\node at (.9*\i+.43,.31) {B};}
\node[anchor=east] at (7.2,.31) {300 shares left};
\end{tikzpicture}
```
