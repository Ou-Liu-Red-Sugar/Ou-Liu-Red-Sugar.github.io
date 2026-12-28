+++
order = 10
catalog_order = 506
related = ["limit-order", "market-order", "liquidity", "margin-of-safety", "drawdown-and-holding-capacity", "etf-creation-redemption-and-arbitrage", "credit-spread-and-repo-funding", "option-greeks"]
aliases = ["订单簿、价差与成交执行", "order book and execution"]
keywords = ["限价单与市价单", "市场冲击成本", "Bid-Ask Spread", "订单簿", "滑点", "成交均价", "slippage", "price impact"]
passages = [
  { url = "/learning/stochastic.pdf#page=144", order = 128 },
  { url = "/zh/notebook/indicators-trend-trading/#nb-b05-vwap", order = 217 },
  { url = "/zh/notebook/indices-funds-etfs/#nb-v01-trading", order = 218 },
  { url = "/zh/notebook/quotes-orders-execution/#nb-b02-quotes", order = 253 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/indices-funds-etfs/"
zh = "NB-V01 · 指数、基金与 ETF"
en = "NB-V01 · Indices, Funds and ETFs"

[[sources]]
collection = "notebook"
url = "/zh/notebook/indicators-trend-trading/"
zh = "NB-B05 · 指标与趋势交易"
en = "NB-B05 · Indicators and Trend Trading"

[[sources]]
collection = "notebook"
url = "/zh/notebook/quotes-orders-execution/"
zh = "NB-B02 · 报价、订单与实际成交"
en = "NB-B02 · Quotes, Orders and Execution"

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Bid Price/Ask Price"
url = "https://www.investor.gov/introduction-investing/investing-basics/glossary/ask-price"
lang = "en"
locators = [{ locator = "Bid, ask and spread" }]

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Types of Orders"
url = "https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders"
lang = "en"
locators = [{ locator = "Market orders and limit orders" }]

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Report on the Practice of Preferencing"
url = "https://www.sec.gov/reports/report-practice-preferencing"
lang = "en"
locators = [{ locator = "Section V.D, Market Order Execution Costs and Price Improvement Statistics" }]

[[references]]
author = "Albert S. Kyle"
title = "Continuous Auctions and Insider Trading, Econometrica 53(6), 1985"
url = "https://auctions.martinsewell.com/Kyle85.pdf"
lang = "en"
locators = [{ locator = "pp. 1317–1318, a single auction", page = 4 }, { locator = "p. 1319, Theorem 1 and Eq. (2.3)", page = 6 }]

[[references]]
author = "Elia Zarinelli, Michele Treccani, J. Doyne Farmer and Fabrizio Lillo"
title = "Beyond the square root: Evidence for logarithmic dependence of market impact on size and participation rate"
url = "https://arxiv.org/pdf/1412.2152"
lang = "en"
locators = [{ locator = "p. 3, Eq. (1)", page = 3 }, { locator = "p. 7, Eqs. (5)–(6)", page = 7 }, { locator = "p. 16, Section 4.1", page = 16 }, { locator = "p. 35, conclusions", page = 35 }]

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Updated Investor Bulletin: Exchange-Traded Funds (ETFs)"
url = "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-24"
lang = "en"
locators = [{ locator = "How do ETFs work? · Purchase creation units" }]
+++

# 订单簿、买卖价差与执行成本

一只股票上一笔以每股 100 美元成交，现在按这个价格还能买到 300 股吗？刚才那笔卖单可能已经全部成交。要知道现在还有哪些卖单、每个价位能买到多少股，得看**订单簿**。

最低卖价那一档若只有 100 股，想马上买足 300 股，就得看下一档的卖价。至于买家多付了多少钱，还要看拿哪个价格作比较。

## 定义

::: definition [订单簿] {#def-order-book}
**订单簿**记录某一交易场所内某种证券尚未成交的买卖委托，包括方向、价格和剩余数量。行情中按价格汇总显示的挂单构成可见的盘口。行情可能只显示前几档，也可能有不公开显示的委托。
:::

::: definition [买卖价差] {#def-spread}
在同一时刻、同一订单簿上，记最高买价为 $B$，最低卖价为 $A$。设 $0<B<A$。每股的**买卖价差** $S$ 和报价中间价 $M$ 分别为

$$
S=A-B,\qquad M=\frac{A+B}{2}.
$$

以中间价为基准的相对买卖价差为 $S/M$。
:::

::: definition [执行成本] {#def-execution-cost}
一笔订单分 $n$ 次成交，第 $i$ 次成交 $q_i>0$ 股，价格为每股 $p_i$。这笔订单的成交均价为

$$
\bar P=\frac{\sum_{i=1}^{n}q_i p_i}{\sum_{i=1}^{n}q_i}.
$$

本文以订单到达前一刻的报价中间价 $M_0>0$ 为基准，只计已成交部分，不含佣金、税费。买入记 $\epsilon=1$，卖出记 $\epsilon=-1$，单边相对**执行成本**为

$$
C=\epsilon\frac{\bar P-M_0}{M_0}.
$$
:::

## 例子

**买入 300 股的两笔成交.**

假设买家提交一笔 300 股的[[limit-order|限价买单]]，限价为每股 100.05 美元。若有未成交的部分，除非撤单或成交，否则一直挂到当天收盘。下图是买单到达前的盘口。假设只有这一个交易场所，所有挂单都看得见。撮合时价格优先，同价按时间先后，成交价取原有挂单的价格。撮合期间没有其他人下单或撤单。

![买价从高到低为 99.98、99.95 和 99.90 美元，卖价从低到高为 100.02、100.05 和 100.10 美元。两边各档依次为 100、200 和 500 股。买方可按前两档卖价买足 300 股。](#fig-1)
*横看第一行可以读出买卖价差。沿卖盘从上往下看，才知道这笔买单会在哪几档成交。*

按上一笔成交价 100 美元，现在一股也买不到。卖一价为 100.02 美元，只有 100 股可买。余下 200 股要按 100.05 美元买。以美元计，成交均价为

$$
\begin{aligned}
\bar P&=\frac{100\times100.02+200\times100.05}{300}\\
&=100.04.
\end{aligned}
$$

买一和卖一相差 4 美分，中间价是 100 美元。要立即买到第一档的 100 股，每股就得比中间价多付 2 美分。再买入第二档的 200 股，整笔订单的成交均价又比卖一价高了 2 美分。分别以中间价和卖一价为基准，多付的总额为

$$
\begin{aligned}
300(\bar P-M_0)&=12\ \text{美元},\\
300(\bar P-A)&=6\ \text{美元}.
\end{aligned}
$$

以中间价为基准，这笔买单的单边相对执行成本为 $C=0.04/100=0.04\%$，即 4 个基点。投资学笔记的演示从卖一价起算滑点，得到的是第二行的 6 美元。这笔钱已经包含在第一行的 12 美元里。

**有效价差.** 本例的相对买卖价差恰好也是 4 个基点。算买卖价差只用买一和卖一的报价，算执行成本还得看实际成交价。这里沿用订单到达前的中间价，把单边执行成本的两倍称为有效价差。按成交股数加权，这笔买单的每股有效价差和相对有效价差分别为

$$
\begin{aligned}
2(\bar P-M_0)&=0.08\ \text{美元/股},\\
2C&=0.08\%=8\ \text{个基点}.
\end{aligned}
$$

**成交均价与全天均价.** 这笔买单的成交均价只用了两次成交。若要和当天全市场的成交量加权平均价（VWAP）相比，还得取得当天市场上其他成交的价格和股数。

## 性质

**立即成交与排队等待.**

仍从图中的订单簿出发，限价不变，只把买入数量改成 600 股。按前两档报价买到 300 股后，下一档卖价是 100.10 美元，超过限价。余下 300 股会挂在 100.05 美元，成为新的买一，卖一价则升到 100.10 美元。这笔委托先消耗了卖盘的[[liquidity|流动性]]，又给后来的卖家提供了流动性。

这 300 股还在排队时，来了一笔限价不高于 100.05 美元的卖单。若出价更高的买单合计有 $H$ 股，这笔卖单的股数就要超过 $H$，才轮得到这笔买单。要让余下 300 股全部成交，卖单至少要有 $H+300$ 股。

**逆向选择.** 挂出买单后，在哪些时候最容易买到？如果一些卖家先得知了不利消息，他们就更愿意按还没来得及调整的买价卖出。这样一来，买单恰好在股票价值下调时更容易成交，买家等到的低价未必划算。

## 关联

**大额订单与价格冲击.**

如果把一笔大单拆开，分几小时买入，下一笔买单到达时还能买到图中的数量吗？卖家可能撤单，也可能有新的卖家报出更低的价格。要研究价格冲击，就得区分买家支付的成交价与执行期间市场价格的变动。

**净订单流.** 在 Kyle 的单次拍卖模型中，做市商看不到哪些订单来自知情交易者，只能根据知情交易者和噪声交易者合计的净买入量 $y$ 定价。在线性均衡下，若交易前对资产价值的预期为 $p_0$，成交价为

$$
p=p_0+\lambda y,\qquad \lambda>0.
$$

**大单规模与价格冲击.** 另一类经验研究把同一笔大单拆出的多笔交易合在一起，记录市场价格从开始执行到执行结束的相对变动。研究者把买卖方向相同、占该股当日成交量比例相近的大单分在一组，再求组内价格变动的平均值。

设一笔当天执行完的大单共交易 $Q$ 股，该股当日全市场成交 $V$ 股，日收益率的波动率为 $\sigma$。买入记 $\epsilon=1$，卖出记 $\epsilon=-1$。用正负号表示涨跌方向，一种常用的相对价格冲击近似式为

$$
I(Q)\approx\epsilon c\sigma\sqrt{Q/V}.
$$

这里 $c$ 由交易数据估计。Zarinelli 等人研究美国股票大单时发现，平方根近似只在部分规模范围内拟合得较好。市场消息也可能同时带来买单和涨价，不能把一次交易期间的全部涨幅都归因于这笔买单。

**ETF 实物申购.** 把上面的成交均价算法用到 [[etf-creation-redemption-and-arbitrage|ETF 实物申购套利]]，就要同时看多份订单簿。假设一家有权直接向基金申购份额的机构先买齐一篮子股票，交给基金换取 ETF 份额，再到市场上卖出这些份额。买股票要看各只股票的卖盘，卖 ETF 份额要看 ETF 的买盘。按最优报价看似有毛利，按所需数量逐档估算两边的成交均价后，这笔毛利却可能全部消失。要算净利，还得计入申购时应收或应付的现金差额，并扣除费用。

# order books, bid–ask spreads and execution costs

A stock last traded at USD 100. Can the next buyer get 300 shares at that price? The previous trade may have filled the entire sell order. To see which offers are still open and how many shares are available at each price, the buyer needs the **order book**.

If only 100 shares are available at the best ask, the buyer has to look at the next offer to fill the order immediately. How much extra the buyer pays depends on the benchmark.

## Definition

::: definition [Order book] {#def-order-book}
An **order book** records outstanding orders for one security at one trading venue, including the side, price and remaining quantity of each order. A market data feed may aggregate displayed orders by price and show only the first few levels. Some orders are not displayed.
:::

::: definition [Bid–ask spread] {#def-spread}
At a given instant on one order book, let $B$ be the highest bid and $A$ the lowest ask, with $0<B<A$. The **bid–ask spread** per share $S$ and the quote midpoint $M$ are

$$
S=A-B,\qquad M=\frac{A+B}{2}.
$$

The relative spread measured against the midpoint is $S/M$.
:::

::: definition [Execution cost] {#def-execution-cost}
Suppose an order receives $n$ fills of $q_i>0$ shares at prices $p_i$ per share. The average execution price is

$$
\bar P=\frac{\sum_{i=1}^{n}q_i p_i}{\sum_{i=1}^{n}q_i}.
$$

Here the benchmark $M_0>0$ is the quote midpoint just before the order arrives. We measure one-sided relative **execution cost** on the filled quantity only, excluding commissions, fees and taxes. With $\epsilon=1$ for a buy and $\epsilon=-1$ for a sell,

$$
C=\epsilon\frac{\bar P-M_0}{M_0}.
$$
:::

## Examples

**Buying 300 shares in two fills.**

A buyer submits a [[limit-order|limit order]] for 300 shares at USD 100.05. Any unfilled quantity stays on the book for the rest of the trading day unless executed or canceled. The figure shows the book just before the order arrives. Assume a single market with all orders displayed. Better prices have priority, with earlier orders first at each price. Trades execute at the resting order’s price. No other orders arrive or are canceled during matching.

![The three highest bids are USD 99.98, 99.95 and 99.90. The three lowest asks are USD 100.02, 100.05 and 100.10. The sizes on each side are 100, 200 and 500 shares in order. The buy order reaches the first two offers.](#fig-1)
*Read across the first row for the bid–ask spread. Read down the ask side to find the offers that fill the buy order.*

No shares are available at the last trade price of USD 100. The buyer can get only 100 shares at the best ask of USD 100.02. The remaining 200 shares cost USD 100.05 each. In dollars per share, the average execution price is

$$
\begin{aligned}
\bar P&=\frac{100\times100.02+200\times100.05}{300}\\
&=100.04.
\end{aligned}
$$

The best bid and ask are 4 cents apart, with a midpoint of USD 100. The first 100 shares cost 2 cents per share above the midpoint. Buying another 200 shares at the next level brings the average price for the whole order to 2 cents above the best ask. The additional amount paid depends on whether we use the midpoint or the best ask as our benchmark.

$$
\begin{aligned}
300(\bar P-M_0)&=\mathrm{USD}\ 12,\\
300(\bar P-A)&=\mathrm{USD}\ 6.
\end{aligned}
$$

Relative to the midpoint, the one-sided execution cost is $C=0.04/100=0.04\%$, or 4 basis points. The execution example in the investment notes measures slippage from the best ask. That gives the USD 6 on the second line, already included in the USD 12 on the first.

**Effective spread.** The relative quoted spread also happens to be 4 basis points here. It depends only on the best bid and ask, while the one-sided cost depends on actual fills. Here we keep the same arrival midpoint and define the effective spread as twice the one-sided cost. Weighting each fill by the number of shares gives the following spread per share and relative spread for the buy order.

$$
\begin{aligned}
2(\bar P-M_0)&=\mathrm{USD}\ 0.08,\\
2C&=0.08\%=8\ \mathrm{bp}.
\end{aligned}
$$

**Average fill price and daily VWAP.** Only this order’s two fills enter its average execution price. A comparison with the day’s market-wide volume-weighted average price (VWAP) would also require prices and sizes for other trades in the market that day.

## Properties

**Immediate fills and resting orders.**

Start with the original book and increase the order size to 600 shares, keeping the same limit. After the first 300 shares trade, the next offer is at USD 100.10, above the limit. The remaining 300 shares rest at USD 100.05, setting a new best bid. The best ask is now USD 100.10. The order has taken [[liquidity|liquidity]] from sellers and now supplies it to incoming sellers.

Suppose all 300 shares are still on the book when a sell order arrives with a limit of USD 100.05 or less. If bids at higher prices total $H$ shares, the sell order must exceed $H$ shares to reach this bid. It takes at least $H+300$ shares to fill the bid completely.

**Adverse selection.** When is the resting bid most likely to fill? Sellers who learn bad news early may be particularly willing to trade at a bid that has yet to adjust. The buyer is then more likely to get a fill just as the stock’s value falls. Waiting for a better price can be costly.

## Connections

**Large orders and price impact.**

What if the buyer splits a large order into smaller trades over several hours? Sellers may cancel their offers and new sellers may quote lower prices. To study price impact, we need to distinguish the price paid for the shares from the change in the market price during execution.

**Net order flow.** In Kyle’s single-auction model, market makers cannot distinguish informed trades from noise trades. They observe only the combined net buying $y$ of informed and noise traders. In the linear equilibrium, if $p_0$ is the prior expected value of the asset, the clearing price is

$$
p=p_0+\lambda y,\qquad \lambda>0.
$$

**Order size.** A separate empirical approach groups trades made to execute a single investment decision into a metaorder. For each metaorder, researchers measure the relative change in the market price from the start to the end of execution. They average those changes across metaorders on the same side of the market that account for similar fractions of the stock’s daily trading volume.

Let $Q$ be the number of shares traded in a metaorder executed within one day, $V$ the stock’s total trading volume in shares that day and $\sigma$ the volatility of daily returns. With $\epsilon=1$ for a buy and $\epsilon=-1$ for a sell, a common approximation for signed relative price impact is

$$
I(Q)\approx\epsilon c\sigma\sqrt{Q/V}.
$$

The coefficient $c$ is estimated from trading data. In a study of U.S. equities, Zarinelli and coauthors found that the square-root approximation fit well over only part of the range of order sizes. News can induce both buying and a price increase, so a price rise during one order’s execution need not be due entirely to that order.

**In-kind ETF creation.** Estimating execution costs on an [[etf-creation-redemption-and-arbitrage|in-kind ETF creation trade]] requires several order books. Suppose an authorized participant buys a basket of stocks, delivers it to the fund in exchange for ETF shares and sells those shares on the market. It buys the stocks against the offers in each stock’s order book and sells the ETF shares against bids in the ETF’s book. The gross profit implied by the best quotes may disappear once we estimate average fill prices for the quantities required on both sides. Net profit also depends on any cash paid or received at creation and the fees incurred.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[every node/.style={font=\footnotesize},line width=0.5pt]
\definecolor{bid}{HTML}{176455}
\definecolor{ask}{HTML}{933F1C}
\node[text=bid,font=\small] at (1.94,4.10) {买盘};
\node[text=ask,font=\small] at (6.06,4.10) {卖盘};
\draw[black!25] (4,0.54)--(4,4.40);
\foreach \x in {0.05,4.17}{
 \node at (\x+0.87,3.48) {股数};
 \node at (\x+2.89,3.48) {价格（美元）};
}
\fill[bid!7] (0.06,0.62) rectangle (3.82,3.16);
\fill[ask!6] (4.18,0.62) rectangle (7.94,3.16);
\fill[orange!27] (4.18,1.48) rectangle (7.94,3.16);
\foreach \y/\q/\p/\r in {2.74/100/99.98/100.02,1.90/200/99.95/100.05,1.05/500/99.90/100.10}{
 \node[text=bid] at (0.92,\y) {$\q$};
 \node at (2.94,\y) {$\p$};
 \node[text=ask] at (5.04,\y) {$\q$};
 \node at (7.06,\y) {$\r$};
}
\draw[ask,line width=1.15pt] (4.18,3.16)--(4.18,1.48);
\node at (4,0.10) {橙色两档合计 300 股};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[every node/.style={font=\footnotesize},line width=0.5pt]
\definecolor{bid}{HTML}{176455}
\definecolor{ask}{HTML}{933F1C}
\node[text=bid,font=\small] at (1.94,4.10) {Bids};
\node[text=ask,font=\small] at (6.06,4.10) {Asks};
\draw[black!25] (4,0.54)--(4,4.40);
\foreach \x in {0.05,4.17}{
 \node at (\x+0.87,3.48) {Shares};
 \node at (\x+2.89,3.48) {Price (USD)};
}
\fill[bid!7] (0.06,0.62) rectangle (3.82,3.16);
\fill[ask!6] (4.18,0.62) rectangle (7.94,3.16);
\fill[orange!27] (4.18,1.48) rectangle (7.94,3.16);
\foreach \y/\q/\p/\r in {2.74/100/99.98/100.02,1.90/200/99.95/100.05,1.05/500/99.90/100.10}{
 \node[text=bid] at (0.92,\y) {$\q$};
 \node at (2.94,\y) {$\p$};
 \node[text=ask] at (5.04,\y) {$\q$};
 \node at (7.06,\y) {$\r$};
}
\draw[ask,line width=1.15pt] (4.18,3.16)--(4.18,1.48);
\node at (4,0.10) {The two highlighted offers total 300 shares};
\end{tikzpicture}
```
