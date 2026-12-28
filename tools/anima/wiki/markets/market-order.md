+++
order = 19
catalog_order = 551
related = ["limit-order", "market-microstructure-orders", "liquidity", "securities-settlement"]
aliases = ["市价委托"]
keywords = ["市价买单", "市价卖单", "成交均价", "止损市价单", "sell stop", "average fill price"]
passages = [
  { url = "/zh/notebook/quotes-orders-execution/#nb-b02-orders", order = 255 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/quotes-orders-execution/"
zh = "NB-B02 · 报价、订单与实际成交"
en = "NB-B02 · Quotes, Orders and Execution"

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Understanding Order Types – Investor Bulletin"
url = "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-14"
lang = "en"
locators = [{ locator = "Market Order, Limit Order and Stop Order" }]

[[references]]
author = "The Nasdaq Stock Market LLC"
title = "SR-NASDAQ-2022-056, Exhibit 5, Equity 4"
url = "https://www.sec.gov/files/rules/sro/nasdaq/2022/34-96069-ex5.pdf"
lang = "en"
locators = [{ locator = "p. 20, Rule 4757(a)(1)–(2), priority and remaining size", page = 1 }, { locator = "p. 21, Rule 4757(a)(3), price improvement", page = 2 }]

[[references]]
author = "FINRA"
title = "Rule 5350. Stop Orders"
url = "https://www.finra.org/rules-guidance/rulebooks/finra-rules/5350"
lang = "en"
locators = [{ locator = "Rule 5350(a)–(b), Supplementary Material .01" }]

[[references]]
author = "U.S. Securities and Exchange Commission, Division of Trading and Markets"
title = "Research Note: Equity Market Volatility on August 24, 2015"
url = "https://www.sec.gov/files/marketstructure/research/equity_market_volatility.pdf"
lang = "en"
locators = [{ locator = "p. 16, IVV, SPY and E-mini prices", page = 16 }, { locator = "p. 77, NYSE Arca imbalance messages before reopening auctions", page = 77 }, { locator = "p. 78, Table V-10", page = 78 }]
+++

# 市价单

一只股票刚以每股 25 美元成交。现在下市价单买 2,000 股，能按这个价格全部买到吗？不一定。25 美元是上一笔交易的价格。你能按什么价格买到多少股，要看买单到达时还有哪些卖单。

## 定义

**市价单**（market order）是要求按当时市场上可得的最优价格尽快买入或卖出指定数量证券的委托。下单人不指定最高买价或最低卖价。

## 例子

**最近成交价、卖一价与成交均价.**

在连续竞价的[[market-microstructure-orders|订单簿]]上，当前最低卖价称为卖一价。假设这一档有 300 股，每股要价 25.02 美元。要买足 2,000 股，还得看更高价位上有多少股待售。

假设从你看到卖盘到撮合完毕，其他人没有下单或撤单。你的买单从最低卖价起逐档成交，每笔成交价取原有卖单的报价。以下计算不计交易费用。

![卖一价 25.02 美元买下 300 股，25.10 美元再买 700 股，25.35 美元这一档有 2,000 股，只需买入其中 1,000 股。](#fig-market-fill)
*每条色带表示该价位原有的待售股数。深色部分合起来是这笔市价单买入的 2,000 股。*

按图中各档实际买入的股数，可以算出成交总额 $C$ 和每股成交均价 $\bar p$。两者都以美元计。

$$
\begin{aligned}
C&=300\times25.02+700\times25.10\\
 &\quad+1{,}000\times25.35=50{,}426,\\
\bar p&=\frac{50{,}426}{2{,}000}=25.213.
\end{aligned}
$$

与下单前的最近成交价 25 美元相比，你平均每股多付了 0.213 美元，整笔多付了 426 美元。

这 426 美元中，有多少是因为你在第二、三档买得更贵？假如 2,000 股都能按卖一价 25.02 美元买到，你就能少付

$$
50{,}426-2{,}000\times25.02=386\ \text{美元}.
$$

卖一价比最近成交价高 0.02 美元，按 2,000 股算，相差 $2{,}000\times0.02=40$ 美元。这 40 美元加上后两档多付的 386 美元，正好是前面算出的 426 美元。

回到原来的卖盘。如果改下限价为 25.10 美元的[[limit-order|限价单]]，前两档仍能成交，第三档就买不到了。此时只能立即买到 1,000 股。

## 性质

**各档成交量.**

回到图中的市价买单。第三档有 2,000 股待售，为什么只把其中一半算进均价？因为你在前两档已经买了 1,000 股，再买 1,000 股就够了。

一般地，设市价买单要买 $Q>0$ 股。沿用上例的撮合条件，将可成交的卖单按报价从低到高分为 $m$ 档，报价依次为 $p_1<\cdots<p_m$。记第 $j$ 档原有的待售股数为 $q_j$，前 $j$ 档的待售股数合计为 $S_j$。

$$
S_0=0,\qquad S_j=\sum_{i=1}^j q_i.
$$

若前 $j$ 档还不够买，这几档的股票就会全部成交。一旦买足 $Q$ 股，撮合就停止。因此前 $j$ 档的累计成交量为 $\min(Q,S_j)$。第 $j$ 档实际买到的股数 $x_j$ 就是这一档新增的成交量。

$$
x_j=\min(Q,S_j)-\min(Q,S_{j-1}).
$$

这笔买单共成交 $\min(Q,S_m)$ 股。如果卖盘不足，实际买到的股数就少于 $Q$。只要有成交，均价都按实际股数计算。

$$
\bar p=\frac{\sum_{j=1}^m p_jx_j}{\sum_{j=1}^m x_j}.
$$

市价卖单则优先卖给出价最高的买家，再按买价从高到低逐档卖出。若交易暂停或没有对手盘，市价单也无法立即成交。尚无成交的委托没有成交均价。

## 关联

**报价变动与成交时点.**

上例把整笔买单一次送进市场。如果先买 1,000 股，过一会儿再买其余的 1,000 股，第二笔到达前可能有人报出更低的卖价，也可能连原来 25.35 美元的卖单都已撤走。分批买入减少了每次需要的[[liquidity|流动性]]，等待期间的价格变化却可能让总支出增加。

**止损市价单.** 止损单的成交价也取决于它何时进入市场。以适用美国 FINRA 规则 5350(a) 的普通卖出止损单为例，一旦市场成交价等于或低于止损价，这笔委托就转为市价卖单。

假设止损价为 95 美元，相邻两笔交易的成交价从 96 美元跳到 94 美元。触发止损单的是 94 美元的那笔成交。若市价卖单到达时最高买价已降到 90 美元，而且该档买家愿意买下全部股数，你就可能按 90 美元卖出。

成交确定了买卖双方交易的数量和价款。何时交付证券和资金，另由[[securities-settlement|交收]]规则规定。

## 补充

### 2015 年 8 月 24 日的复牌竞价

2015 年 8 月 24 日，NYSE Arca 通过集合竞价恢复部分停牌证券的交易。美国证券交易委员会（SEC）工作人员将复牌竞价前发布的订单失衡信息与竞价结果作了比较。有 820 场竞价的指示价格和预计撮合量与实际结果相符，其中 509 场显示有市价单未能配对。

在这 509 场中，有 133 场在交易所规定的竞价价格范围内找不到对手单，因而当次竞价一股也没成交。

**盘中跌幅与折价率.** 同一天，iShares Core S&P 500 ETF（`IVV`）的盘中最低价比前一交易日收盘价低逾 $20\%$。约到美东时间 9 时 43 分，`IVV` 才重新紧跟其他 S&P 500 产品的走势。若要算 `IVV` 在盘中低点的[[etf-creation-redemption-and-arbitrage|折溢价率]]，还得用当时的价格与同一时点的每份净值比较。

# market order

A stock just traded at USD 25. If you place a market order for 2,000 shares, can you buy all of them at that price? Not necessarily. USD 25 was the price of the last trade. How many shares you can buy at each price depends on the offers available when your order arrives.

## Definition

A **market order** instructs a broker to buy or sell a specified quantity of a security promptly at the best available prices. The buyer sets no maximum price and the seller sets no minimum.

## Examples

**Last trade, best ask and average fill price.**

The best ask in a continuous [[market-microstructure-orders|order book]] is the lowest price at which anyone is offering to sell. Suppose it is USD 25.02, with just 300 shares available. To buy 2,000 shares, you need to look at the offers at higher prices as well.

Assume no other orders arrive or are canceled between the time you see the quotes and the completion of the trade. Your order takes the lowest offer first and pays the price of each resting sell order. The calculations exclude fees.

![The buyer takes 300 shares at USD 25.02 and 700 at USD 25.10. Of the 2,000 shares offered at USD 25.35, the buyer takes only 1,000.](#fig-market-fill)
*Each bar shows the shares originally offered at that price. The dark segments add up to the 2,000 shares bought.*

The quantities bought at each price give the total amount paid $C$ and the average fill price $\bar p$, both in U.S. dollars.

$$
\begin{aligned}
C&=300\times25.02+700\times25.10\\
 &\quad+1{,}000\times25.35=50{,}426,\\
\bar p&=\frac{50{,}426}{2{,}000}=25.213.
\end{aligned}
$$

Compared with the last trade at USD 25, you paid an extra USD 0.213 per share, or USD 426 in total.

How much of that difference arose because only 300 shares were available at the best ask? If you could have bought all 2,000 shares at USD 25.02, you would have saved

$$
50{,}426-2{,}000\times25.02=386\ \text{USD}.
$$

The best ask was USD 0.02 above the last trade. Across 2,000 shares, that difference accounts for USD 40. Add the USD 386 paid above the best ask and the total is USD 426.

Return to the original offers and try a [[limit-order|limit order]] at USD 25.10 instead. You can still buy the shares at the first two prices, but the third exceeds your limit. Only 1,000 shares fill immediately.

## Properties

**Shares bought at each price.**

Consider the market order in the chart again. Why count only half the shares offered at the third price? You have already bought 1,000 shares at the first two levels and need just 1,000 more.

Under the same matching assumptions, consider a market order to buy $Q>0$ shares. Arrange the $m$ available price levels in ascending order, $p_1<\cdots<p_m$. Let $q_j$ be the number of shares originally offered at price $p_j$ and $S_j$ the total quantity available through level $j$.

$$
S_0=0,\qquad S_j=\sum_{i=1}^j q_i.
$$

If the first $j$ levels together offer fewer than $Q$ shares, the order takes them all. Once it buys $Q$ shares, it stops. The cumulative fill through level $j$ is therefore $\min(Q,S_j)$. The increase in that total at level $j$ is the quantity $x_j$ bought at that price.

$$
x_j=\min(Q,S_j)-\min(Q,S_{j-1}).
$$

In total, you buy $\min(Q,S_m)$ shares. If the available supply falls short of $Q$, the order fills only in part. Whenever there is a fill, the average price is based on the quantity actually bought.

$$
\bar p=\frac{\sum_{j=1}^m p_jx_j}{\sum_{j=1}^m x_j}.
$$

A market sell order starts with the highest bid and works down through lower bids. A trading halt or a lack of counterparties can prevent immediate execution. An order with no fills has no average fill price.

## Connections

**Prices at the time of execution.**

What happens if you buy 1,000 shares now and 1,000 later? By the time the second order arrives, lower offers may have appeared, or the offers at USD 25.35 may have disappeared. Splitting the order reduces the [[liquidity|liquidity]] needed at any one time, but a price move while you wait could increase your total cost.

**Sell stops.** Timing also matters for a stop order. Under FINRA Rule 5350(a), an ordinary sell stop becomes a market order when a trade occurs at or below the stop price.

Suppose the stop price is USD 95 and consecutive trades take place at USD 96 and USD 94. The trade at USD 94 triggers the order. If the best bid has fallen to USD 90 by the time the sell order arrives and there is enough demand at that price, the entire order could fill at USD 90.

Execution establishes the quantity traded and the amount due. [[securities-settlement|Settlement]] rules govern the subsequent exchange of securities and cash.

## Supplements

### Reopening auctions on August 24, 2015

On August 24, 2015, NYSE Arca held reopening auctions to resume trading in securities that had been halted. U.S. Securities and Exchange Commission (SEC) staff compared pre-auction imbalance messages with auction results. In 820 auctions, the indicative price and matched volume in the message agreed with the outcome. Of those, 509 showed a market order imbalance.

In 133 of those 509 auctions, there were no orders on the opposite side within the exchange’s price collars. No trades took place in those auctions.

**Intraday decline and discount to net asset value.** That same day, the iShares Core S&P 500 ETF (`IVV`) reached an intraday low more than $20\%$ below the previous trading day’s close. At about 9:43 a.m. Eastern time, it began tracking other S&P 500 products closely again. Measuring the ETF’s [[etf-creation-redemption-and-arbitrage|premium or discount]] at the low requires its net asset value per share at that same moment.

# 图源 / Figure sources

```tikz fig-market-fill zh
\begin{tikzpicture}[every node/.style={font=\footnotesize,inner sep=0pt}]
\definecolor{take}{HTML}{92401B}
\definecolor{stay}{HTML}{E6E0D5}
\node at (.78,2.98) {卖价（美元）};
\node[anchor=west] at (1.99,2.98) {每档待售股数};
\foreach \y/\p/\n/\w in {2.32/25.02/300/.84,1.5/25.10/700/1.96,.68/25.35/{1{,}000}/2.8} {
\node at (.78,\y) {$\p$};
\fill[take] (1.99,\y-.30) rectangle ++(\w,.60);
\node[white] at (1.99+.5*\w,\y) {$\n$};
}
\fill[stay] (4.79,.38) rectangle (7.59,.98);
\node at (6.19,.68) {$1{,}000$};
\fill[take] (1.99,-.24) rectangle ++(.24,.24);
\node[anchor=west] at (2.4,-.12) {本单买入};
\fill[stay] (4.79,-.24) rectangle ++(.24,.24);
\node[anchor=west] at (5.2,-.12) {仍在待售};
\end{tikzpicture}
```

```tikz fig-market-fill en
\begin{tikzpicture}[every node/.style={font=\footnotesize,inner sep=0pt}]
\definecolor{take}{HTML}{92401B}
\definecolor{stay}{HTML}{E6E0D5}
\node at (.78,2.98) {Ask (USD)};
\node[anchor=west] at (1.99,2.98) {Shares offered at each price};
\foreach \y/\p/\n/\w in {2.32/25.02/300/.84,1.5/25.10/700/1.96,.68/25.35/{1{,}000}/2.8} {
\node at (.78,\y) {$\p$};
\fill[take] (1.99,\y-.30) rectangle ++(\w,.60);
\node[white] at (1.99+.5*\w,\y) {$\n$};
}
\fill[stay] (4.79,.38) rectangle (7.59,.98);
\node at (6.19,.68) {$1{,}000$};
\fill[take] (1.99,-.24) rectangle ++(.24,.24);
\node[anchor=west] at (2.4,-.12) {Bought};
\fill[stay] (4.79,-.24) rectangle ++(.24,.24);
\node[anchor=west] at (5.2,-.12) {Still on offer};
\end{tikzpicture}
```
