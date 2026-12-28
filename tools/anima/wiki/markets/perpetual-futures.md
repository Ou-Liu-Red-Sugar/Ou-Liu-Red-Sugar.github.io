+++
order = 23
catalog_order = 555
related = ["futures-contract", "margin-collateral", "binary-option", "hedging"]
aliases = ["永续期货", "永续掉期", "perpetual swap", "perp"]
keywords = ["资金费用", "期现价差", "永续合约资金费", "funding fee", "perpetual contract", "basis risk"]
passages = [
  { url = "/learning/stochastic.pdf#page=157", order = 131 },
  { url = "/learning/stochastic.pdf#page=158", order = 132, example = true },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=157"
zh = "随机过程与金融市场 PDF"
en = "Stochastic Processes and Financial Markets PDF"

[[references]]
title = "Understanding Funding Rates in Perpetual Futures and Their Impact"
author = "Coinbase"
url = "https://www.coinbase.com/learn/perpetual-futures/understanding-funding-rates-in-perpetual-futures"
lang = "en"
locators = [
  { locator = "Why Do Funding Rates Exist?" },
]

[[references]]
title = "Global Derivatives Glossary"
author = "Coinbase"
url = "https://help.coinbase.com/en/coinbase/derivatives/global-derivatives-glossary"
lang = "en"
locators = [
  { locator = "Funding fee, Mark price, Perpetual Futures and Unrealized PnL" },
]

[[references]]
author = "OKX"
title = "永续资金费规则"
url = "https://www.okx.com/zh-hans/help/perps-funding-fee-mechanism"
lang = "zh"
locators = [{ locator = "资金费率计算，2026 年 10 月 28 日更新" }, { locator = "资金费用计算，U 本位永续合约" }]

[[references]]
author = "OKX"
title = "Perpetual funding fee mechanism"
url = "https://www.okx.com/help/perps-funding-fee-mechanism"
lang = "en"
locators = [{ locator = "Funding rate calculation, 28 October 2026" }, { locator = "Funding fee calculation, USDT-margined/USDC-margined perpetual futures" }]

[[references]]
author = "OKX"
title = "Mark price and Last price"
url = "https://www.okx.com/help/ii-mark-price-and-last-price"
lang = "en"
locators = [{ locator = "§§ 1 and 2.1, mark price for futures and perpetuals" }]

[[references]]
author = "Bybit"
title = "USDC Perpetual Session Settlement Mechanism"
url = "https://www.bybit.com/en/help-center/article/USDC-Perpetual-Session-Settlement-Mechanism"
lang = "en"
locators = [{ locator = "Settlement cycle, mark price and entry price reset, 19 March 2026" }]
+++

# 永续合约

以每单位 100 美元的价格买入永续合约，又按原价卖出平仓。假设不收交易手续费，这笔交易为什么还会亏钱？

永续合约没有固定到期日，但多空双方通常要定期结算资金费。如果持仓期间只参加了一次结算，恰好是多头向空头付款，那么按原价平仓的多头就亏了这笔钱。

## 定义

::: definition [永续合约] {#def-perpetual}
**永续合约**（perpetual futures 或 perpetual swap，简称 perp）是跟踪标的资产价格、没有固定到期日的衍生品合约。只要满足[[margin-collateral|保证金]]等持仓要求，交易者就可以继续持有头寸，无须定期展期。

本文讨论用同一币种报价和结算的线性永续合约。若每张合约对应 $a$ 单位标的，买入开仓 $n$ 张，合约多头就对应 $q=na$ 单位标的。以美元报价为例，合约价格每单位上涨 1 美元，多头的价格收益为 $q$ 美元，资金费另计。
:::

::: definition [标记价格] {#def-mark-price}
**标记价格**（mark price）是交易平台按合约规则计算的持仓估值参考价。平台可用它计算未实现盈亏、检查保证金是否充足。交易者实际平仓的成交价可能与标记价格不同。
:::

::: definition [资金费率] {#def-funding-rate}
**资金费率**（funding rate）是每次结算时用于计算资金费的比率，以持仓名义金额为基数。按这里的符号约定，费率为正时多头向空头付款，为负时空头向多头付款，为零时双方都不付款。
:::

::: definition [资金费] {#def-funding}
**资金费**（funding payment）是永续合约多空双方按合约规则定期收付的款项。设本次结算所用的持仓名义金额为 $N$，当期资金费率为 $r$。以收款为正、付款为负，同等规模的多头和空头各自的资金费现金流为
$$
A_{\rm long}=-Nr,\qquad A_{\rm short}=Nr.
$$
若线性合约按结算时的标记价格 $M$ 计费，持仓规模为 $q>0$ 单位标的，则 $N=qM$。
:::

## 例子

**按原价平仓.**

假设开头的合约用美元报价和结算，多头持仓对应 100 单位标的，期间只参加了一次资金费结算。合约按标记价格计算名义金额。结算时，标记价格恰好也为每单位 100 美元，名义金额就是 1 万美元。若当期资金费率为 $+0.01\%$，多头的资金费现金流（美元）为

$$
-100\times100\times0.01\%=-1.
$$

![名义金额为 1 万美元。费率为正 0.01% 时多头付给空头 1 美元，费率为负 0.01% 时空头付给多头 1 美元。](#fig-1)
*两行表示同一次结算的两种假设。箭头从付款方指向收款方。*

按图中第一种情形，多头以原价平仓，净亏 1 美元。若只把平仓价改为每单位 103 美元，扣除这笔资金费后，多头赚了

$$
100(103-100)-1=299\ \text{美元}.
$$

即使持仓张数不变，每次结算时的标记价格和资金费率也可能不同。设多头持仓始终对应 $q$ 单位标的，开仓和平仓的成交价分别为 $F_0$ 和 $F_T$。记第 $j$ 次资金费结算所用的名义金额为 $N_j$，费率为 $r_j$。求和时只计入这笔持仓实际参加的各次结算。不计交易手续费和资金时间价值，多头的总损益为

$$
\Pi_{\rm long}=q(F_T-F_0)-\sum_j N_jr_j.
$$

有些合约还会分段结算价格变动带来的盈亏。以 Bybit 的 USDC 永续合约为例，平台在结算资金费的同时，还会把持仓的未实现盈亏计入钱包余额，再按当时的标记价格重设剩余头寸的平均开仓价。资金费与持仓盈亏分开计算。

假设持仓数量不变，中途只按标记价格 $M$ 重设一次开仓价，最后一段算到实际平仓价 $F_T$。两段的价格盈亏合计为

$$
\begin{aligned}
&q(M-F_0)+q(F_T-M)\\
&\qquad=q(F_T-F_0).
\end{aligned}
$$

若中途增减仓，就要按各笔成交价和每段实际持仓量分别计算。

## 性质

**资金费率与期现价差.**

有固定到期日的[[futures-contract|期货合约]]到期时要交割标的物或按规定的价格现金结算。永续合约没有这样的日期。为了让合约价格贴近现货价格，交易平台通常用资金费调节持有多头和空头的相对成本。

假如合约价格持续高于现货价格，资金费率又为正，多头持仓就要付费，空头则能收款。这会促使一部分多头卖出平仓，也会吸引新的空头卖出开仓。卖盘增加，有助于缩小合约相对现货的溢价。

那么，看最新一笔成交价就能判断谁付钱吗？以 OKX 为例，平台要根据一段时间内的平均溢价指数、利率项和费率上下限确定资金费率。即便平均溢价指数为零，利率项仍可能使资金费率为正。

## 关联

**买入现货，做空永续合约.**

再看图中收到 1 美元资金费的空头。假设交易者开仓时还买入了等量现货。如果合约和现货每单位都上涨 3 美元，空头的亏损就正好由现货的盈利抵消。如果两者每单位下跌同样多，空头的盈利也恰好能抵消现货的亏损。若每单位上涨的金额不同呢？

设交易者买入 $q$ 单位现货，同时做空对应 $q$ 单位标的的线性永续合约，平仓时再同时卖掉现货。记合约的开仓价和平仓价分别为 $F_0$ 和 $F_T$，现货的买入价和卖出价分别为 $S_0$ 和 $S_T$。每单位期现价差为 $b=F-S$。空头收取的资金费记为正，支付的记为负。不计其他收支，两笔交易合计的损益为

$$
\begin{aligned}
\Pi & =q(S_T-S_0)-q(F_T-F_0)\\
&\quad+\sum_j N_jr_j\\
&=q(b_0-b_T)+\sum_j N_jr_j.
\end{aligned}
$$

仍以 100 单位为例。建仓时现货和合约都是每单位 100 美元。平仓时合约涨到 103 美元，现货只涨到 102.98 美元。每单位期现价差扩大了 0.02 美元，空头收到的 1 美元资金费不足以弥补这笔损失。

$$
100(0-0.02)+1=-1\ \text{美元}.
$$

假设现货和合约分属两个账户，现货的浮盈不能用作合约的保证金。合约价格上涨时，空头可能需要另行补款。若来不及补款，空头就可能在价差缩小之前被强行平仓。

## 补充

### OKX 的八小时资金费率

以下采用 OKX 于 2026 年 10 月 28 日更新的永续资金费规则，只考虑每八小时结算一次的合约。平台根据合约的深度加权买卖价和现货指数价格，逐分钟计算溢价指数。过去八小时的 480 个观测值按时间先后分别取权重 1 至 480，越近的观测值权重越大。收付资金费时采用前一分钟算出的费率。

记溢价指数的加权平均值为 $p$，利率项为 $i=0.01\%$。平台根据 $i$ 与 $p$ 的差额调整 $p$，调整量 $d$ 的绝对值不超过 $c=0.05\%$。再按合约的费率下限 $L$ 和上限 $U$ 确定当期资金费率 $r$。

$$
\begin{aligned}
d&=\min(c,\max(-c,i-p)),\\
r&=\min(U,\max(L,p+d)).
\end{aligned}
$$

假设这八小时的平均溢价指数 $p=0$。此时利率项使调整量 $d=0.01\%$。只要这个数落在 $[L,U]$ 内，资金费率就是 $+0.01\%$，多头仍要向空头付款。

资金费率决定每单位名义金额收付多少，标记价格则用来计算线性合约的持仓名义金额。计算标记价格时，OKX 用的是合约最优买卖报价的中点。记时刻 $t$ 的报价中点为 $H_t$，现货指数价格为 $I_t$，$\operatorname{MA}$ 表示移动平均，则标记价格为

$$
M_t=I_t+\operatorname{MA}(H-I)_t.
$$

这样可以减小个别异常成交价对是否强行平仓的影响。

# perpetual futures

Suppose you go long a perpetual contract at USD 100 per unit and close at the same price. How can the trade still lose money if there are no trading fees?

Perpetual futures have no fixed expiry, but longs and shorts typically exchange periodic funding payments. Suppose you hold the position through just one funding event and the long pays the short. With no gain or loss on price, your loss equals the funding payment.

## Definition

::: definition [Perpetual futures] {#def-perpetual}
A **perpetual futures contract** (also called a **perpetual swap** or **perp**) is a derivative that tracks the price of an underlying asset and has no fixed expiry. Traders who meet [[margin-collateral|margin]] and other holding requirements can maintain their positions without rolling them.

Here we consider linear contracts quoted and settled in the same currency. If each contract represents $a$ units of the underlying, a long position in $n$ contracts covers $q=na$ units. For a dollar-denominated contract, a USD 1 rise in the quoted price per unit gives the long a gain of $q$ dollars before funding.
:::

::: definition [Mark price] {#def-mark-price}
The **mark price** is a reference price calculated under the venue’s rules to value open positions. A venue may use it to measure unrealized profit or loss and check margin requirements. The price at which you can close a position may differ from the mark.
:::

::: definition [Funding rate] {#def-funding-rate}
The **funding rate** is the signed amount of funding exchanged per unit of notional for a given funding period. Under the convention used here, longs pay shorts at a positive rate and shorts pay longs at a negative rate. No payment is due at a rate of zero.
:::

::: definition [Funding payment] {#def-funding}
A **funding payment** is a periodic transfer between the longs and shorts in a perpetual contract. Let $N$ be the notional used at one funding event and $r$ the rate for that period. With receipts positive and payments negative, the cash flows on equally sized positions are
$$
A_{\rm long}=-Nr,\qquad A_{\rm short}=Nr.
$$
For a linear contract that uses the mark price $M$ at the funding event, a position covering $q>0$ units of the underlying has a notional of $N=qM$.
:::

## Examples

**Closing at the entry price.**

Suppose the long in the opening example covers 100 units of the underlying. The contract is quoted and settled in US dollars. You hold it through one funding event. The mark price used to calculate funding also happens to be USD 100 per unit, giving a notional of USD 10,000. At a funding rate of $+0.01\%$, your funding cash flow in US dollars is

$$
-100\times100\times0.01\%=-1.
$$

![On a USD 10,000 position, the long pays the short USD 1 at a funding rate of +0.01%. At −0.01% the short pays the long USD 1.](#fig-1)
*The two rows show alternative rates for a single funding event. Arrows point from payer to recipient.*

In the first case, the long loses USD 1 even though the entry and exit prices are the same. Holding the funding payment constant and raising the exit price to USD 103 per unit gives a net gain of

$$
100(103-100)-1=299\ \text{USD}.
$$

Both the mark price and the funding rate can change from one funding event to the next even if the number of contracts stays the same. Suppose you hold a long position covering a constant $q$ units. Let $F_0$ and $F_T$ be your entry and exit prices. At funding event $j$, let $N_j$ be the notional and $r_j$ the signed rate. The sum includes only the funding events that apply to your position. Ignoring trading fees and the time value of money, your total profit or loss is

$$
\Pi_{\rm long}=q(F_T-F_0)-\sum_j N_jr_j.
$$

Some contracts also settle gains and losses from price changes periodically. For example, at each funding event for its USDC perpetuals, Bybit credits unrealized gains to the wallet balance or deducts unrealized losses. It then resets the average entry price of the remaining position to the current mark. Funding is calculated separately.

Suppose the size of the long position stays constant and the entry price resets just once, at a mark price of $M$. The final period ends at the actual exit price $F_T$. The gains and losses from the two periods add up to

$$
\begin{aligned}
&q(M-F_0)+q(F_T-M)\\
&\qquad=q(F_T-F_0).
\end{aligned}
$$

If you add to or reduce the position, use the actual trade prices and the quantity held in each period.

## Properties

**Funding and the futures–spot spread.**

A dated [[futures-contract|futures contract]] calls for delivery of the underlying or cash settlement under the contract rules at expiry. A perpetual has no such date. To keep the contract price close to spot, venues typically use funding to change the relative cost of holding long and short positions.

Suppose the contract trades persistently above spot and the funding rate is positive. Longs pay to hold their positions and shorts receive those payments. Some longs may sell to close their positions, and new sellers may enter the market to go short. The additional selling pressure can narrow the premium over spot.

Can you tell who pays from the latest trade alone? On OKX, the funding rate depends on an average premium index, an interest component and limits on the rate. The interest component can make the rate positive even when the average premium index is zero.

## Connections

**Long spot, short the perpetual.**

Consider the trader who receives USD 1 on the short position in the chart. Suppose this trader buys the same quantity of the underlying in the spot market when opening the short. If both prices rise by USD 3 per unit, the gain on spot offsets the loss on the short. If both prices fall by the same amount, the gain on the short offsets the loss on spot. What if the two prices rise by different amounts?

Let each position cover $q$ units of the underlying. The trader sells the spot holdings when closing the short. Let $F_0$ and $F_T$ denote the entry and exit prices of the perpetual and $S_0$ and $S_T$ the corresponding spot prices. Define the spread per unit as $b=F-S$. Count funding received by the short as positive and funding paid as negative. Ignoring other cash flows, the combined profit or loss is

$$
\begin{aligned}
\Pi & =q(S_T-S_0)-q(F_T-F_0)\\
&\quad+\sum_j N_jr_j\\
&=q(b_0-b_T)+\sum_j N_jr_j.
\end{aligned}
$$

Take 100 units again. Both prices start at USD 100 per unit. At exit, the perpetual trades at USD 103 and spot at USD 102.98. The spread has widened by USD 0.02 per unit. The USD 1 funding receipt falls short of covering the loss.

$$
100(0-0.02)+1=-1\ \text{USD}.
$$

If the spot holdings are in a separate account and unrealized gains there cannot serve as collateral for the short, a rise in the perpetual price may trigger a margin call. A trader who cannot meet that call may have the short liquidated before the spread narrows again.

## Supplements

### An eight-hour funding rate on OKX

Consider perpetual contracts with an eight-hour funding interval under the OKX rules updated on 28 October 2026. Each minute, OKX calculates a premium index from the contract’s impact bid and ask prices and the spot index price. It assigns weights from 1 to 480 to the observations over the past eight hours, giving the most recent observation the greatest weight. Funding payments use the rate calculated in the minute before assessment.

Let $p$ be the weighted average premium index and $i=0.01\%$ the interest component. The gap between $i$ and $p$ determines the adjustment $d$, whose magnitude is capped at $c=0.05\%$. Applying the contract’s lower and upper limits, $L$ and $U$, gives the funding rate $r$ for the period.

$$
\begin{aligned}
d&=\min(c,\max(-c,i-p)),\\
r&=\min(U,\max(L,p+d)).
\end{aligned}
$$

Suppose the average premium index over the eight hours is $p=0$. Then $d=0.01\%$. If that value lies within $[L,U]$, the funding rate is $+0.01\%$ and longs still pay shorts.

The rate determines the payment per unit of notional. For a linear perpetual on OKX, the notional depends on the mark price, which uses the midpoint of the best bid and ask. Let $H_t$ denote that midpoint at time $t$, $I_t$ the spot index price and $\operatorname{MA}$ a moving average. The mark price is

$$
M_t=I_t+\operatorname{MA}(H-I)_t.
$$

This helps limit the effect of isolated trades at unusual prices on liquidation decisions.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[>=Stealth, line cap=round]
  \definecolor{cost}{HTML}{92351D}
  \definecolor{gain}{HTML}{176455}
  \node at (0,2.72) {多头（美元）};
  \node at (3.38,2.72) {资金费率};
  \node at (6.76,2.72) {空头（美元）};
  \draw[black!35] (-.8,2.31) -- (7.56,2.31);
  \node at (3.38,1.86) {$+0.01\%$};
  \node at (3.38,.46) {$-0.01\%$};
  \node[text=cost] at (0,1.41) {$-1$};
  \node[text=gain] at (6.76,1.41) {$+1$};
  \node[text=gain] at (0,.01) {$+1$};
  \node[text=cost] at (6.76,.01) {$-1$};
  \draw[thick,->,cost] (.54,1.41) -- (6.20,1.41);
  \draw[thick,->,gain] (6.20,.01) -- (.54,.01);
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[>=Stealth, line cap=round]
  \definecolor{cost}{HTML}{92351D}
  \definecolor{gain}{HTML}{176455}
  \node at (0,2.72) {Long (USD)};
  \node at (3.38,2.72) {Funding rate};
  \node at (6.76,2.72) {Short (USD)};
  \draw[black!35] (-.8,2.31) -- (7.56,2.31);
  \node at (3.38,1.86) {$+0.01\%$};
  \node at (3.38,.46) {$-0.01\%$};
  \node[text=cost] at (0,1.41) {$-1$};
  \node[text=gain] at (6.76,1.41) {$+1$};
  \node[text=gain] at (0,.01) {$+1$};
  \node[text=cost] at (6.76,.01) {$-1$};
  \draw[thick,->,cost] (.54,1.41) -- (6.20,1.41);
  \draw[thick,->,gain] (6.20,.01) -- (.54,.01);
\end{tikzpicture}
```
