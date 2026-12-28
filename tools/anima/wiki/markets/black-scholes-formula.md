+++
order = 1
catalog_order = 497
related = ["call-option", "put-option", "ito-lemma", "risk-neutral-measure", "implied-volatility", "put-call-parity", "option-greeks", "feynman-kac-formula"]
aliases = ["Black–Scholes 公式", "Black–Scholes formula"]
keywords = ["Black–Scholes–Merton PDE", "动态复制定价"]
passages = [
  { url = "/notes/from-binomial-trees-to-black-scholes/#curvature-and-gamma", order = 11 },
  { url = "/learning/stochastic.pdf#page=139", order = 127 },
]

[[sources]]
collection = "notes"
url = "/zh/notes/from-binomial-trees-to-black-scholes/#curvature-and-gamma"
url_en = "/en/notes/from-binomial-trees-to-black-scholes/#curvature-and-gamma"
zh = "从二叉树到 Black–Scholes 与波动率微笑"
en = "From Binomial Trees to Black–Scholes and the Volatility Smile"

[[sources]]
collection = "notebook"
url = "/zh/notebook/settlement-margin-cash/"
zh = "NB-B03 · 保证金、对冲与期间现金"
en = "NB-B03 · Margin, Hedging and Interim Cash"

[[references]]
author = "Fischer Black and Myron Scholes"
title = "The Pricing of Options and Corporate Liabilities"
url = "https://www.cs.princeton.edu/courses/archive/fall09/cos323/papers/black_scholes73.pdf"
lang = "en"
locators = [{ locator = "p. 640 · The Valuation Formula", page = 5 }, { locator = "pp. 644–645 · Equations (13)–(14)", page = 9 }, { locator = "p. 650 · Corporate bonds and equity", page = 15 }]

[[references]]
author = "Martin Haugh"
title = "The Black-Scholes Model"
url = "https://www.columbia.edu/~mh2078/FoundationsFE/BlackScholes.pdf"
lang = "en"
locators = [{ locator = "§1 · Self-financing replication, equations (1)–(8)", page = 1 }, { locator = "§1 · Equation (9) and §1.1 · Equations (10)–(11)", page = 2 }, { locator = "§2 · The volatility surface", page = 3 }]

[[references]]
author = "John C. Cox, Stephen A. Ross and Mark Rubinstein"
title = "Option Pricing: A Simplified Approach"
url = "https://bpb-us-w2.wpmucdn.com/u.osu.edu/dist/7/36891/files/2017/07/CRR79-1yy8av8.pdf"
lang = "en"
locators = [{ locator = "One-period replication", page = 5 }, { locator = "§5 · Limiting cases", page = 17 }, { locator = "Convergence to the Black–Scholes formula", page = 24 }]

[[references]]
author = "Robert C. Merton"
title = "On the Pricing of Corporate Debt: The Risk Structure of Interest Rates"
url = "https://onlinelibrary.wiley.com/doi/full/10.1111/j.1540-6261.1974.tb03058.x"
lang = "en"
locators = [{ locator = "§III · Equations (9)–(11)" }]
+++

# Black–Scholes 期权定价

一只股票现价 100 美元。一份欧式[[call-option|看涨期权]]让买方有权在一年后以 100 美元买入一股。两位投资者对这只股票的预期收益率看法不同，但对波动率的估计相同。若其他条件也相同，为什么他们用 Black–Scholes 公式算出的期权价格会一样？

假设我们用股票和一个可以存款、借款的账户组成投资组合。建仓后，调仓所需的资金都由组合本身提供，我们也不从中取钱，这叫**自融资**。如果不论到期股价是多少，组合的到期价值都等于期权的到期支付，我们就**复制**了这份期权。

假如期权和复制组合今天的价格不同，就可以买入便宜的一方、卖出较贵的一方，今天收取差价，到期时两边的收支正好相抵。因此，在没有套利机会的市场中，期权价格等于复制成本。

## 定义

**Black–Scholes 模型**考虑一只不分红的股票和一个无风险账户。时间以年计。设期初存入一单位货币，到时刻 $t$ 连本带息值 $B_t$。在现实概率测度下，股价 $S_t$ 和无风险账户的单位价值 $B_t$ 满足
$$
\begin{aligned}
\mathrm dS_t&=\mu S_t\,\mathrm dt+\sigma S_t\,\mathrm dW_t,\\
B_t&=\mathrm e^{rt}.
\end{aligned}
$$
其中 $S_0>0$，$W$ 是标准 Brown 运动。股票的瞬时预期收益率 $\mu$、年化波动率 $\sigma>0$ 和按连续复利计的无风险年利率 $r$ 都是常数。

假设市场无套利，允许连续交易、买卖任意份额的股票、卖空以及按同一利率 $r$ 借贷，且没有税费和买卖价差。复制策略只根据当时已经知道的信息调仓，建仓后不再从外部存入或取走资金，并要求组合价值有一个固定的下界。

设一份欧式看涨期权对应一股股票，到期日为 $T$，行权价为 $K>0$。买方只能在到期时行权，此时每份期权的支付为
$$
(S_T-K)^+=\max(S_T-K,0).
$$

## 例子

**欧式看涨期权的价格.**

在时刻 $t<T$，设股价为 $S>0$，剩余期限为 $\tau=T-t$ 年。记标准正态分布函数为 $\Phi$，令
$$
\begin{aligned}
d_1&=\frac{\ln(S/K)+(r+\sigma^2/2)\tau}{\sigma\sqrt{\tau}},\\
d_2&=d_1-\sigma\sqrt{\tau}.
\end{aligned}
$$
这份期权的无套利价格 $C(t,S)$ 由 **Black–Scholes 公式**给出。
$$
C(t,S)=S\Phi(d_1)-K\mathrm e^{-r\tau}\Phi(d_2).
$$

开头的合约中，股价和行权价都是 100 美元，剩余期限为一年。假设 $r=0$，两位投资者都取 $\sigma=20\%$。代入得 $d_1=0.1$，$d_2=-0.1$，期权价格以美元计为
$$
C=100[\Phi(0.1)-\Phi(-0.1)]\approx7.97.
$$
两人对 $\mu$ 的估计不同，定价式里却没有 $\mu$。从复制的做法可以看出，这一项是怎样消去的。

## 性质

**从复制到定价方程.**

**一期二叉树.** 先换一个股价模型，看看怎样复制这份合约。仍假设利率为零，但现在一年后股价只能是 130 或 80 美元，相应的期权支付为 30 或 0 美元。设今天买入 $\Delta$ 股，账户余额为 $M$ 美元。若 $M<0$，表示借入了 $-M$ 美元。

![今天的组合价值为 100Δ 加 M 美元。上行到 130 美元时组合须值 30 美元，下行到 80 美元时须值零。](#fig-step)
*每个框的第一行是股价，第二行是组合价值，单位均为美元。今天选定的持股数和现金余额要同时满足两条分支的要求。*

两种到期股价相差 50 美元，相应的期权支付相差 30 美元。两条分支的现金余额相同，所以组合价值的差额全由股票产生。由图中两个等式可得
$$
\Delta=\frac{30-0}{130-80}=0.6,\qquad
M=-80\Delta=-48.
$$
买股花 60 美元，其中 48 美元靠借款。复制成本为 12 美元，计算时无须估计上涨概率。这个价格不同于刚才的 7.97 美元，因为我们改了股价模型。

**连续调仓.** 回到 Black–Scholes 模型，到期股价还可以落在 80 和 130 美元之间。比如，股价若为 100 美元，期权到期支付为零。若我们一直持有 0.6 股，偿还 48 美元借款后却还剩 12 美元。

![横轴为到期股价，纵轴为美元金额。固定持仓的直线和看涨期权支付折线在股价 80、130 美元处相交。在股价 100 美元处，固定持仓值 12 美元，期权支付为零。](#fig-fixed)
*持股数固定时，组合价值随股价沿直线变化。看涨期权的到期支付在行权价处有个折点，一条直线无法处处与它重合。*

要复制这份期权，就得随时间和股价的变化调整持股数。设组合价值为 $V_t$，持股数为 $\Delta_t$，账户中的现金余额为 $M_t$，相当于持有 $M_t/B_t$ 个单位的无风险资产。

买股时从账户支款，余额不足就借入，卖股所得全部存回账户。按这种自融资方式调仓，组合价值的变化只来自股价变动和存借款利息。于是
$$
\begin{aligned}
V_t&=\Delta_t S_t+M_t,\\
\mathrm dV_t&=\Delta_t\,\mathrm dS_t+rM_t\,\mathrm dt.
\end{aligned}
$$

**定价方程.** 要让 $V_t=C(t,S_t)$，两者的变动也得一致。到期前，对期权价格用 [[ito-lemma|Itô 公式]]，得到
$$
\begin{aligned}
\mathrm dC={}&C_S\,\mathrm dS_t\\
&+\left(C_t+\tfrac12\sigma^2 S_t^2 C_{SS}\right)\mathrm dt.
\end{aligned}
$$
这里下标表示偏导数，各项都在 $(t,S_t)$ 处取值。比较 $\mathrm dV_t$ 和 $\mathrm dC$ 中 $\mathrm dW_t$ 的系数，得到 $\Delta_t=C_S$。两边的 $\mathrm dS_t$ 项因此相同，连同其中的 $\mu S_t\,\mathrm dt$ 一起抵消。

将现金余额 $M_t=C-S_t C_S$ 代入，比较余下的 $\mathrm dt$ 项，就得到定价方程。到期条件则由看涨期权的合约约定给出。
$$
\begin{aligned}
 C_t+\tfrac12\sigma^2 S^2 C_{SS}&=r(C-SC_S),\\
 C(T,S)&=(S-K)^+.
\end{aligned}
$$

**复制持仓.** 在满足上述到期条件的解中，我们只考虑随股价至多线性增长的解。由 [[feynman-kac-formula|Feynman–Kac 公式]]，这个解可写成[[risk-neutral-measure|风险中性测度]] $Q$ 下到期支付的折现期望。
$$
C(t,S)=\mathrm e^{-r\tau}\,
\mathbb E^Q[(S_T-K)^+\mid S_t=S].
$$
在 $Q$ 下，股票的预期收益率为 $r$。用这个分布计算折现期望，就得到前面的 Black–Scholes 公式。两位投资者无须对现实中的预期收益率达成一致。

还要反过来验证，这个解确实给出了一种复制策略。取
$$
\begin{aligned}
\Delta_t&=C_S(t,S_t),\\
M_t&=C(t,S_t)-S_t\Delta_t.
\end{aligned}
$$
这时组合价值就是 $C(t,S_t)$。将定价方程代入 Itô 公式，得到
$$
\mathrm dC=\Delta_t\,\mathrm dS_t+rM_t\,\mathrm dt.
$$
这正是自融资条件。组合价值始终非负，到期又恰好等于 $(S_T-K)^+$，因而这组持仓复制了看涨期权。

对定价公式求股价的偏导数，得到看涨期权的 [[option-greeks|Delta]]，即 $C_S=\Phi(d_1)$。调仓时要用当时的股价和剩余期限重新计算。要复制开头那份期权，今天需买入约 $0.53983$ 股，借入约 46.017 美元。以美元计，初始投入为
$$
100\times0.53983-46.017\approx7.97.
$$

## 关联

**波动率与市场报价.**

开头的合约在零利率下有 $S=K$。此时行权价恰好等于远期价格。一般地，若行权价等于远期价格，则 $S=K\mathrm e^{-r\tau}$。此时 $d_1=-d_2=\sigma\sqrt{\tau}/2$。当 $\sigma\sqrt{\tau}$ 很小时，在零点附近对 $\Phi$ 作一阶展开，得到
$$
\begin{aligned}
C&=S[2\Phi(d_1)-1]\\
&\approx\frac{S\sigma\sqrt{\tau}}{\sqrt{2\pi}}.
\end{aligned}
$$
代入上例数据约为 7.98 美元。股价和利率等条件不变时，波动率越高，看涨期权的价格就越高。

在实际市场上，调仓有间隔，股价可能跳空，交易也有成本，复制就会产生误差。交易员也常把市场报价代入公式，反推[[implied-volatility|隐含波动率]]。同一只股票的期权，行权价和剩余期限不同，反推出的波动率往往也不同。

## 补充

### 折现期望中的两项

给定 $S_t=S$，设 $Z$ 为标准正态随机变量。在 $Q$ 下的到期股价可以写成
$$
 S_T=S\mathrm e^{(r-\sigma^2/2)\tau+\sigma\sqrt{\tau}Z}.
$$
因此 $A=\{S_T>K\}=\{Z>-d_2\}$，$Q(A\mid S_t=S)=\Phi(d_2)$。若 $A$ 发生，持有人支付 $K$，取得一股股票。否则期权到期支付为零。行权价一项的现值便是 $K\mathrm e^{-r\tau}\Phi(d_2)$。

一股股票在行权时值多少钱，还取决于 $S_T$。记 $a=\sigma\sqrt{\tau}$，标准正态密度为 $\phi$，下式中的期望均以 $S_t=S$ 为条件。对正态密度配方可得
$$
\mathrm e^{az-a^2/2}\phi(z)=\phi(z-a).
$$
所以取得股票这一项的现值为
$$
\begin{aligned}
&\mathrm e^{-r\tau}\mathbb E^Q[S_T\mathbf 1_A]\\
&\quad=S\int_{-d_2}^{\infty}\phi(z-a)\,\mathrm dz\\
&\quad=S\Phi(d_1).
\end{aligned}
$$
两项之差即为期权价格。由 $S\phi(d_1)=K\mathrm e^{-r\tau}\phi(d_2)$，对定价公式求导时，含密度的两项抵消，得到
$$
C_S=\Phi(d_1),\qquad C_K=-\mathrm e^{-r\tau}\Phi(d_2).
$$
股价和行权价同时按同一比例放大，期权价格也按同一比例放大。由 Euler 齐次函数定理，$C=SC_S+KC_K$。因此复制组合中现金余额为 $KC_K$。

### 二叉树的极限

将剩余期限等分为 $n$ 步，每步长 $h=\tau/n$。在 Cox–Ross–Rubinstein 模型中，股价每步乘以 $u=\mathrm e^{\sigma\sqrt h}$ 或 $d=1/u$。当 $d<\mathrm e^{rh}<u$ 时，令风险中性上涨概率为
$$
q=\frac{\mathrm e^{rh}-d}{u-d}.
$$
记下一步两种期权价格为 $C_u,C_d$，从到期日逐步倒推
$$
C=\mathrm e^{-rh}[qC_u+(1-q)C_d].
$$
保持到期日不变，令 $n$ 趋于无穷，树上的欧式看涨期权价格就趋于 Black–Scholes 价格。这里的涨跌幅随步长缩小，不能把前面 130 和 80 美元那两种涨跌幅原样用在每一步。

### 股权与零息债

在 Merton 的公司债模型中，假设一家公司只通过发行普通股和一笔零息债券融资。债券面值为 $D$，到期日为 $T$。记到期时的公司资产价值为 $A_T$。股东承担有限责任，且不计破产成本。股东与债权人的到期所得分别为
$$
\begin{aligned}
E_T&=(A_T-D)^+,\\
F_T&=\min(A_T,D).
\end{aligned}
$$
若资产足以清偿债务，股东取得偿债后的剩余资产。若公司违约，债权人接收全部资产，股东所得为零。因此，股东的到期所得与一份以公司资产为标的、行权价为 $D$ 的欧式看涨期权的到期支付相同。

# Black–Scholes option pricing

A stock trades at USD 100. A European [[call-option|call option]] gives the buyer the right to buy one share for USD 100 a year from now. Two investors disagree about the stock’s expected return but agree on its volatility. Other things being equal, why does the Black–Scholes formula give them the same option price?

Suppose we build a portfolio of shares and a bank account that allows us to borrow or lend. After we set it up, we finance every trade from within the portfolio and make no withdrawals. Such a strategy is **self-financing**. If the portfolio’s value at expiry matches the call’s payoff for every possible stock price, it **replicates** the call.

If the call and the portfolio had different prices today, we could buy the cheaper one, sell the more expensive one and keep the difference. Their cash flows at expiry would cancel. In a market free of arbitrage, the call must therefore cost as much as its replicating portfolio.

## Definition

The **Black–Scholes model** has a non-dividend-paying stock and a risk-free account. Time is measured in years. Let $B_t$ be the value at time $t$ of one unit of currency deposited at time zero. Under the physical probability measure, the stock price $S_t$ and the account’s unit value $B_t$ satisfy
$$
\begin{aligned}
\mathrm dS_t&=\mu S_t\,\mathrm dt+\sigma S_t\,\mathrm dW_t,\\
B_t&=\mathrm e^{rt}.
\end{aligned}
$$
Here $S_0>0$ and $W$ is a standard Brownian motion. The instantaneous expected rate of return $\mu$, annualized volatility $\sigma>0$ and continuously compounded annual risk-free rate $r$ are constant.

The market is free of arbitrage. Investors can trade continuously in fractional shares, sell short and borrow or lend at the same rate $r$. There are no taxes, transaction costs or bid–ask spreads. A replicating strategy uses only information available at the time of each trade, receives no additional funds and makes no withdrawals after inception. Its value must be bounded below by a constant.

Consider a European call on one share with strike $K>0$ and expiry $T$. It can be exercised only at expiry, when it pays
$$
(S_T-K)^+=\max(S_T-K,0).
$$

## Examples

**The price of a European call.**

At time $t<T$, let $S>0$ be the current stock price and $\tau=T-t$ the time to expiry in years. Write $\Phi$ for the standard normal cumulative distribution function and set
$$
\begin{aligned}
d_1&=\frac{\ln(S/K)+(r+\sigma^2/2)\tau}{\sigma\sqrt{\tau}},\\
d_2&=d_1-\sigma\sqrt{\tau}.
\end{aligned}
$$
The **Black–Scholes formula** gives the no-arbitrage price of the call as
$$
C(t,S)=S\Phi(d_1)-K\mathrm e^{-r\tau}\Phi(d_2).
$$

For the opening contract, $S=K=100$ in USD and $\tau=1$. Suppose $r=0$ and both investors use $\sigma=20\%$. Then $d_1=0.1$ and $d_2=-0.1$, so the price in USD is
$$
C=100[\Phi(0.1)-\Phi(-0.1)]\approx7.97.
$$
The investors disagree about $\mu$, yet it never enters the formula. Replication shows why it drops out.

## Properties

**From replication to the pricing equation.**

**A one-step tree.** To see how replication works, switch to a simpler model for the same contract. Keep interest rates at zero, but now allow just two stock prices at expiry, USD 130 and USD 80. The call pays USD 30 and zero, respectively. Buy $\Delta$ shares today and hold a cash balance of $M$ dollars. A negative balance represents borrowing.

![The portfolio costs 100Δ plus M dollars today. At a stock price of USD 130 it must be worth 30 dollars. At a stock price of USD 80 it must be worth zero.](#fig-step)
*In each box, the first line gives the stock price and the second gives the portfolio value, both in USD. The initial holdings must satisfy the equations on both branches.*

A USD 50 difference in stock prices must produce a USD 30 difference in portfolio values. Since the cash balance is the same on both branches, the entire difference comes from the shares. Hence
$$
\Delta=\frac{30-0}{130-80}=0.6,\qquad
M=-80\Delta=-48.
$$
The shares cost USD 60, of which USD 48 is borrowed. Replication costs USD 12 regardless of the probability of an up move. The price differs from the USD 7.97 calculated earlier because we changed the model for the stock price.

**Continuous rebalancing.** In the Black–Scholes model the stock can also finish between USD 80 and USD 130. At USD 100 the call expires worthless, but the fixed position of 0.6 shares less USD 48 of debt would be worth USD 12.

![The fixed portfolio value and the call payoff coincide at terminal stock prices of USD 80 and USD 130. At USD 100 the fixed portfolio is worth USD 12 and the call pays nothing.](#fig-fixed)
*The value of a fixed position is a straight line in the terminal stock price. The call payoff bends at the strike, so no single line can match it everywhere.*

To replicate the call, we adjust the number of shares as time passes and the stock price changes. Let $V_t$ be the portfolio value, $\Delta_t$ the number of shares and $M_t$ the cash balance. This balance represents $M_t/B_t$ units of the risk-free asset.

We draw on the account to buy shares, borrowing if necessary, and deposit all sale proceeds back into it. With this self-financing strategy, only movements in the stock price and interest on the cash balance change the value of the portfolio. Thus
$$
\begin{aligned}
V_t&=\Delta_t S_t+M_t,\\
\mathrm dV_t&=\Delta_t\,\mathrm dS_t+rM_t\,\mathrm dt.
\end{aligned}
$$

**The pricing equation.** To maintain $V_t=C(t,S_t)$, the two values must change by the same amount. Before expiry, [[ito-lemma|Itô’s formula]] gives
$$
\begin{aligned}
\mathrm dC={}&C_S\,\mathrm dS_t\\
&+\left(C_t+\tfrac12\sigma^2 S_t^2 C_{SS}\right)\mathrm dt.
\end{aligned}
$$
Subscripts denote partial derivatives evaluated at $(t,S_t)$. Matching the coefficients of $\mathrm dW_t$ in $\mathrm dV_t$ and $\mathrm dC$ gives $\Delta_t=C_S$. The $\mathrm dS_t$ terms then cancel, including the drift $\mu S_t\,\mathrm dt$.

Substituting the cash balance $M_t=C-S_t C_S$ and matching the remaining $\mathrm dt$ terms gives the pricing equation. The payoff specified in the contract fixes the terminal condition.
$$
\begin{aligned}
 C_t+\tfrac12\sigma^2 S^2 C_{SS}&=r(C-SC_S),\\
 C(T,S)&=(S-K)^+.
\end{aligned}
$$

**Replicating positions.** Consider solutions that grow at most linearly with the stock price. By the [[feynman-kac-formula|Feynman–Kac formula]], the solution satisfying the terminal condition is the discounted expectation under the [[risk-neutral-measure|risk-neutral measure]] $Q$,
$$
C(t,S)=\mathrm e^{-r\tau}\,
\mathbb E^Q[(S_T-K)^+\mid S_t=S].
$$
Under $Q$, the stock’s expected rate of return is $r$. Evaluating the discounted expectation gives the Black–Scholes formula above. The investors can still disagree about the stock’s expected return in the real world.

To check that this solution actually gives a replicating strategy, set
$$
\begin{aligned}
\Delta_t&=C_S(t,S_t),\\
M_t&=C(t,S_t)-S_t\Delta_t.
\end{aligned}
$$
The portfolio is then worth $C(t,S_t)$. Substituting the pricing equation into Itô’s formula gives
$$
\mathrm dC=\Delta_t\,\mathrm dS_t+rM_t\,\mathrm dt.
$$
This is precisely the self-financing condition. The portfolio value stays nonnegative and equals $(S_T-K)^+$ at expiry, so the strategy replicates the call.

The call’s [[option-greeks|delta]] is the derivative of its price with respect to the stock price, $C_S=\Phi(d_1)$. We recalculate it at each trade using the current stock price and time to expiry. To replicate the call in the opening example, we start by buying approximately $0.53983$ shares and borrowing about USD 46.017. The initial net investment in USD is
$$
100\times0.53983-46.017\approx7.97.
$$

## Connections

**Volatility and market prices.**

In the opening example the interest rate is zero and $S=K$. At any interest rate, a strike equal to the forward price gives $S=K\mathrm e^{-r\tau}$, so $d_1=-d_2=\sigma\sqrt{\tau}/2$. For small $\sigma\sqrt{\tau}$, a first-order expansion of $\Phi$ around zero gives
$$
\begin{aligned}
C&=S[2\Phi(d_1)-1]\\
&\approx\frac{S\sigma\sqrt{\tau}}{\sqrt{2\pi}}.
\end{aligned}
$$
This gives about USD 7.98 in our example. Holding the other inputs fixed, the price of the call increases with volatility.

In practice, traders rebalance at intervals, stock prices can jump and trading costs money. All three can produce hedging errors. Traders also work backward from a market price to the [[implied-volatility|implied volatility]] that matches it. Even for options on the same stock, the implied volatility often varies with strike and time to expiry.

## Supplements

### The two terms in the discounted expectation

Given $S_t=S$, let $Z$ be standard normal under $Q$. The stock price at expiry can be written as
$$
S_T=S\mathrm e^{(r-\sigma^2/2)\tau+\sigma\sqrt{\tau}Z}.
$$
Thus $A=\{S_T>K\}=\{Z>-d_2\}$ and $Q(A\mid S_t=S)=\Phi(d_2)$. On $A$ the holder receives one share and pays $K$. Otherwise the call pays nothing. The present value of the strike payment is $K\mathrm e^{-r\tau}\Phi(d_2)$.

The value of the share received upon exercise depends on $S_T$. Write $a=\sigma\sqrt{\tau}$ and let $\phi$ denote the standard normal density. All expectations below are conditional on $S_t=S$. Completing the square gives
$$
\mathrm e^{az-a^2/2}\phi(z)=\phi(z-a).
$$
The present value of the share received upon exercise is therefore
$$
\begin{aligned}
&\mathrm e^{-r\tau}\mathbb E^Q[S_T\mathbf 1_A]\\
&\quad=S\int_{-d_2}^{\infty}\phi(z-a)\,\mathrm dz\\
&\quad=S\Phi(d_1).
\end{aligned}
$$
The call price is the difference between these present values. Since $S\phi(d_1)=K\mathrm e^{-r\tau}\phi(d_2)$, the density terms cancel on differentiating the pricing formula, giving
$$
C_S=\Phi(d_1),\qquad C_K=-\mathrm e^{-r\tau}\Phi(d_2).
$$
Scaling the stock price and the strike by the same positive factor scales the call price by that factor. Euler’s theorem on homogeneous functions gives $C=SC_S+KC_K$, so the replicating portfolio’s cash balance is $KC_K$.

### The binomial limit

Divide the remaining time into $n$ steps of length $h=\tau/n$. In the Cox–Ross–Rubinstein model, each step multiplies the stock price by $u=\mathrm e^{\sigma\sqrt h}$ or $d=1/u$. When $d<\mathrm e^{rh}<u$, set the risk-neutral probability of an up move to
$$
q=\frac{\mathrm e^{rh}-d}{u-d}.
$$
With $C_u,C_d$ the option values at the two successor nodes, work backward from expiry using
$$
C=\mathrm e^{-rh}[qC_u+(1-q)C_d].
$$
As $n$ tends to infinity with expiry fixed, the tree price of the European call converges to the Black–Scholes price. The size of each move shrinks with the step length. Repeating the percentage moves from our USD 130 and USD 80 example would not give that limit.

### Equity and zero-coupon debt

In Merton’s model, suppose a firm finances itself with common stock and a single zero-coupon bond with face value $D$ due at time $T$. Let $A_T$ be the value of its assets at maturity. With limited liability and no bankruptcy costs, the payoffs to shareholders and creditors are, respectively,
$$
\begin{aligned}
E_T&=(A_T-D)^+,\\
F_T&=\min(A_T,D).
\end{aligned}
$$
If the assets cover the debt, shareholders receive what remains after repayment. In default, creditors take all the assets and shareholders receive nothing. Equity therefore has the same payoff at maturity as a European call on the firm’s assets with strike $D$.

# 图源 / Figure sources

```tikz fig-step zh
\begin{tikzpicture}[>=Stealth,x=1cm,y=1cm,every node/.style={font=\large,inner sep=3pt}]
\definecolor{sea}{HTML}{126453}
\definecolor{wall}{HTML}{44546A}
\tikzset{state/.style={align=center,fill=sea!6,draw=sea!55,rounded corners=2pt,inner sep=6pt}}
\node[text=wall] at (0,2.16) {买入日};
\node[text=wall] at (5,2.16) {一年后};
\node[state] (a) at (0,0) {股价 $100$\\$100\Delta+M$};
\node[state] (b) at (5,1.15) {股价 $130$\\$130\Delta+M=30$};
\node[state] (c) at (5,-1.15) {股价 $80$\\$80\Delta+M=0$};
\draw[thick,->,wall] (a.east) -- (b.west);
\draw[thick,->,wall] (a.east) -- (c.west);
\end{tikzpicture}
```

```tikz fig-step en
\begin{tikzpicture}[>=Stealth,x=1cm,y=1cm,every node/.style={font=\large,inner sep=3pt}]
\definecolor{sea}{HTML}{126453}
\definecolor{wall}{HTML}{44546A}
\tikzset{state/.style={align=center,fill=sea!6,draw=sea!55,rounded corners=2pt,inner sep=6pt}}
\node[text=wall] at (0,2.16) {Today};
\node[text=wall] at (5,2.16) {In one year};
\node[state] (a) at (0,0) {Stock $100$\\$100\Delta+M$};
\node[state] (b) at (5,1.15) {Stock $130$\\$130\Delta+M=30$};
\node[state] (c) at (5,-1.15) {Stock $80$\\$80\Delta+M=0$};
\draw[thick,->,wall] (a.east) -- (b.west);
\draw[thick,->,wall] (a.east) -- (c.west);
\end{tikzpicture}
```

```tikz fig-fixed zh
\begin{tikzpicture}[x=.95cm,y=1cm,>=Stealth,every node/.style={font=\large,inner sep=1pt}]
\definecolor{sea}{HTML}{126453}
\definecolor{rust}{HTML}{9D421F}
\draw[very thick,sea] (0,4.65)--(1,4.65) node[right=4pt] {看涨期权};
\draw[very thick,dashed,rust] (4.02,4.65)--(5.02,4.65) node[right=4pt] {固定持仓};
\draw[black!60,->] (.3,-1.05) -- (.3,3.94) node[right=2pt] {到期金额（美元）};
\draw[black!60,->] (.3,0)--(8.8,0) node[below=3pt] {$S_T$};
\foreach \x in {2,4,7} {\draw[black!38,dotted] (\x,-.12)--(\x,3.12);}
\foreach \x/\lab in {2/80,4/100,7/130} {\node[below=3pt] at (\x,0) {$\lab$};}
\draw[black!40,dotted] (.3,2.61)--(7,2.61);
\foreach \y/\lab in {0/0,1.044/12,2.61/30} {\node[left=3pt] at (.3,\y) {$\lab$};}
\draw[black!40,dotted] (.3,1.044)--(4,1.044);
\draw[sea,very thick] (.6,0)--(4,0)--(8,3.48);
\draw[rust,dashed,very thick] (.6,-.7308)--(8,3.132);
\fill (2,0) circle (2.5pt); \fill (7,2.61) circle (2.5pt);
\draw[<->,thick] (4,.05)--(4,.99);
\fill[sea] (4,0) circle (2pt); \fill[rust] (4,1.044) circle (2pt);
\end{tikzpicture}
```

```tikz fig-fixed en
\begin{tikzpicture}[x=.95cm,y=1cm,>=Stealth,every node/.style={font=\large,inner sep=1pt}]
\definecolor{sea}{HTML}{126453}
\definecolor{rust}{HTML}{9D421F}
\draw[very thick,sea] (0,4.65)--(1,4.65) node[right=4pt] {Call payoff};
\draw[very thick,dashed,rust] (4.02,4.65)--(5.02,4.65) node[right=4pt] {Fixed holdings};
\draw[black!60,->] (.3,-1.05) -- (.3,3.94) node[right=2pt] {Value at expiry (USD)};
\draw[black!60,->] (.3,0)--(8.8,0) node[below=3pt] {$S_T$};
\foreach \x in {2,4,7} {\draw[black!38,dotted] (\x,-.12)--(\x,3.12);}
\foreach \x/\lab in {2/80,4/100,7/130} {\node[below=3pt] at (\x,0) {$\lab$};}
\draw[black!40,dotted] (.3,2.61)--(7,2.61);
\foreach \y/\lab in {0/0,1.044/12,2.61/30} {\node[left=3pt] at (.3,\y) {$\lab$};}
\draw[black!40,dotted] (.3,1.044)--(4,1.044);
\draw[sea,very thick] (.6,0)--(4,0)--(8,3.48);
\draw[rust,dashed,very thick] (.6,-.7308)--(8,3.132);
\fill (2,0) circle (2.5pt); \fill (7,2.61) circle (2.5pt);
\draw[<->,thick] (4,.05)--(4,.99);
\fill[sea] (4,0) circle (2pt); \fill[rust] (4,1.044) circle (2pt);
\end{tikzpicture}
```
