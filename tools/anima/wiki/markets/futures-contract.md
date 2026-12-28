+++
order = 22
catalog_order = 554
related = ["margin-collateral", "hedging", "portfolio-beta", "perpetual-futures", "binary-option"]
aliases = ["期货"]
keywords = ["期货展期", "期货平仓", "现金交割", "实物交割", "合约乘数", "index futures", "mark to market", "futures roll", "MES", "Micro E-mini"]
passages = [
  { url = "/learning/stochastic.pdf#page=155", order = 129 },
  { url = "/learning/stochastic.pdf#page=156", order = 130, example = true },
  { url = "/zh/notebook/settlement-margin-cash/#nb-b03-margin", order = 284 },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=155"
zh = "随机过程与金融市场 PDF"
en = "Stochastic Processes and Financial Markets PDF"

[[sources]]
collection = "notebook"
url = "/zh/notebook/settlement-margin-cash/"
zh = "NB-B03 · 保证金、对冲与期间现金"
en = "NB-B03 · Margin, Hedging and Interim Cash"

[[references]]
title = "Mark-to-Market"
author = "CME Group"
url = "https://www.cmegroup.com/education/courses/introduction-to-futures/mark-to-market"
lang = "en"
locators = [
  { locator = "Daily settlement price and daily profit or loss" },
]

[[references]]
title = "Margin: Know What's Needed"
author = "CME Group"
url = "https://www.cmegroup.com/education/courses/introduction-to-futures/margin-know-what-is-needed"
lang = "en"
locators = [
  { locator = "Types of Futures Margin" },
]

[[references]]
title = "Get to Know Futures Expiration and Settlement"
author = "CME Group"
url = "https://www.cmegroup.com/education/courses/introduction-to-futures/get-to-know-futures-expiration-and-settlement"
lang = "en"
locators = [
  { locator = "Expiration and settlement" },
]

[[references]]
author = "CME Group"
title = "Definition of a Futures Contract"
url = "https://www.cmegroup.com/education/courses/introduction-to-futures/definition-of-a-futures-contract"
lang = "en"
locators = [{ locator = "What is a Futures Contract?" }]

[[references]]
author = "CME Group"
title = "Money Calculations for CME-cleared Futures and Options"
url = "https://www.cmegroup.com/clearing/files/CME-Money-Calculations-Futures-and-Options.pdf"
lang = "en"
locators = [{ locator = "pp. 1–2, Variation calculations for futures", page = 1 }]

[[references]]
author = "CME Group"
title = "Micro E-mini Equity Index Futures: Frequently Asked Questions"
url = "https://www.cmegroup.com/articles/faqs/micro-e-mini-equity-index-futures-frequently-asked-questions.html"
lang = "en"
locators = [{ locator = "Questions 2, 3 and 6, multiplier and product code" }, { locator = "Questions 9–10 and 14, settlement prices and margin" }]

[[references]]
author = "CME Group"
title = "CME Rulebook, Chapter 353, Micro E-mini Standard and Poor’s 500 Stock Price Index Futures"
url = "https://www.cmegroup.com/content/dam/cmegroup/rulebook/CME/IV/350/353/353.pdf"
lang = "en"
locators = [
  { locator = "p. 1, Rules 35301 and 35302.B", page = 1 },
  { locator = "pp. 3–4, Rule 35303.A–B", page = 3 },
]

[[references]]
author = "CME Clearing"
title = "Advisory 26-119, Clearing Cycles for CME Clearing"
url = "https://www.cmegroup.com/content/dam/cmegroup/notices/clearing/2026/03/chadv26-119.pdf"
lang = "en"
locators = [
  { locator = "pp. 1–2, questions 1–2 and 5, regular clearing cycles and timing", page = 1 },
  { locator = "p. 2, questions 8–10, settlement, client payments and additional cycles", page = 2 },
]

[[references]]
author = "CME Group"
title = "Understanding Futures Expiration & Contract Roll"
url = "https://www.cmegroup.com/education/courses/introduction-to-futures/understanding-futures-expiration-contract-roll"
lang = "en"
locators = [{ locator = "Offset the Position" }, { locator = "Rollover" }]
+++

# 期货合约

假设你买入一张股指期货，当天的结算价低于买入价。合约明明还有几个月才到期，为什么这笔亏损当天就记入了账户？

期货合约约定了何时到期，持仓盈亏却要逐日结算。即使打算一直持有到期，你也可能中途就得往账户里补钱。

## 定义

::: definition [期货合约] {#def-futures-contract}
**期货合约**（futures contract）是在交易所交易、由中央对手方清算的标准化衍生品合约。交易所规定标的、合约单位、到期月份和交割方式。交易者买入开仓就建立了多头头寸，卖出开仓则建立了空头头寸。

到期仍未平仓的多空双方都有履约义务。实物交割时，空头按约定交付标的物，多头支付货款并接收标的物。现金结算时，双方按合约规定的最终结算价结清余下的差额。
:::

::: definition [股指期货] {#def-index-futures}
**股指期货**（stock index futures）是以股票指数为标的、以现金结算的期货。设期货报价为 $F$ 点，合约乘数为每点 $m$ 美元，则一张合约的名义金额为
$$
N=mF\quad\text{（美元）}.
$$
:::

::: definition [逐日盯市] {#def-daily-marking}
期货的**逐日盯市**（daily marking to market）是指每个交易日按交易所公布的结算价计算持仓盈亏，并通过清算系统收付相应款项。

设以 $P$ 点买入一张股指期货，此后持仓不变。合约乘数为每点 $m$ 美元，开仓当天记为第 1 天，第 $t$ 个交易日的结算价为 $F_t$ 点。不计费用和舍入差异，多头每日盈亏（美元）为
$$
\begin{aligned}
\Delta\Pi_1&=m(F_1-P),\\
\Delta\Pi_t&=m(F_t-F_{t-1}),\quad t\ge 2.
\end{aligned}
$$
正数表示收款，负数表示付款。同价开仓的空头盈亏符号相反。
:::

## 例子

**两天的结算.**

芝加哥商业交易所（CME）的 Micro E-mini S&P 500 股指期货（MES）每点对应 5 美元。假设以 4,000 点买入一张，开仓时的名义金额为 $5\times4{,}000=20{,}000$ 美元。开仓须按要求缴纳[[margin-collateral|保证金]]，无须支付这 2 万美元。

假设第一天的结算价为 3,960 点，第二天升到 4,020 点。两天都持有这张合约，不计费用和利息。每天记入账户的净盈亏（美元）为

$$
\begin{aligned}
\Delta\Pi_1&=5(3{,}960-4{,}000)=-200,\\
\Delta\Pi_2&=5(4{,}020-3{,}960)=+300.
\end{aligned}
$$

第一天的 200 美元亏损已经从账户中扣除，第二天的盈亏就从 3,960 点算起。若从 4,000 点算到 4,020 点，得到的是两天的累计盈利

$$
5(4{,}020-4{,}000)=-200+300=100\ \text{美元}.
$$

要是第二天只往账户里记入这 100 美元，就把第一天的亏损扣了两次。

## 性质

**保证金账户.**

两天合计虽有盈利，第一天的亏损却得先付。假设经纪商要求初始保证金为 1,500 美元，维持保证金为 1,400 美元。账户余额一旦低于维持保证金，就得补回初始保证金水平。假设你开仓时存入 1,500 美元，账户里没有其他持仓。

![账户原有 1,500 美元，首日结算后剩 1,300 美元，低于 1,400 美元的维持要求。补入 200 美元后，次日再赚 300 美元，余额升至 1,800 美元。](#fig-1)
*虚线标出触发补款的门槛。蓝色箭头表示交易者另行存入的资金，红色和绿色箭头分别表示持仓亏损和盈利。*

第一天结算后，账户余额只比维持保证金少 100 美元，但恢复到初始保证金水平就得补入 200 美元。第二天结算后，从账户余额中扣除两次存款，得出的交易盈利正好与前面的计算相符。

$$
1{,}800-(1{,}500+200)=100\ \text{美元}.
$$

若没能及时补款，经纪商可能强行平仓。一旦在价格回升前平仓，你就赚不到图中第二天的 300 美元。

图中按交易日记账，资金实际收付的时间另有安排。CME Clearing 每天对期货进行盘中和日终两轮常规清算，必要时还可增加轮次。每轮清算，CME Clearing 都会与清算会员结算盯市盈亏。日终一轮的款项在下一营业日收付。清算会员则依规确定何时向客户收款或付款。

## 关联

**平仓、展期与交割.**

第二天结算后，若不想再持有这张合约，可以在同一账户卖出一张到期月份相同的 MES，了结原有的多头头寸。这就叫**平仓**。假设在下次结算前以 4,030 点卖出，平仓时又赚了 $5(4{,}030-4{,}020)=50$ 美元，累计盈利 150 美元。

如果一直持有到期，这张 MES 合约就以现金结算。交易所通常采用 S&P 500 指数的特别开盘报价（SOQ）作为最终结算价。计算这项报价时，用的是各成分股当天的开盘价。由于此前的盈亏已逐日结算，到期时只须结清从上次结算价到最终结算价的盈亏。

若要在这张合约到期后继续持有多头，可以在近月合约停止交易前卖出平仓，同时买入一张较远月份的合约开仓。这种换月操作称为**展期**（roll）。

空头展期时，买卖方向正好相反。持有股票的基金经理可以卖出股指期货，降低组合的[[portfolio-beta|市场 Beta]]。若股指期货随股票组合一起下跌，空头的盈利就能抵消部分股票损失。要把这笔[[hedging|对冲]]延续下去，基金经理就要买回近月合约，同时卖出远月合约。

[[perpetual-futures|永续合约]]没有固定到期日，无须为维持头寸而定期换月。这类合约通常用资金费来调节合约价格与现货价格之间的偏离。

# futures contract

Suppose you buy an index futures contract and the day’s settlement price is below your entry price. The contract has months to run. Why does the loss show up in your account that same day?

A futures contract has a set expiry date, but gains and losses on an open position are settled daily. You may need to deposit more cash well before expiry.

## Definition

::: definition [Futures contract] {#def-futures-contract}
A **futures contract** is a standardized, exchange-traded derivative cleared through a central counterparty. The exchange specifies the underlying, contract unit, expiry month and settlement terms. Buying to open creates a long position. Selling to open creates a short position.

Both sides have obligations if the contract remains open at expiry. With physical delivery, the seller delivers the underlying and the buyer pays for it and takes delivery. With cash settlement, the two sides settle the remaining difference in cash using the final settlement price determined under the contract rules.
:::

::: definition [Stock index futures] {#def-index-futures}
**Stock index futures** are cash-settled futures on a stock market index. For a futures quote of $F$ points and a contract multiplier of $m$ US dollars per point, the notional amount of one contract is
$$
N=mF\quad\text{(USD)}.
$$
:::

::: definition [Daily marking to market] {#def-daily-marking}
**Daily marking to market** of a futures position means calculating its gain or loss at the exchange’s daily settlement price and transferring that amount in cash through the clearing system.

Suppose you buy one index futures contract at $P$ points and hold it unchanged. The multiplier is $m$ US dollars per point. Let $F_t$ denote the settlement price in points on trading day $t$, with the trade date as day 1. Ignoring fees and rounding, the daily gain or loss on the long position in US dollars is
$$
\begin{aligned}
\Delta\Pi_1&=m(F_1-P),\\
\Delta\Pi_t&=m(F_t-F_{t-1}),\quad t\ge 2.
\end{aligned}
$$
A positive amount is a receipt and a negative amount a payment. A short position opened at the same price has the opposite cash flows.
:::

## Examples

**Two days of settlement.**

On the Chicago Mercantile Exchange (CME), each point on a Micro E-mini S&P 500 futures contract (MES) is worth USD 5. Suppose you buy one contract at 4,000 points. Its initial notional amount is $5\times4{,}000=20{,}000$ US dollars. To open the position, you post the required [[margin-collateral|margin]]. You do not pay the full USD 20,000.

Suppose the settlement price is 3,960 points on day one and 4,020 on day two. You hold the position throughout. Ignoring fees and interest, the net mark-to-market amounts for the two trading days, in US dollars, are

$$
\begin{aligned}
\Delta\Pi_1&=5(3{,}960-4{,}000)=-200,\\
\Delta\Pi_2&=5(4{,}020-3{,}960)=+300.
\end{aligned}
$$

Your account already reflects the USD 200 loss on day one, so the calculation for day two starts at 3,960. Measuring the change from 4,000 to 4,020 gives the cumulative gain over both days,

$$
5(4{,}020-4{,}000)=-200+300=100\ \text{USD}.
$$

Crediting only that USD 100 on day two would count the first day’s loss twice.

## Properties

**The margin account.**

Despite the overall gain, you have to cover the first day’s loss. Suppose your broker requires USD 1,500 in initial margin and USD 1,400 in maintenance margin. If the balance falls below the maintenance requirement, you must restore it to the initial margin level. In the chart, you deposit USD 1,500 when you open the position and hold no other positions in the account.

![The account balance falls from USD 1,500 to USD 1,300 after the first day’s loss, below the USD 1,400 maintenance requirement. The trader deposits USD 200. A USD 300 gain on day two brings the balance to USD 1,800.](#fig-1)
*The dashed line marks the threshold for a margin call. The blue arrow shows the additional cash deposit. The red and green arrows show the trading loss and gain.*

After day one you are only USD 100 below the maintenance requirement, but you need to deposit USD 200 to restore the initial margin. Subtracting both deposits from the balance after day two confirms the trading profit calculated earlier.

$$
1{,}800-(1{,}500+200)=100\ \text{USD}.
$$

If you fail to meet the margin call in time, your broker may liquidate the position. If that happens before the recovery, you miss out on the USD 300 gain on day two.

The chart groups gains and losses by trading day. Cash can change hands on a different schedule. CME Clearing runs two regular clearing cycles each day for its futures clearing members, one intraday and one at the end of the day. It may run additional cycles as needed. Both regular cycles include mark-to-market payments. Funds for the end-of-day cycle settle on the next business day. Each clearing member sets its own payment schedule with clients, subject to the applicable rules.

## Connections

**Closing, rolling and delivery.**

To **close** the long position after day two, sell one MES contract with the same expiry in the same account. If you sell at 4,030 before the next settlement, you earn another $5(4{,}030-4{,}020)=50$ US dollars, bringing your total gain to USD 150.

If you hold MES to expiry, the contract settles in cash. The exchange normally uses the Special Opening Quotation (SOQ) of the S&P 500 as the final settlement price. The SOQ uses the opening price of each stock in the index on that day. Because earlier gains and losses have already been settled, the last cash flow covers only the change from the previous settlement price to the final one.

To stay long beyond the current expiry, sell the nearby contract before it stops trading and simultaneously buy a contract with a later expiry. This is a **roll**.

Rolling a short position reverses the trades. For example, a fund manager holding stocks can sell index futures to reduce the portfolio’s [[portfolio-beta|market beta]]. If futures prices fall along with the stocks, gains on the short position offset some of the losses on the stocks. To extend this [[hedging|hedge]], the manager buys back the nearby contract and sells a later-dated one.

[[perpetual-futures|Perpetual futures]] have no fixed expiry, so there is no need to roll a position to keep it open. These contracts typically use funding payments to keep their prices close to spot.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[>=Stealth, line cap=round, line join=round]
  \definecolor{gain}{HTML}{176455}
  \definecolor{loss}{HTML}{A42E21}
  \definecolor{fund}{HTML}{28548A}
  \draw[loss!75,dashed] (-.16,1.28) -- (8.04,1.28);
  \node[right,anchor=west,text=loss,font=\small] at (4.84,.87) {维持保证金 $1{,}400$};
  \foreach \x/\y/\v/\col in {0.48/1.95/{1{,}500}/black,2.83/0.61/{1{,}300}/loss,5.13/1.95/{1{,}500}/fund,7.48/3.96/{1{,}800}/gain}{
    \fill[\col] (\x,\y) circle (1.65pt);
    \node[above=4.5pt,text=\col] at ({\x-0.22*(\x>5 && \x<6)},\y) {$\v$};
  }
  \draw[loss,->,thick] (.53,1.92) -- (2.73,.66);
  \draw[fund,->,thick] (2.90,.65) -- (5.03,1.89);
  \draw[gain,->,thick] (5.20,2.01) -- (7.39,3.88);
  \node[above,text=loss] at (1.88,1.65) {$-200$};
  \node[above,text=fund] at (3.70,1.71) {$+200$};
  \node[above,text=gain] at (5.85,3.03) {$+300$};
  \node[font=\small,anchor=west] at (-.19,4.19) {账户余额（美元）};
  \node[font=\small] at (.48,.02) {开仓};
  \node[font=\small] at (2.83,.02) {首日结算};
  \node[font=\small,text=fund] at (5.13,.02) {补入资金};
  \node[font=\small] at (7.48,.02) {次日结算};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[>=Stealth, line cap=round, line join=round]
  \definecolor{gain}{HTML}{176455}
  \definecolor{loss}{HTML}{A42E21}
  \definecolor{fund}{HTML}{28548A}
  \draw[loss!75,dashed] (-.16,1.28) -- (8.04,1.28);
  \node[right,anchor=west,text=loss,font=\small] at (4.84,.87) {Maintenance $1{,}400$};
  \foreach \x/\y/\v/\col in {0.48/1.95/{1{,}500}/black,2.83/0.61/{1{,}300}/loss,5.13/1.95/{1{,}500}/fund,7.48/3.96/{1{,}800}/gain}{
    \fill[\col] (\x,\y) circle (1.65pt);
    \node[above=4.5pt,text=\col] at ({\x-0.22*(\x>5 && \x<6)},\y) {$\v$};
  }
  \draw[loss,->,thick] (.53,1.92) -- (2.73,.66);
  \draw[fund,->,thick] (2.90,.65) -- (5.03,1.89);
  \draw[gain,->,thick] (5.20,2.01) -- (7.39,3.88);
  \node[above,text=loss] at (1.88,1.65) {$-200$};
  \node[above,text=fund] at (3.70,1.71) {$+200$};
  \node[above,text=gain] at (5.85,3.03) {$+300$};
  \node[font=\small,anchor=west] at (-.19,4.19) {Balance (USD)};
  \node[font=\small] at (.48,.02) {Open};
  \node[font=\small] at (2.83,.02) {Day 1};
  \node[font=\small,text=fund] at (5.13,.02) {Deposit};
  \node[font=\small] at (7.48,.02) {Day 2};
\end{tikzpicture}
```
