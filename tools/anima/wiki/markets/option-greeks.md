+++
order = 5
catalog_order = 501
related = ["hedging", "black-scholes-formula", "ito-lemma", "implied-volatility", "call-option", "quadratic-variation"]
aliases = ["期权希腊字母", "Greeks", "option Greeks", "希腊值", "Delta 对冲", "delta hedging"]
keywords = ["Delta", "Gamma", "Vega", "Theta", "Rho", "Vanna", "pin risk", "Gamma 对冲", "期权希腊字母与曲率对冲", "option Greeks and convexity"]
passages = [
  { url = "/notes/from-binomial-trees-to-black-scholes/#curvature-and-gamma", order = 12 },
  { url = "/zh/notebook/credit-tail-risk-hedging/#nb-p05-tail-puts", order = 183 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/credit-tail-risk-hedging/"
zh = "NB-P05 · 信用与尾部风险对冲"
en = "NB-P05 · Credit and Tail-Risk Hedging"

[[references]]
author = "Martin Haugh"
title = "The Black-Scholes Model"
url = "https://www.columbia.edu/~mh2078/FoundationsFE/BlackScholes.pdf"
lang = "en"
locators = [{ locator = "§3, The Greeks, pp. 7–10", page = 7 }, { locator = "§4, Delta Hedging, pp. 11–12", page = 11 }]

[[references]]
author = "The Options Industry Council"
title = "Understanding Options Greeks"
url = "https://www.optionseducation.org/advancedconcepts/understanding-options-greeks"
lang = "en"
locators = [{ locator = "Theta, Vega and Rho" }]

[[references]]
author = "The Options Industry Council"
title = "Options Glossary"
url = "https://www.optionseducation.org/referencelibrary/optionsglossary?filter=V"
lang = "en"
locators = [{ locator = "Vanna" }]

[[references]]
author = "University of Minnesota"
title = "Lecture 4. The Greeks and Volatility Smiles"
url = "https://www-users.cse.umn.edu/~spirn/5076/Lecture4.pdf"
lang = "en"
locators = [{ locator = "Making a Portfolio Gamma Neutral, pp. 6–7", page = 6 }]

[[references]]
author = "The Options Industry Council"
title = "Options Assignment"
url = "https://www.optionseducation.org/referencelibrary/faq/options-assignment"
lang = "en"
locators = [{ locator = "Are options automatically assigned when they are in-the-money at expiration?" }]

[[references]]
author = "FINRA"
title = "Rule 2360. Options"
url = "https://www.finra.org/rules-guidance/rulebooks/finra-rules/2360"
lang = "en"
locators = [{ locator = "(b)(23)(A)(i)–(iii)" }]

[[references]]
author = "Interactive Brokers"
title = "Exercise and Assignment"
url = "https://www.interactivebrokers.com/campus/trading-lessons/exercise-and-assignment/"
lang = "en"
locators = [{ locator = "What is pin risk?" }]
+++

# 期权希腊字母与 Delta 对冲

同一只股票有两种行权价不同的[[call-option|看涨期权]]，每张合约都对应 100 股。假设股价立即上涨 0.10 美元，其他条件不变。按各自的 Delta 作一阶估算，第一种合约每张约涨 5.20 美元，第二种约涨 2 美元。买入一张期权时，要同时卖空多少股，才能让股票空头的损失大致抵消这笔收益？

股价若上涨 0.10 美元，每卖空一股就亏 0.10 美元。因此，买入第一种期权要卖空约 52 股，买入第二种则只需卖空约 20 股。两种期权的 Delta 分别约为 0.52 和 0.20。股价小幅变动时，每股期权价格的变动额与股价变动额之比就近似等于 Delta。像 Delta 这样衡量期权价格对定价因素有多敏感的指标，统称为**期权希腊字母**。

## 定义

**期权希腊字母**（Greeks）是用期权定价函数的偏导数表示的一组局部敏感度。设 $V(t,S,\sigma,r)$ 为每股期权价格，其中 $t$ 为当前时刻，$S$ 为标的股价，$\sigma$ 为年化隐含波动率，$r$ 为无风险年利率。求偏导时，合约条款和其余定价输入保持不变。

::: definition [Delta] {#def-delta}
**Delta** 是每股期权价格 $V$ 对标的股价 $S$ 的一阶偏导数 $\Delta=\partial_S V$。
:::

::: definition [Gamma] {#def-gamma}
**Gamma** 是期权的 Delta 对标的股价 $S$ 的一阶偏导数，即每股期权价格 $V$ 对股价的二阶偏导数 $\Gamma=\partial_S\Delta=\partial_{SS}V$。
:::

::: definition [Theta] {#def-theta}
**Theta** 是到期日 $T$ 固定时，每股期权价格 $V$ 对当前时刻 $t$ 的偏导数。若时间以年计，剩余期限为 $\tau=T-t$，则
$$
\Theta=\partial_t V=-\partial_\tau V.
$$
若按一年 $N$ 天折算，每天的 Theta 为 $\Theta/N$。时间按交易日计算时，$N$ 也取一年的交易日数。
:::

::: definition [Vega] {#def-vega}
**Vega** 是每股期权价格 $V$ 对年化[[implied-volatility|隐含波动率]] $\sigma$ 的偏导数 $\mathcal V=\partial_\sigma V$。若 $\sigma$ 用小数表示，按波动率变动一个百分点报价的 Vega 为 $0.01\mathcal V$。
:::

::: definition [Rho] {#def-rho}
**Rho** 是每股期权价格 $V$ 对无风险年利率 $r$ 的偏导数 $\rho=\partial_r V$。本文用小数表示按连续复利计的年利率。按利率变动一个百分点报价的 Rho 为 $0.01\rho$。
:::

::: definition [Delta 对冲] {#def-delta-hedging}
调整头寸，使组合价值对标的股价的一阶偏导数为零，称为 **Delta 对冲**。此时组合处于 **Delta 中性**。设买入一张对应 $M$ 股的期权，股票持仓为 $m$ 股。中性条件为
$$
M\Delta+m=0,
$$
其中 $\Delta$ 是按每股计算的期权 Delta，$m<0$ 表示卖空股票。
:::

## 例子

**一天的对冲损益.**

回到第一种合约。设它是欧式看涨期权，股价和行权价均为 100 美元，离到期还有 77 个交易日。按一年 252 个交易日计，年化隐含波动率固定为 18%。假设股票不分红，利率为零，忽略交易费用和借股成本。用 [[black-scholes-formula|Black–Scholes 公式]]计算，期初 $\Delta\approx0.51984$，$\Gamma\approx0.040\,\mathrm{USD}^{-1}$。

假设可以买卖非整数股。我们买入一张期权，按未取整的 Delta 卖空约 51.984 股，在接下来的一个交易日内不再调仓。设这一天股价变动 $x$ 美元，经过的时间为 $h=1/252$ 年。

以下把组合损益折算到合约对应的每一股。股价和时间的变动都很小时，用期初的希腊字母估算期权价格的变化，保留股价变动的一次项、二次项和时间的一次项。加上股票空头的损益后，股价变动的一次项正好抵消。
$$
\begin{aligned}
\Delta\Pi&\approx\Delta x+\tfrac12\Gamma x^2\\
&\quad+\Theta h-\Delta x\\
&=\tfrac12\Gamma x^2+\Theta h.
\end{aligned}
$$

即使收盘时股价回到原处，离到期也近了一天。这份期权会损失多少时间价值？在上述条件下，Black–Scholes 方程给出
$$
\Theta=-\tfrac12\Gamma\sigma^2 S^2.
$$
代入期初股价，取 $\Gamma\approx0.040\,\mathrm{USD}^{-1}$，得到买方对冲后每股的近似损益，单位为美元。
$$
\Delta\Pi\approx0.020\left(x^2-\frac{18^2}{252}\right).
$$

如果反过来卖出同一张看涨期权，买入相同股数对冲，损益也随之反号。图中画出这两种持仓的近似损益，纵轴改用美分。

![横轴为股价变动，纵轴为每股对冲损益。股价不变时，买方约亏 2.57 美分。股价上涨或下跌 2 美元时，买方约赚 5.43 美分。做相反交易的卖方损益相反。](#fig-1)
*按二阶近似，股价变动的绝对值达到 $\sigma S\sqrt h\approx1.13$ 美元时，Gamma 带来的收益刚好抵消买方一天的时间损耗。*

图中两条曲线都左右对称，因为近似式中含 $x$ 的只剩平方项。若用收盘股价和剩余 76 个交易日重新定价，再计入股票空头的损益，结果就不完全对称了。股价涨 2 美元时，买方每股约赚 5.35 美分，跌 2 美元时约赚 5.56 美分。股价跳变较大时，仅凭期初的 Delta 和 Gamma 估算损益，误差可能很大。

## 性质

**调整对冲头寸.**

股价上涨后，原先卖空的股数还够吗？仍看买入一张看涨期权的情形。先把剩余期限和隐含波动率固定，只看股价上涨 2 美元的影响。用期初的 Gamma 估算，Delta 约增加 $0.040\times2=0.08$，每张合约就要再卖空约 8 股。若股价下跌，则要买回部分股票。实际调仓时，还要按当时的剩余期限和隐含波动率重算 Delta。

**波动率变化.** 若只把隐含波动率从 18% 调高到 19%，每股期权价格约增加 $0.01\mathcal V$。要估计对冲股数的变化，还要看 Delta 对波动率的敏感度，即 **Vanna**。按小数表示波动率时，
$$
\mathrm{Vanna}=\partial_\sigma\Delta.
$$
本例期初的 Vanna 约为 0.110。波动率上升一个百分点，Delta 约增加 $0.01\times0.110=0.00110$，一张合约约需多卖空 0.11 股。

**多次调仓.** 假设每段开始时都把组合调到 Delta 中性，段内不再交易。仍用上例的利率、股息和波动率假设。记第 $i$ 段的期初股价为 $S_i$，股票的简单收益率为 $R_i$，时长为 $h_i$ 年。期权的每股价格从 $V_i$ 变为 $V_{i+1}$。将变动额与股票空头的损益相加，就得到这一段每股的对冲损益。用该段期初的 Gamma 作近似，有
$$
\begin{aligned}
\Delta\Pi_i&=V_{i+1}-V_i-\Delta_i S_i R_i\\
&\approx\tfrac12\Gamma_i S_i^2(R_i^2-\sigma^2 h_i).
\end{aligned}
$$
把各段损益相加，就得到全期损益。若交易有费用，还要扣除调仓成本。股价和 Gamma 都会改变每段收益率平方的权重。即使全期实现波动率高于期初隐含波动率，较大的涨跌也可能恰好发生在权重较低时，买方对冲后未必获利。

若股价路径连续，[[ito-lemma|Itô 公式]]中的二阶项 $\tfrac12\Gamma_t\,\mathrm d[S]_t$ 以股价的[[quadratic-variation|二次变差]]刻画价格波动。这里用的是股价变动额的平方，权重为 $\tfrac12\Gamma_t$。

**Gamma 对冲.** 股票本身的 Delta 为 1，Gamma 为零。若还想抵消第一种期权的 Gamma，可以再用一种标的相同、Gamma 不为零的期权。设两种合约都对应 $M$ 股，按每股计的敏感度分别为 $(\Delta_i,\Gamma_i)$。持有第一种合约一张，第二种合约 $n$ 张，再持有 $m$ 股股票。允许按任意份额交易时，先令组合的 Gamma 为零，再恢复 Delta 中性，得到
$$
\begin{aligned}
n&=-\frac{\Gamma_1}{\Gamma_2},\\
m&=-M(\Delta_1+n\Delta_2).
\end{aligned}
$$
负的合约张数表示卖出期权。这样调整后，两项敏感度在调仓时都为零。

## 关联

**临近到期的对冲与交割.**

在上例的模型中，若股价始终等于行权价，越接近到期，Gamma 就越大，Vega 则趋于零。这时隐含波动率的小幅变化对期权价格影响已经很小，股价稍有变动却可能使对冲股数大幅改变。

临近到期，卖方还要考虑股票交割。以美国实物交割的股票看涨期权为例，若股价在到期日收于行权价附近，单凭收盘价，卖方还无法确定有多少张合约会被指派履约。持有人可以在经纪商规定的截止时间前发出行权或放弃行权的指令。指派结果未定时，卖方可能面临方向相反的股价风险。这种风险称为 **pin risk**。

假设我们卖出一张对应 100 股的看涨期权，已买入 50 股对冲，此后没有其他交易。若被指派，就须按行权价交付 100 股，还得补买 50 股。股价每上涨 1 美元，补股成本就增加 50 美元。若未被指派，手里仍有 50 股，股价每下跌 1 美元就损失 50 美元。

# option Greeks and delta hedging

Consider two [[call-option|calls]] on the same stock with different strikes. Each contract covers 100 shares. Suppose the stock rises immediately by ten cents with all other inputs fixed. A first-order estimate based on delta gives a gain of about USD 5.20 on the first contract and USD 2 on the second. When buying either call, how many shares would we need to short to offset the estimated gain?

Each share sold short would lose ten cents, so we would short about 52 shares for the first call and 20 for the second. The calls’ deltas are about 0.52 and 0.20, respectively. For a small stock price move, delta approximates the ratio of the change in the option price per share to the change in the stock price. Delta is one of the **option Greeks**, which measure how sensitive an option’s price is to its inputs.

## Definition

The **option Greeks** are local sensitivities defined by partial derivatives of an option pricing function. Let $V(t,S,\sigma,r)$ be the option price per share at time $t$, where $S$ is the stock price, $\sigma$ is annualized implied volatility and $r$ is the annual risk-free rate. Each partial derivative holds the contract terms and the other pricing inputs fixed.

::: definition [Delta] {#def-delta}
An option’s **delta** is the first partial derivative of its price per share $V$ with respect to the stock price $S$, $\Delta=\partial_S V$.
:::

::: definition [Gamma] {#def-gamma}
An option’s **gamma** is the first partial derivative of its delta with respect to the stock price $S$, or equivalently the second partial derivative of its price per share $V$ with respect to $S$, $\Gamma=\partial_S\Delta=\partial_{SS}V$.
:::

::: definition [Theta] {#def-theta}
An option’s **theta** is the partial derivative of its price per share $V$ with respect to current time $t$ at fixed expiry $T$. With time measured in years and $\tau=T-t$ denoting time to expiry,
$$
\Theta=\partial_t V=-\partial_\tau V.
$$
On a basis of $N$ days per year, daily theta is $\Theta/N$. If time is measured in trading days, use the number of trading days in a year for $N$.
:::

::: definition [Vega] {#def-vega}
An option’s **vega** is the partial derivative of its price per share $V$ with respect to annualized [[implied-volatility|implied volatility]] $\sigma$, $\mathcal V=\partial_\sigma V$. When $\sigma$ is a decimal, vega per percentage point of volatility is $0.01\mathcal V$.
:::

::: definition [Rho] {#def-rho}
An option’s **rho** is the partial derivative of its price per share $V$ with respect to the annual risk-free rate $r$, $\rho=\partial_r V$. Here $r$ is a continuously compounded rate in decimal form. For a one-percentage-point change in the interest rate, the quoted rho is $0.01\rho$.
:::

::: definition [Delta hedging] {#def-delta-hedging}
**Delta hedging** means adjusting positions to set the first derivative of portfolio value with respect to the stock price to zero. The portfolio is then **delta neutral**. For one long option contract covering $M$ shares and a position of $m$ shares in the stock, delta neutrality requires
$$
M\Delta+m=0,
$$
where $\Delta$ is the option’s delta per share and $m<0$ denotes a short stock position.
:::

## Examples

**A day in a delta-hedged position.**

Suppose the first call is European, with spot and strike both at USD 100 and 77 trading days to expiry. Use a 252-trading-day year and hold annualized implied volatility at 18%. Assume zero interest and no dividends, transaction costs or stock borrow fees. The [[black-scholes-formula|Black–Scholes formula]] gives $\Delta\approx0.51984$ and $\Gamma\approx0.040$ per dollar.

Buy one call and hedge it using the unrounded delta. Assuming fractional shares can be traded, we short about 51.984 shares and hold both positions unchanged for one trading day. Let $x$ be the dollar change in the stock price over that day, a time interval of $h=1/252$ years.

Express the hedged profit or loss per share covered by the contract. For small changes in time and stock price, use the initial Greeks to approximate the change in the call price. Keep the first-order term in time and the first two orders in the stock price change. The short stock position cancels the first-order stock price term.
$$
\begin{aligned}
\Delta\Pi&\approx\Delta x+\tfrac12\Gamma x^2\\
&\quad+\Theta h-\Delta x\\
&=\tfrac12\Gamma x^2+\Theta h.
\end{aligned}
$$

Even if the stock closes unchanged, the call is a day closer to expiry. How much time value does it lose? Under these assumptions the Black–Scholes equation gives
$$
\Theta=-\tfrac12\Gamma\sigma^2 S^2.
$$
Substituting the initial stock price and using $\Gamma\approx0.040$ per dollar gives an approximation in dollars per share.
$$
\Delta\Pi\approx0.020\left(x^2-\frac{18^2}{252}\right).
$$

Writing the call and buying the same number of shares reverses the sign of the profit or loss. The figure shows the two approximations in cents per share.

![The horizontal axis shows the change in stock price. With the hedge in place, the call buyer loses about 2.57 US cents per share if the stock closes unchanged and gains about 5.43 cents on a two-dollar move either way. The hedged writer has the opposite result.](#fig-1)
*In the second-order approximation, a move of $\sigma S\sqrt h\approx1.13$ dollars in either direction generates just enough gamma profit to offset a day of time decay for the buyer.*

Both curves are symmetric because the only term involving $x$ is quadratic. Reprice the call at the closing stock price with 76 trading days left and include the gain or loss on the short stock. The result is no longer symmetric. The hedged buyer gains about 5.35 cents per share on a two-dollar rise and 5.56 cents on a two-dollar fall. Initial delta and gamma can be poor guides to profit or loss after a large price jump.

## Properties

**Adjusting the hedge.**

After the stock rises, are we still short enough shares to hedge the long call? Hold time to expiry and implied volatility fixed for now. The initial gamma implies that a two-dollar rise increases delta by about $0.040\times2=0.08$, so we would short about eight more shares per contract. After a fall, we would buy shares back. In practice, we update time to expiry and implied volatility when recalculating delta.

**Changes in volatility.** A rise in implied volatility from 18% to 19% adds about $0.01\mathcal V$ to the call price per share, all else equal. To estimate the change in hedge size, we need the sensitivity of delta to volatility, called **vanna**. With volatility in decimal form,
$$
\mathrm{Vanna}=\partial_\sigma\Delta.
$$
In our example, initial vanna is about 0.110. A one-percentage-point rise in volatility increases delta by about $0.01\times0.110=0.00110$. We would short an additional 0.11 shares per contract.

**Repeated rebalancing.** Suppose we restore delta neutrality at the start of each interval and hold the positions fixed until the next adjustment. Keep the same interest rate, dividend and volatility assumptions. In interval $i$, let $S_i$ be the initial stock price, $R_i$ the simple stock return and $h_i$ the length of the interval in years. Adding the gain or loss on the short stock to the change in the option price gives the hedged profit per share. Using the initial gamma for each interval gives the approximation on the second line.
$$
\begin{aligned}
\Delta\Pi_i&=V_{i+1}-V_i-\Delta_i S_i R_i\\
&\approx\tfrac12\Gamma_i S_i^2(R_i^2-\sigma^2 h_i).
\end{aligned}
$$
Sum the gains and losses across intervals and deduct any trading costs. Both gamma and the stock price affect the weight on each squared return. Even if realized volatility over the entire period exceeds initial implied volatility, the largest moves may have occurred when those weights were low. The hedged call buyer could still lose money.

For a continuous stock price process, the second-order term in [[ito-lemma|Itô’s formula]] is $\tfrac12\Gamma_t\,\mathrm d[S]_t$. Here the stock price’s [[quadratic-variation|quadratic variation]] is based on squared price changes, so the weight is $\tfrac12\Gamma_t$.

**Gamma hedging.** A share of stock has delta one and gamma zero. To offset the first call’s gamma as well, we can trade a second option on the same stock with nonzero gamma. Suppose each contract covers $M$ shares and the per-share sensitivities are $(\Delta_i,\Gamma_i)$. Hold one contract of the first type, $n$ of the second and $m$ shares of stock. Allowing fractional positions, we first set portfolio gamma to zero and then restore delta neutrality.
$$
\begin{aligned}
n&=-\frac{\Gamma_1}{\Gamma_2},\\
m&=-M(\Delta_1+n\Delta_2).
\end{aligned}
$$
A negative value of $n$ denotes a short option position. Both sensitivities vanish at the time of the trade.

## Connections

**Hedging and delivery near expiry.**

In the model above, if the stock stays at the strike, gamma increases as expiry approaches while vega tends to zero. Small changes in implied volatility then have little effect on the call price, yet even a small move in the stock can make a large difference to the number of shares needed for the hedge.

Delivery adds another risk for writers of physically settled U.S. equity calls. When the stock closes near the strike on expiration day, the closing price alone may not tell a writer how many contracts will be assigned. Before the broker’s deadline, a holder can give instructions to exercise the call or let it lapse. Until the assignment outcome is known, the writer may be exposed to stock price moves in either direction. This uncertainty is known as **pin risk**.

Suppose we write one call covering 100 shares, buy 50 shares as a hedge and make no further trades. If assigned, we must deliver 100 shares at the strike and need to buy 50 more. A one-dollar rise in the stock price adds USD 50 to that cost. If we are not assigned, we still own 50 shares and lose USD 50 for every dollar the stock falls.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=1.54cm, y=0.33cm, >=Stealth, line cap=round, every node/.style={font=\small}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node[anchor=west] at (-2.43,7.7) {对冲后每股损益（美分）};
  \draw[->, black!65] (-2.44,0) -- (2.46,0);
  \draw[black!35] (0,-6.0) -- (0,6.0);
  \draw[sea, line width=1.15pt, domain=-2:2,samples=65] plot (\x,{2*(\x*\x-1.285714)});
  \draw[rust,dashed, line width=1.05pt, domain=-2:2,samples=65] plot (\x,{-2*(\x*\x-1.285714)});
  \foreach \t in {-2,2}{
    \fill[sea] (\t,5.42857) circle (1.4pt) node[above,text=sea] {$+5.43$};
    \fill[rust] (\t,-5.42857) circle (1.4pt) node[below,text=rust] {$-5.43$};
    \draw[black!60] (\t,-.18) -- (\t,.18) node[below=3pt] {$\t$};
  }
  \node[above left] at (0,0) {$0$};
  \fill[sea] (0,-2.5714) circle (1.5pt) node[below,fill=white,inner sep=1pt,text=sea,yshift=-2pt] {$-2.57$};
  \fill[rust] (0,2.5714) circle (1.5pt) node[above,fill=white,inner sep=1pt,text=rust,yshift=2pt] {$+2.57$};
  \fill (-1.13389,0) circle (1.75pt);
  \fill (1.13389,0) circle (1.75pt);
  \draw[->,black!65] (-.98,-4.7)--(-1.12,-.38);
  \draw[->,black!65] (.98,-4.7)--(1.12,-.38);
  \node at (-.98,-5.4) {$-1.13$};
  \node at (.98,-5.4) {$+1.13$};
  \node at (0,-8.1) {股价变动（美元）};
  \draw[sea,line width=1.15pt] (-2.27,-10.1)--(-1.82,-10.1) node[right] {买入看涨期权，卖空股票};
  \draw[rust,dashed,line width=1.05pt] (-2.27,-11.7)--(-1.82,-11.7) node[right] {卖出看涨期权，买入股票};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=1.54cm, y=0.33cm, >=Stealth, line cap=round, every node/.style={font=\small}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node[anchor=west] at (-2.43,7.7) {Hedged profit per share (US cents)};
  \draw[->, black!65] (-2.44,0) -- (2.46,0);
  \draw[black!35] (0,-6.0) -- (0,6.0);
  \draw[sea, line width=1.15pt, domain=-2:2,samples=65] plot (\x,{2*(\x*\x-1.285714)});
  \draw[rust,dashed, line width=1.05pt, domain=-2:2,samples=65] plot (\x,{-2*(\x*\x-1.285714)});
  \foreach \t in {-2,2}{
    \fill[sea] (\t,5.42857) circle (1.4pt) node[above,text=sea] {$+5.43$};
    \fill[rust] (\t,-5.42857) circle (1.4pt) node[below,text=rust] {$-5.43$};
    \draw[black!60] (\t,-.18) -- (\t,.18) node[below=3pt] {$\t$};
  }
  \node[above left] at (0,0) {$0$};
  \fill[sea] (0,-2.5714) circle (1.5pt) node[below,fill=white,inner sep=1pt,text=sea,yshift=-2pt] {$-2.57$};
  \fill[rust] (0,2.5714) circle (1.5pt) node[above,fill=white,inner sep=1pt,text=rust,yshift=2pt] {$+2.57$};
  \fill (-1.13389,0) circle (1.75pt);
  \fill (1.13389,0) circle (1.75pt);
  \draw[->,black!65] (-.98,-4.7)--(-1.12,-.38);
  \draw[->,black!65] (.98,-4.7)--(1.12,-.38);
  \node at (-.98,-5.4) {$-1.13$};
  \node at (.98,-5.4) {$+1.13$};
  \node at (0,-8.1) {Change in stock price (USD)};
  \draw[sea,line width=1.15pt] (-2.27,-10.1)--(-1.82,-10.1) node[right] {Long call, short stock};
  \draw[rust,dashed,line width=1.05pt] (-2.27,-11.7)--(-1.82,-11.7) node[right] {Short call, long stock};
\end{tikzpicture}
```
