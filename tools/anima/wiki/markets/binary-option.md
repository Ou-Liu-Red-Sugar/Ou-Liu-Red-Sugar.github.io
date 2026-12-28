+++
order = 32
catalog_order = 563
related = ["call-option", "perpetual-futures", "risk-neutral-measure", "conditional-expectation"]
aliases = ["数字期权", "digital option", "二元看涨期权", "Cash-or-nothing call", "市场隐含概率", "Market-implied probability"]
keywords = ["cash-or-nothing option", "binary call", "digital call", "现金结算二元期权", "看涨二元期权", "事件合约"]
passages = [
  { url = "/learning/stochastic.pdf#page=163", order = 133 },
  { url = "/learning/stochastic.pdf#page=164", order = 134, example = true },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=163"
zh = "随机过程与金融市场 PDF"
en = "Stochastic Processes and Financial Markets PDF"

[[references]]
title = "Binary Options"
author = "U.S. Securities and Exchange Commission"
url = "https://www.investor.gov/introduction-investing/investing-basics/glossary/binary-options"
lang = "en"
locators = [
  { locator = "Opening paragraph" },
]

[[references]]
author = "Augusto Blanc-Blocquel, Luis Ortiz-Gracia and Rodolfo Oviedo"
title = "Hedging At-the-money Digital Options Near Maturity"
url = "https://diposit.ub.edu/bitstreams/b0ba7ed0-9cb9-41b0-b1cc-e3ddb129f489/download"
lang = "en"
locators = [{ locator = "§2.1, digital call price and delta", page = 3 }, { locator = "§3, bull spread, equations (20)–(21)", page = 8 }]

[[references]]
author = "Martin Haugh"
title = "The Black-Scholes Model"
url = "https://www.columbia.edu/~mh2078/FoundationsFE/BlackScholes.pdf"
lang = "en"
locators = [{ locator = "§1.1, Martingale Pricing", page = 2 }]
+++

# 二元期权

一份期权约定，若到期日股票收盘价高于 100 美元，持有人就能收到 10 美元，否则一分也收不到。无论股价收在 101 美元还是 130 美元，持有人拿到的都是 10 美元。这种合约称为**二元期权**，也叫数字期权。

## 定义

::: definition [二元期权] {#def-binary}
设 $E$ 是合约约定的事件，到期日 $T$ 可以判定它是否发生。本文讨论支付固定现金的**二元期权**。若 $E$ 发生，持有人在 $T$ 收到约定的金额 $A>0$，否则收不到钱。记持有人到期所得为 $X_T$，则
$$
X_T=A\mathbf 1_E.
$$
指示函数 $\mathbf 1_E$ 在事件 $E$ 发生时取 1，否则取 0。
:::

::: definition [二元看涨期权] {#def-binary-call}
记标的资产在到期日 $T$ 的结算价为 $S_T$，行权价为 $K$。本文的欧式**二元看涨期权**（cash-or-nothing call）只在结算价高于行权价时支付固定金额 $A>0$。持有人到期所得为
$$
X_T^{>}=A\mathbf 1_{\{S_T>K\}}.
$$
结算价恰好等于行权价时，持有人收不到这笔钱。
:::

::: definition [市场隐含概率] {#def-implied-probability}
若约定的事件 $E$ 发生，一份二元期权在到期日 $T$ 支付固定金额 $A>0$，否则不支付。记该期权在时刻 $t<T$ 的无套利模型价格为 $V_t$。一张同币种的无风险零息债券在 $T$ 支付一个货币单位，在 $t$ 的价格为 $D(t,T)>0$。这份期权给出的**市场隐含概率**为
$$
p_t^{\mathrm{imp}}(E)=\frac{V_t}{A D(t,T)}.
$$
:::

## 例子

**到期支付与买方损益.**

拿一份普通欧式[[call-option|看涨期权]]和开头那份二元看涨期权比较。两份期权的行权价都是 100 美元，都按同一只股票在同一到期日的收盘价结算。普通看涨期权对应一股，收盘价高于行权价时，买方收到两者的差额。二元看涨期权在相同条件下固定支付 10 美元。

![到期股价不高于 100 美元时，两份期权都不付钱。股价高于 100 美元时，实线在支付 10 美元处保持水平，虚线随股价逐元上升，二者在股价 110 美元处相交。](#fig-binary)
*股价恰好收在 100 美元时，二元看涨期权支付 0 美元，图中用实心点标出。收在 110 美元时，两份期权都付 10 美元。*

股价收在 101 美元时，普通看涨期权只付 1 美元。收在 130 美元时，它就付 30 美元，反过来比二元期权多付 20 美元。

买方能赚多少，还要看买入时付了多少权利金。假设买方以 4 美元买入二元看涨期权并持有到期，利率为零，不计交易费用。收到 10 美元就净赚 6 美元，收不到就亏掉 4 美元。

若买方估计到期日收盘价高于 100 美元的概率为 $p$，据此算出的期望净损益（美元）为
$$
6p-4(1-p)=10p-4.
$$
当 $p=40\%$ 时，买方的期望净损益恰好为零。

## 性质

**价格中的概率.**

在零利率下，按定义算出的市场隐含概率也是 $4/10=40\%$。这是否意味着到期日收盘价高于 100 美元的实际概率就是 40%？

设市场无摩擦，无风险利率确定，$\mathcal F_t$ 表示时刻 $t$ 已知的信息。以现金账户为计价资产，取与市场价格相容的[[risk-neutral-measure|风险中性测度]] $Q$。在 $Q$ 下对到期支付取[[conditional-expectation|条件期望]]，再贴现到 $t$，就得到期权价格。指示函数的条件期望恰好是相应事件的条件概率，因此
$$
\begin{aligned}
V_t&=D(t,T)\,\mathbb E_Q[A\mathbf 1_E\mid\mathcal F_t]\\
&=A D(t,T)\,Q(E\mid\mathcal F_t).
\end{aligned}
$$
由此可见，市场隐含概率是 $Q$ 下的条件概率，未必等于实际概率。若利率随机，定义中的比值应解释为 $T$ 远期测度下的条件概率。这个测度以到期日为 $T$ 的无风险零息债券为计价资产。

**三种收盘价.** 仍取零利率。设股票现价为 100 美元，从现在到到期日都不除息，到期日收盘价只可能是 90、100 或 110 美元。假设这三种结果的风险中性概率依次为 40%、20%、40%。按这组概率定价，股票现价（美元）恰好为
$$
90\times0.4+100\times0.2+110\times0.4=100.
$$
只有收在 110 美元时，二元看涨期权才支付 10 美元，所以它的价格为 $10\times0.4=4$ 美元。

假如三种收盘价的实际概率依次为 30%、20%、50%，这份期权就有 50% 的概率付款。以 4 美元买入，买方的期望净收益为 $10\times0.5-4=1$ 美元。只有当实际概率高于 40% 时，买方才有正的期望净收益。

## 关联

**行权价处的支付与看涨价差.**

把条款中的“高于”改成“不低于”，持有人就多了一笔只在 $S_T=K$ 时才能收到的现金。记两份期权的价格分别为 $V_t^{>}$ 和 $V_t^{\ge}$。在利率确定时，二者的价格差为
$$
V_t^{\ge}-V_t^{>}=A D(t,T)\,Q(S_T=K\mid\mathcal F_t).
$$
在三种收盘价的例子里，股价恰好收在 100 美元的风险中性概率为 20%。这一改动使价格增加 $10\times0.2=2$ 美元，从 4 美元变成 6 美元。

即使市场上只有普通欧式看涨期权的报价，也能据此给出两份二元期权价格的上下界。选两份这样的看涨期权，每份对应同一只股票的一股，到期日相同，按同一收盘价结算。买入行权价较低的那份，卖出行权价较高的那份，就构成一组看涨价差。

到期股价在两个行权价之间时，只有行权价较低的期权会付款。股价每高 1 美元，多头就多收 1 美元。股价高于两个行权价后，每再高 1 美元，多头多收 1 美元，空头也要多付 1 美元。两笔新增的款项恰好抵消，所以一组价差的最高支付额就是两个行权价之差。

图中的虚线组合用 95 和 100 美元两个行权价，实线组合用 100 和 105 美元。每组价差最多支付 5 美元，所以每个组合都买入两份行权价较低的看涨期权，卖出两份行权价较高的看涨期权，把最高支付额定在 10 美元。

![虚线组合的支付额在股价从 95 升到 100 美元时由 0 增至 10 美元，实线组合的支付额则在 100 到 105 美元间由 0 增至 10 美元。](#fig-spreads)
*股价收在 100 美元时，虚线组合已经付足 10 美元，实线组合支付 0 美元。*

不论股价收在哪里，实线组合付得都不会比“高于”合约多，虚线组合付得都不会比“不低于”合约少。在同一个无套利定价模型里，实线组合的价格就给出下界，虚线组合的价格给出上界。

记同一标的、同一到期日、行权价为 $k$ 的普通欧式看涨期权在 $t$ 的价格为 $C_t(k)$。设两个行权价相差 $h$，其中 $0<h<K$。要让最高支付额为 $A$，每个组合需持有 $A/h$ 组价差。记两种组合的价格分别为 $L_h$ 和 $U_h$，则
$$
\begin{aligned}
L_h&=\frac Ah[C_t(K)-C_t(K+h)],\\
U_h&=\frac Ah[C_t(K-h)-C_t(K)].
\end{aligned}
$$
因此
$$
L_h\le V_t^{>}\le V_t^{\ge}\le U_h.
$$

在三种收盘价的例子里，按同一组风险中性概率计算，行权价分别为 95、100、105 美元的普通看涨期权价格依次为 7、4、2 美元。图中两个组合的价格（美元）为
$$
\begin{aligned}
L_5&=2(4-2)=4,\\
U_5&=2(7-4)=6.
\end{aligned}
$$
股价只可能收在 90、100 或 110 美元，都不会落在两段斜线中间。三个价位上，实线组合与“高于”合约的支付完全相同，虚线组合与“不低于”合约的支付也完全相同。因此本例中两份二元期权的价格恰好分别等于下界和上界。

如果能不断缩小行权价间距 $h$，并按比例增加份数，图中的两段斜线就会越来越陡。固定任一 $S_T\ne K$，当 $h$ 足够小时，两个组合的支付都与二元期权相同。恰在 $K$ 处，实线组合始终付 0，虚线组合始终付 $A$。

由于各组合的支付都在 0 和 $A$ 之间，可用[[convergence-theorems-of-integration|控制收敛定理]]求贴现条件期望的极限，得到
$$
\lim_{h\downarrow0}L_h=V_t^{>},\qquad
\lim_{h\downarrow0}U_h=V_t^{\ge}.
$$
给定当前信息，两个极限相同的充要条件是 $Q(S_T=K\mid\mathcal F_t)=0$。

## 补充

### 买卖报价与成交成本

《随机过程与金融市场》§6.3.2 中的一份事件合约在事件发生时支付 1，否则不支付。它的最优买价为 0.57，最优卖价为 0.63，最近成交价为 0.61。由于存在[[market-microstructure-orders|买卖价差]]，按零利率把买卖报价换算成隐含概率，得到一个区间
$$
[57\%,63\%].
$$

其中 57% 来自买价，63% 来自卖价。若卖一档至少有 100 份，立即买入 100 份要付 63。按买卖报价的中点 0.60 估算，成本就少算了 3。

不计费用，事件发生时买方净赚 37，否则净亏 63。若买方估计事件发生的概率为 $p$，期望净损益为
$$
37p-63(1-p)=100p-63.
$$
只有当买方估计的概率高于 63% 时，按卖价买入的期望净损益才为正。

### 临近到期的 Delta

图一中，若到期日收盘价恰好等于行权价，二元看涨期权就不支付。哪怕收盘价只高出 1 美分，持有人也能收到 10 美元。临近到期时，如果股价接近行权价，股价的微小变动就可能使期权价格大幅变化。

在不分红股票的 [[black-scholes-formula|Black–Scholes 模型]]中，设当前股价 $S>0$，行权价 $K>0$，距到期还有 $\tau=T-t>0$ 年，无风险连续复利年利率 $r$ 和年化波动率 $\sigma>0$ 为常数。记 $\Phi$ 和 $\phi$ 分别为标准正态分布的分布函数和密度，令
$$
d_2=\frac{\log(S/K)+(r-\sigma^2/2)\tau}{\sigma\sqrt{\tau}}.
$$
在风险中性测度下，给定当前股价，到期股价服从对数正态分布，高于 $K$ 的概率为 $\Phi(d_2)$。将固定支付额 $A$ 代入定价式，再对当前股价求偏导，可得二元看涨期权的价格和 [[option-greeks|Delta]]
$$
\begin{aligned}
V_t^{>}&=Ae^{-r\tau}\Phi(d_2),\\
\Delta&=\frac{\partial V_t^{>}}{\partial S}
=\frac{Ae^{-r\tau}\phi(d_2)}{S\sigma\sqrt{\tau}}.
\end{aligned}
$$
让剩余期限 $\tau$ 趋于零。若股价固定在 $K$，则 $d_2\to0$，分子趋于正数，Delta 趋于正无穷。若股价固定在其他正值，$\phi(d_2)$ 比 $\sqrt{\tau}$ 更快地趋于零，Delta 也趋于零。

# binary option

An option pays USD 10 if a stock closes above USD 100 on the expiry date and nothing otherwise. Whether the stock closes at USD 101 or USD 130, the holder receives the same USD 10. This is a **binary option**, also known as a digital option.

## Definition

::: definition [Binary option] {#def-binary}
Let $E$ be a specified event whose outcome is known by expiry $T$, and let $A>0$ be a fixed cash amount. The **binary option** considered here pays the holder $A$ at $T$ if $E$ occurs and nothing otherwise. Its payoff is
$$
X_T=A\mathbf 1_E,
$$
where the indicator $\mathbf 1_E$ equals one if $E$ occurs and zero otherwise.
:::

::: definition [Cash-or-nothing call] {#def-binary-call}
Let $S_T$ denote the settlement price of the underlying at expiry $T$ and $K$ the strike. The European **cash-or-nothing call** considered here pays a fixed amount $A>0$ only if $S_T>K$. Its payoff is
$$
X_T^{>}=A\mathbf 1_{\{S_T>K\}}.
$$
The holder receives nothing if the settlement price equals the strike.
:::

::: definition [Market-implied probability] {#def-implied-probability}
Let $V_t$ be the arbitrage-free model price at $t<T$ of a binary option paying $A>0$ at $T$ if event $E$ occurs and zero otherwise. Let $D(t,T)>0$ be the price at $t$ of a risk-free zero-coupon bond paying one unit of the same currency at $T$. The **market-implied probability** of $E$ from this contract is
$$
p_t^{\mathrm{imp}}(E)=\frac{V_t}{A D(t,T)}.
$$
:::

## Examples

**Payoff and profit.**

Compare the binary call that pays USD 10 with a standard European [[call-option|call]] on one share. Both contracts have a strike of USD 100 and use the closing price of the same stock on the same expiry date for settlement. The standard call pays the amount by which the closing price exceeds the strike, if any.

![Both calls pay zero at or below USD 100. Above USD 100 the solid line stays at USD 10 while the dashed line rises dollar for dollar. The lines cross at a stock price of USD 110.](#fig-binary)
*The filled circle at USD 100 shows that the binary call pays zero when the stock closes exactly at the strike. At USD 110 both calls pay USD 10.*

At a closing price of USD 101, the standard call pays just USD 1. At USD 130, it pays USD 30, or USD 20 more than the binary.

The buyer’s profit also depends on the premium. Suppose the buyer pays USD 4 for the binary call and holds it to expiry. At zero interest and with no trading fees, the buyer earns USD 6 if the option pays out and loses USD 4 otherwise.

If the buyer assigns probability $p$ to a close above USD 100, the buyer’s expected profit in dollars is
$$
6p-4(1-p)=10p-4.
$$
The trade breaks even in expectation at $p=40\%$.

## Properties

**The probability implied by the price.**

At zero interest the market-implied probability is also $4/10=40\%$. Is that the actual probability of a close above USD 100 at expiry?

Assume a frictionless market and deterministic interest rates. Let $\mathcal F_t$ represent the information available at $t$. Take a [[risk-neutral-measure|risk-neutral measure]] $Q$ consistent with market prices, using the money market account as numeraire. Under $Q$, the price at $t$ is the discounted [[conditional-expectation|conditional expectation]] of the payoff. The conditional expectation of an indicator is the conditional probability of its event, so
$$
\begin{aligned}
V_t&=D(t,T)\,\mathbb E_Q[A\mathbf 1_E\mid\mathcal F_t]\\
&=A D(t,T)\,Q(E\mid\mathcal F_t).
\end{aligned}
$$
The implied probability is therefore a conditional probability under $Q$. It need not equal the actual probability. With stochastic interest rates, the ratio in the definition gives the conditional probability under the $T$-forward measure, which uses the risk-free zero-coupon bond maturing at $T$ as numeraire.

**Three possible closing prices.** Keep interest rates at zero. Suppose the stock is worth USD 100, does not go ex-dividend from now through expiry and can close at USD 90, USD 100 or USD 110 at expiry. Assume the risk-neutral probabilities are 40%, 20% and 40%, respectively. These probabilities reproduce today’s stock price in dollars,
$$
90\times0.4+100\times0.2+110\times0.4=100.
$$
Only a close at USD 110 triggers the binary call, so its price is $10\times0.4=4$ dollars.

Now suppose the actual probabilities are 30%, 20% and 50%, respectively. The chance of a payout is then 50%, and buying at USD 4 gives an expected profit of $10\times0.5-4=1$ dollar. For the buyer to earn a positive expected profit, the actual probability of a payout must exceed 40%.

## Connections

**Payoffs at the strike and call spreads.**

Changing “above” to “at or above” adds a payment only when $S_T=K$. Denote the prices of the two contracts by $V_t^{>}$ and $V_t^{\ge}$, respectively. With deterministic interest rates, the price difference is
$$
V_t^{\ge}-V_t^{>}=A D(t,T)\,Q(S_T=K\mid\mathcal F_t).
$$
In the three-state example, the risk-neutral probability of a close at USD 100 is 20%. The change adds $10\times0.2=2$ dollars to the price, raising it from USD 4 to USD 6.

Even if only standard European calls are quoted, we can use their prices to bound both binary prices. Take two calls on one share of the same stock with the same expiry and settlement price. Buying the call with the lower strike and selling the one with the higher strike creates a bull call spread.

Between the two strikes, only the lower-strike call pays out. Each additional dollar in the closing stock price adds a dollar to the long call’s payoff. Above the higher strike, each extra dollar received on the long call is matched by an extra dollar owed on the short call. The maximum payoff on the spread is therefore the difference between the strikes.

The dashed line in the chart uses strikes of USD 95 and USD 100. The solid line uses USD 100 and USD 105. Each spread pays at most USD 5. To bring the maximum payout to USD 10, each position holds two long calls at the lower strike and two short calls at the higher strike.

![The dashed spread’s payoff rises from zero to USD 10 as the stock price rises from USD 95 to USD 100. The solid spread’s payoff rises from zero to USD 10 between USD 100 and USD 105.](#fig-spreads)
*At a closing price of USD 100, the dashed line shows the full USD 10 payout and the solid line shows zero.*

At every closing price, the position shown by the solid line pays no more than the “above” contract. The one shown by the dashed line pays no less than the “at or above” contract. In a common arbitrage-free model, their prices therefore give lower and upper bounds.

Let $C_t(k)$ be the price at $t$ of a standard European call on the same stock with the same expiry and strike $k$. With a gap $h$ between strikes, where $0<h<K$, each position requires $A/h$ spreads for a maximum payout of $A$. The two positions cost
$$
\begin{aligned}
L_h&=\frac Ah[C_t(K)-C_t(K+h)],\\
U_h&=\frac Ah[C_t(K-h)-C_t(K)].
\end{aligned}
$$
It follows that
$$
L_h\le V_t^{>}\le V_t^{\ge}\le U_h.
$$

In the three-state example, the same risk-neutral probabilities give call prices of USD 7, USD 4 and USD 2 at strikes of USD 95, USD 100 and USD 105, respectively. The two positions in the chart cost, in dollars,
$$
\begin{aligned}
L_5&=2(4-2)=4,\\
U_5&=2(7-4)=6.
\end{aligned}
$$
None of the three possible closing prices lies strictly inside either sloping segment. Each position therefore matches its corresponding binary payoff in every state, and both bounds are exact.

Now suppose we can narrow the gap $h$ arbitrarily and scale each position accordingly. The two sloping segments get steeper. For any fixed $S_T\ne K$, both positions match the binary payoffs once $h$ is small enough. At $K$, the position shown by the solid line always pays zero and the one shown by the dashed line always pays $A$.

All the payoffs lie between zero and $A$. Applying the [[convergence-theorems-of-integration|dominated convergence theorem]] to their discounted conditional expectations gives
$$
\lim_{h\downarrow0}L_h=V_t^{>},\qquad
\lim_{h\downarrow0}U_h=V_t^{\ge}.
$$
Given the information available at $t$, the two limits coincide if and only if $Q(S_T=K\mid\mathcal F_t)=0$.

## Supplements

### Bid, ask and execution cost

In §6.3.2 of Stochastic Processes and Financial Markets, an event contract pays one unit if the event occurs and zero otherwise. The best bid is 0.57, the best ask is 0.63 and the last trade was at 0.61. At zero interest, the [[market-microstructure-orders|bid–ask spread]] gives a range of implied probabilities
$$
[57\%,63\%].
$$

The lower endpoint comes from the bid and the upper endpoint from the ask. If at least 100 contracts are offered at the best ask, buying 100 immediately costs 63. Using the midpoint of 0.60 would understate that cost by 3.

Ignoring fees, the buyer earns 37 if the event occurs and loses 63 otherwise. If the buyer assigns probability $p$ to the event, expected profit is
$$
37p-63(1-p)=100p-63.
$$
The buyer therefore expects a profit only if that estimate exceeds 63%.

### Delta close to expiry

In the first chart, the binary call pays nothing if the stock closes exactly at the strike on the expiry date. If it closes just one cent higher, the holder receives USD 10. Near expiry, even a small move in the stock price around the strike can cause a large change in the option price.

In the [[black-scholes-formula|Black–Scholes model]] for a stock paying no dividends, let $S>0$ be the spot price, $K>0$ the strike and $\tau=T-t>0$ the time to expiry in years. The continuously compounded annual risk-free rate $r$ and annualized volatility $\sigma>0$ are constant. Let $\Phi$ and $\phi$ denote the standard normal distribution function and density. Write
$$
d_2=\frac{\log(S/K)+(r-\sigma^2/2)\tau}{\sigma\sqrt{\tau}}.
$$
Under the risk-neutral measure, conditional on today’s stock price, the stock price at expiry is lognormal and exceeds $K$ with probability $\Phi(d_2)$. For a binary call with fixed payout $A$, the price and its sensitivity to spot, [[option-greeks|delta]], are
$$
\begin{aligned}
V_t^{>}&=Ae^{-r\tau}\Phi(d_2),\\
\Delta&=\frac{\partial V_t^{>}}{\partial S}
=\frac{Ae^{-r\tau}\phi(d_2)}{S\sigma\sqrt{\tau}}.
\end{aligned}
$$
As $\tau$ tends to zero with spot fixed at $K$, $d_2$ tends to zero. The numerator tends to a positive constant, so delta grows without bound. At any other fixed positive spot, $\phi(d_2)$ goes to zero faster than $\sqrt{\tau}$, so delta tends to zero.

# 图源 / Figure sources

```tikz fig-binary zh
\begin{tikzpicture}[line cap=round,every node/.style={font=\normalsize,inner sep=1pt}]
\definecolor{bin}{HTML}{00634D}
\definecolor{ord}{HTML}{983F21}
\draw[bin,line width=1.4pt] (-.60,5.10)--(.04,5.10);
\node[anchor=west] at (.17,5.10){二元看涨期权};
\draw[ord,densely dashed,line width=1.15pt] (3.36,5.10)--(4,5.10);
\node[anchor=west] at (4.13,5.10){普通看涨期权};
\node[anchor=west] at (-.65,4.46){到期支付（美元）};
\foreach \p in {0,10,20,30}{
 \node[anchor=east] at (-.12,{.125*\p}){$\p$};
 \draw[black!25] (0,{.125*\p})--(6.72,{.125*\p});
}
\draw[black!50] (0,-.18)--(0,3.88);
\draw[black!50] (0,0)--(6.72,0);
\foreach \v in {90,100,110,120,130}{
 \draw[black!50] ({.168*(\v-90)},0)--++(0,-.14);
 \node[anchor=north] at ({.168*(\v-90)},-.27){$\v$};
}
\draw[black!55,densely dotted,line width=.75pt] (3.36,1.25)--(3.36,0);
\draw[bin,line width=1.8pt] (0,0)--(1.68,0) (1.68,1.25)--(6.72,1.25);
\draw[ord,densely dashed,line width=1.12pt] (0,0)--(1.68,0)--(6.72,3.75);
\fill[bin] (1.68,0) circle (2.7pt);
\draw[bin,fill=white,line width=1.0pt] (1.68,1.25) circle (2.9pt);
\fill[black!80] (3.36,1.25) circle (2.4pt);
\node at (3.36,-1.0){到期股价（美元）};
\end{tikzpicture}
```

```tikz fig-binary en
\begin{tikzpicture}[line cap=round,every node/.style={font=\normalsize,inner sep=1pt}]
\definecolor{bin}{HTML}{00634D}
\definecolor{ord}{HTML}{983F21}
\draw[bin,line width=1.4pt] (-.60,5.10)--(.04,5.10);
\node[anchor=west] at (.17,5.10){Binary call};
\draw[ord,densely dashed,line width=1.15pt] (3.36,5.10)--(4,5.10);
\node[anchor=west] at (4.13,5.10){Standard call};
\node[anchor=west] at (-.65,4.46){Payoff at expiry (USD)};
\foreach \p in {0,10,20,30}{
 \node[anchor=east] at (-.12,{.125*\p}){$\p$};
 \draw[black!25] (0,{.125*\p})--(6.72,{.125*\p});
}
\draw[black!50] (0,-.18)--(0,3.88);
\draw[black!50] (0,0)--(6.72,0);
\foreach \v in {90,100,110,120,130}{
 \draw[black!50] ({.168*(\v-90)},0)--++(0,-.14);
 \node[anchor=north] at ({.168*(\v-90)},-.27){$\v$};
}
\draw[black!55,densely dotted,line width=.75pt] (3.36,1.25)--(3.36,0);
\draw[bin,line width=1.8pt] (0,0)--(1.68,0) (1.68,1.25)--(6.72,1.25);
\draw[ord,densely dashed,line width=1.12pt] (0,0)--(1.68,0)--(6.72,3.75);
\fill[bin] (1.68,0) circle (2.7pt);
\draw[bin,fill=white,line width=1.0pt] (1.68,1.25) circle (2.9pt);
\fill[black!80] (3.36,1.25) circle (2.4pt);
\node at (3.36,-1.0){Stock price at expiry (USD)};
\end{tikzpicture}
```

```tikz fig-spreads zh
\begin{tikzpicture}[line cap=round,every node/.style={font=\normalsize,inner sep=1pt}]
\definecolor{lower}{HTML}{00634D}
\definecolor{upper}{HTML}{983F21}
\draw[upper,densely dashed,line width=1.15pt] (-.60,4.46)--(.08,4.46);
\node[anchor=west] at (.2,4.46){95 与 100};
\draw[lower,line width=1.4pt] (3.28,4.46)--(3.96,4.46);
\node[anchor=west] at (4.08,4.46){100 与 105};
\node[anchor=west] at (-.65,3.81){价差组合的到期支付（美元）};
\foreach \p in {0,5,10}{
 \node[anchor=east] at (-.12,{.30*\p}){$\p$};
 \draw[black!25] (0,{.30*\p})--(6.72,{.30*\p});
}
\draw[black!50] (0,-.17)--(0,3.13);
\draw[black!50] (0,0)--(6.72,0);
\foreach \v in {90,95,100,105,110}{
 \draw[black!50] ({.336*(\v-90)},0)--++(0,-.14);
 \node[anchor=north] at ({.336*(\v-90)},-.25){$\v$};
}
\draw[black!60,densely dotted,line width=.75pt] (3.36,3)--(3.36,0);
\draw[lower,line width=1.8pt] (0,0)--(3.36,0)--(5.04,3)--(6.72,3);
\draw[upper,densely dashed,line width=1.12pt] (0,0)--(1.68,0)--(3.36,3)--(6.72,3);
\fill[lower] (3.36,0) circle (2.7pt);
\fill[upper] (3.36,3) circle (2.7pt);
\node at (3.36,-.97){到期股价（美元）};
\end{tikzpicture}
```

```tikz fig-spreads en
\begin{tikzpicture}[line cap=round,every node/.style={font=\normalsize,inner sep=1pt}]
\definecolor{lower}{HTML}{00634D}
\definecolor{upper}{HTML}{983F21}
\draw[upper,densely dashed,line width=1.15pt] (-.60,4.46)--(.08,4.46);
\node[anchor=west] at (.2,4.46){95 and 100};
\draw[lower,line width=1.4pt] (3.28,4.46)--(3.96,4.46);
\node[anchor=west] at (4.08,4.46){100 and 105};
\node[anchor=west] at (-.65,3.81){Call spread payoff at expiry (USD)};
\foreach \p in {0,5,10}{
 \node[anchor=east] at (-.12,{.30*\p}){$\p$};
 \draw[black!25] (0,{.30*\p})--(6.72,{.30*\p});
}
\draw[black!50] (0,-.17)--(0,3.13);
\draw[black!50] (0,0)--(6.72,0);
\foreach \v in {90,95,100,105,110}{
 \draw[black!50] ({.336*(\v-90)},0)--++(0,-.14);
 \node[anchor=north] at ({.336*(\v-90)},-.25){$\v$};
}
\draw[black!60,densely dotted,line width=.75pt] (3.36,3)--(3.36,0);
\draw[lower,line width=1.8pt] (0,0)--(3.36,0)--(5.04,3)--(6.72,3);
\draw[upper,densely dashed,line width=1.12pt] (0,0)--(1.68,0)--(3.36,3)--(6.72,3);
\fill[lower] (3.36,0) circle (2.7pt);
\fill[upper] (3.36,3) circle (2.7pt);
\node at (3.36,-.97){Stock price at expiry (USD)};
\end{tikzpicture}
```
