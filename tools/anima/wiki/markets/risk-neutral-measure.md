+++
order = 2
catalog_order = 498
related = ["martingale", "girsanov-theorem", "black-scholes-formula", "put-call-parity", "radon-nikodym-and-lebesgue-decomposition", "credit-spread-and-repo-funding", "binary-option"]
aliases = ["等价鞅测度", "Equivalent Martingale Measure", "风险中性概率", "risk-neutral probability"]
keywords = ["资产定价基本定理", "随机折现因子", "stochastic discount factor", "远期测度", "forward measure"]
passages = [
  { url = "/notes/from-binomial-trees-to-black-scholes/#volatility-smile", order = 15 },
  { url = "/learning/stochastic.pdf#page=129", order = 125 },
]

[[sources]]
collection = "notes"
url = "/zh/notes/from-binomial-trees-to-black-scholes/#volatility-smile"
url_en = "/en/notes/from-binomial-trees-to-black-scholes/#volatility-smile"
zh = "从二叉树到 Black–Scholes 与波动率微笑"
en = "From Binomial Trees to Black–Scholes and the Volatility Smile"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=129"
zh = "随机过程与金融市场 PDF"
en = "Stochastic Processes and Financial Markets PDF"

[[references]]
author = "Martin Haugh"
title = "Martingale Pricing Theory in Discrete-Time and Discrete-Space Models"
url = "https://www.columbia.edu/~mh2078/FoundationsFE/MartingalePricingDiscreteModels.pdf"
lang = "en"
locators = [{ locator = "Definitions 15–18 and Proposition 8", page = 11 }, { locator = "Theorems 10 and 12", page = 12 }]

[[references]]
author = "Martin Haugh"
title = "Introduction to Stochastic Calculus for Diffusions"
url = "https://www.columbia.edu/~mh2078/ContinuousFE/stochastic_calculus.pdf"
lang = "en"
locators = [{ locator = "§§10–11, Eqs. (29)–(34)", page = 14 }, { locator = "§12, Girsanov’s theorem", page = 15 }, { locator = "Remark 4", page = 16 }]
+++

# 风险中性测度

在一期模型中，假设明天只有股价上涨和下跌两个状态。预测明天的股价时，我们要估计涨跌各有多大可能。给明天到期的看涨期权定价时，我们却可以从今天的股价反推出一组概率。

假设市场上只有一只不分红的股票和一个无风险账户。给两个状态各分配多大的概率，才能使明天股价的折现期望等于今天的股价？在这个无套利模型中，这样求出的概率分布就是**风险中性测度**。

## 定义

在有限期限 $[0,T]$ 内，记现实概率测度为 $P$，到时刻 $t$ 已知的信息为 $\mathcal F_t$。取无风险货币市场账户 $B$ 作计价物，即用账户的单位数表示各项资产的价格。设 $B_0=1$，且 $B_t>0$。

对每项交易资产，记每单位的除息价格为 $S_t$，截至 $t$ 的累计现金分配为 $D_t$。假设 $D$ 是适应于 $(\mathcal F_t)$ 的有限变差过程。把资产价格按时刻 $t$ 的账户价值折算，每笔现金分配按支付当时的账户价值折算，就得到折现累计收益过程
$$
G_t=\frac{S_t}{B_t}+\int_{(0,t]}\frac{\mathrm dD_u}{B_u}.
$$

若 $\mathcal F_T$ 上的概率测度 $Q$ 与 $P$ 等价，且每项交易资产的 $G$ 都是 $Q$ 下的[[martingale|鞅]]，就称 $Q$ 为**风险中性测度**，也称以 $B$ 为计价物的**等价鞅测度**。

等价是指 $Q$ 和 $P$ 有相同的零概率事件。鞅条件要求 $G_t$ 在时刻 $t$ 已知，在 $Q$ 下可积，并且对任意 $0\le s\le t\le T$ 有
$$
\mathbb E_Q[G_t\mid\mathcal F_s]=G_s.
$$

## 例子

**上涨概率与期权价格.**

假设这只股票今天的价格是 100 美元。在现实概率测度 $P$ 下，明天有 70% 的概率涨到 130 美元，另有 30% 的概率跌到 80 美元。股票不分红，无风险利率为零，因而 $G_t=S_t$。记 $Q$ 下的上涨概率为 $q$。根据鞅条件，明天股价在 $Q$ 下的期望应当等于今天的股价。
$$
130q+80(1-q)=100,\qquad q=0.4.
$$

现在考虑一份明天到期的欧式看涨期权。买方有权在到期时以 100 美元买入一股。给定到期股价，期权的支付就确定了。用两组概率算出的期望支付却不同。

![股价涨到 130 美元时看涨期权支付 30 美元，跌到 80 美元时支付 0。实际上涨概率 70% 对应的期望支付为 21 美元，风险中性上涨概率 40% 对应 12 美元。](#fig-weights)
*金额以美元计。期权只在股价上涨时才有支付。本例中，$Q$ 给上涨的权重较低。*

为什么这份期权今天值 12 美元？假设借贷利率相同，交易没有费用，股票和期权都能按任意份额买卖，也允许卖空。只用股票和无风险账户就能复制这份期权。今天买入 0.6 股，借入 48 美元。明天卖股还款后，两种状态下的净收入以美元计分别为
$$
\begin{aligned}
0.6\times130-48&=30,\\
0.6\times80-48&=0.
\end{aligned}
$$
这个组合在两种状态下的价值都恰好等于期权的到期支付，今天只需投入 $0.6\times100-48=12$ 美元。若期权和组合价格不同，就可以买入较便宜的一方，卖空较贵的一方，今天收下差价，明天两边的收支恰好抵消。

## 性质

**复制与价格的唯一性.**

如果明天股价还可能持平呢？股价为 100 美元时，原组合还款后剩下 12 美元，期权却一分也不付。只用股票和无风险账户，能否换个组合来复制期权？

上涨和下跌时，期权的支付相差 30 美元。这就确定了持股数。股价下跌时，卖股所得还得恰好够偿还借款，这又确定了借款额。记持股数为 $\Delta$，借款额为 $L$ 美元，则
$$
\Delta=\frac{30}{130-80}=0.6,\qquad L=80\Delta=48.
$$
这样算出的仍是原来的组合，所以股票和无风险账户无法复制期权在这三个状态下的支付。

这时，仅凭股票和无风险账户的价格，还能唯一确定风险中性测度吗？设三种状态在 $P$ 下的概率都为正，按上涨、持平、下跌的顺序记风险中性概率为 $a,b,c$。利率仍为零，股价在 $Q$ 下的期望变动也就为零。于是
$$
30a-20c=0,\qquad a+b+c=1.
$$
因此
$$
(a,b,c)=(a,1-2.5a,1.5a),\qquad 0<a<0.4.
$$
在两个端点，至少有一个状态在 $P$ 下的概率为正，在 $Q$ 下的概率却为零，违反了等价条件。区间内的每组概率都符合今天的股价。由于期权只在股价上涨时支付 30 美元，按各组概率算出的价格 $30a$ 美元却各不相同。

现在假设这份期权也开始交易。只要报价严格介于 0 和 12 美元之间，就有一组概率能同时给股票和期权定出相应的价格。若仍按原来的 12 美元报价，买入原组合、卖空期权，今天的净支出为零。明天不论涨跌，收支都正好相抵，若股价持平则净赚 12 美元。这就构成了套利。

**资产定价基本定理.** 考虑只有一个初始节点的有限期、有限状态树。假定各终端状态的现实概率都为正，交易无摩擦，可以自由借贷和卖空。若每期的持仓只根据该期开始时已知的信息确定，就称策略是可预测的。若建仓后调仓所需的资金都由组合本身提供，期间也不从中取钱，就称策略是自融资的。

市场无套利当且仅当风险中性测度存在。在无套利的市场中，风险中性测度唯一当且仅当市场完备。完备是指每一笔取有限值、由到期信息 $\mathcal F_T$ 确定的支付，都能用可预测的自融资策略复制。

即使有多个风险中性测度，它们对可复制的支付也给出同一个价格。设一份合约只在 $T$ 时支付 $X_T$，复制组合在时刻 $t$ 的价值为 $V_t$。在上述有限模型中，每期开始时持仓已定。给定当时的信息，各项资产在这一期的折现收益增量在 $Q$ 下的条件期望都为零。由于组合自融资，组合的折现价值 $V_t/B_t$ 也是鞅。代入到期条件 $V_T=X_T$，就得到时刻 $t$ 的合约价格
$$
V_t=B_t\,\mathbb E_Q\!\left[\frac{X_T}{B_T}\,\middle|\,\mathcal F_t\right].
$$
在连续时间模型中，若复制组合的折现价值仍是真鞅，同一公式也成立。

## 关联

**测度变换与计价物.**

回到只有涨跌两种状态的例子。对每个状态，风险中性概率与现实概率之比就是该状态下的 [[radon-nikodym-and-lebesgue-decomposition|Radon–Nikodym 密度]] $Z_T=\mathrm dQ/\mathrm dP$。
$$
Z_T=\begin{cases}
0.4/0.7=4/7 & \text{上涨},\\
0.6/0.3=2 & \text{下跌}.
\end{cases}
$$
密度 $Z_T$ 用来调整各状态的概率，$1/B_T$ 用来折现。

本节计算现价时都假设初始信息 $\mathcal F_0$ 平凡，即期初已知的事件概率只能是零或一。仍考虑只在 $T$ 时支付 $X_T$ 的合约，且其折现价值在 $Q$ 下是真鞅。用 $Z_T$ 把期望换回现实概率测度 $P$，合约现价可写为
$$
\begin{aligned}
V_0&=\mathbb E_Q[X_T/B_T]\\
&=\mathbb E_P[M_T X_T],\qquad M_T=\frac{Z_T}{B_T}.
\end{aligned}
$$
$M_T$ 称为**随机折现因子**。

**股票的漂移率.** 换一组概率会怎样改变股票的预期收益率？在不分红的 [[black-scholes-formula|Black–Scholes 模型]]中，设 $W^P$ 为 $P$ 下的标准 Brown 运动，股票的漂移率 $\mu$、波动率 $\sigma>0$ 和无风险利率 $r$ 都是常数。令 $\theta=(\mu-r)/\sigma$，取
$$
Z_T=\exp\!\left(-\theta W_T^P-\tfrac12\theta^2T\right).
$$
由 [[girsanov-theorem|Girsanov 定理]]，$W_t^Q=W_t^P+\theta t$ 是 $Q$ 下的标准 Brown 运动。把它代入股价方程，得到
$$
\begin{aligned}
\frac{\mathrm dS_t}{S_t}
&=\mu\,\mathrm dt+\sigma\,\mathrm dW_t^P\\
&=r\,\mathrm dt+\sigma\,\mathrm dW_t^Q.
\end{aligned}
$$
漂移率从 $\mu$ 变为 $r$，波动率仍是 $\sigma$。在这个常系数模型中，折现股价 $\mathrm e^{-rt}S_t$ 在 $Q$ 下是鞅。

**远期测度.** 如果无风险利率也会随机变化，今天通常还不知道账户在 $T$ 时的价值，折现因子 $1/B_T$ 也就不能直接提出期望号。此时可以改用与合约同日到期的无违约风险零息债券作计价物。设债券可交易，价格始终为正，到期支付一个货币单位。它今天的价格为 $p(0,T)=\mathbb E_Q[1/B_T]$。

用债券现价把折现因子归一化，就得到 $\mathcal F_T$ 上的 $T$ 远期测度 $Q^T$ 及相应的定价公式
$$
\begin{aligned}
\frac{\mathrm dQ^T}{\mathrm dQ}&=\frac{1}{B_T p(0,T)},\\
V_0&=p(0,T)\mathbb E_{Q^T}[X_T].
\end{aligned}
$$

# risk-neutral measure

In a one-period model, suppose there are just two possible states tomorrow, an up state and a down state. To forecast tomorrow’s stock price, we estimate how likely each state is. To price a call expiring tomorrow, we can work backward from today’s stock price.

Suppose the only traded assets are a non-dividend-paying stock and a risk-free account. What probabilities make the expected discounted stock price tomorrow equal to today’s price? In this arbitrage-free model, the resulting distribution is the **risk-neutral measure**.

## Definition

Fix a finite horizon $T$. Let $P$ be the physical probability measure and $\mathcal F_t$ the information available at time $t$. Take a strictly positive risk-free money market account $B$ as numéraire, with $B_0=1$. This means we quote prices in units of the account.

For one unit of a traded asset, let $S_t$ denote the ex-dividend price and $D_t$ the cumulative cash distributions through $t$. Assume $D$ is an adapted process of finite variation. Express the price in account units at time $t$ and each distribution in account units on its payment date. The resulting discounted gains process is
$$
G_t=\frac{S_t}{B_t}+\int_{(0,t]}\frac{\mathrm dD_u}{B_u}.
$$

A probability measure $Q$ on $\mathcal F_T$ is a **risk-neutral measure**, or an **equivalent martingale measure** for the numéraire $B$, if $Q$ and $P$ assign probability zero to the same events and $G$ is a [[martingale|martingale]] under $Q$ for every traded asset. This requires $G_t$ to be $\mathcal F_t$-measurable and integrable under $Q$, with
$$
\mathbb E_Q[G_t\mid\mathcal F_s]=G_s
\quad (0\le s\le t\le T).
$$

## Examples

**The probability of a rise and the call price.**

A stock trades at USD 100 today. Under $P$, it has a 70% chance of rising to USD 130 tomorrow and a 30% chance of falling to USD 80. It pays no dividends and the risk-free rate is zero, so $G_t=S_t$. Let $q$ be the probability of a rise under $Q$. The martingale condition gives
$$
130q+80(1-q)=100,\qquad q=0.4.
$$

Consider a European call on one share with a strike of USD 100, expiring tomorrow. The stock price at expiry determines the payoff. The expected payoff depends on which probabilities we use.

![The call pays USD 30 if the stock rises to 130 and zero if it falls to 80. Its expected payoff is USD 21 under P and USD 12 under Q.](#fig-weights)
*Amounts in USD. The call pays only in the up state, which gets less weight under $Q$.*

Why does the call cost USD 12 today? Assume frictionless trading in fractional units, unrestricted short sales and a common borrowing and lending rate. We can replicate the call using only the stock and the account. Buy 0.6 shares and borrow USD 48. If we sell the shares and repay the loan tomorrow, the amounts left in the two states, in USD, are
$$
\begin{aligned}
0.6\times130-48&=30,\\
0.6\times80-48&=0.
\end{aligned}
$$
The portfolio matches the call’s payoff in both states and costs $0.6\times100-48=12$ dollars today. If the prices differed, we could buy the cheaper position, sell the more expensive one short and keep the difference. Tomorrow’s cash flows would cancel.

## Properties

**Replication and uniqueness.**

Now suppose the stock can also close unchanged at USD 100. In that state the portfolio would leave USD 12 after repayment, while the call would pay nothing. Could a different position in the stock and the account replicate the call?

The USD 30 difference between the up and down payoffs fixes the number of shares $\Delta$. In the down state, selling the shares must yield just enough to repay the loan of $L$ dollars. Thus
$$
\Delta=\frac{30}{130-80}=0.6,\qquad L=80\Delta=48.
$$
Any portfolio that matches the call in the up and down states therefore misses its payoff in the third state.

Do the prices of the stock and the account still determine a unique risk-neutral measure? Suppose all three states have positive probability under $P$. Write $a,b,c$ for the risk-neutral probabilities of a rise, no change and a fall, respectively. Since the interest rate is still zero, the expected change in the stock price under $Q$ must be zero. Thus
$$
30a-20c=0,\qquad a+b+c=1.
$$
It follows that
$$
(a,b,c)=(a,1-2.5a,1.5a),\qquad 0<a<0.4.
$$
At either endpoint, at least one state that has positive probability under $P$ has zero probability under $Q$, violating equivalence. All the measures in this range agree on the stock price. But the call pays USD 30 only in the up state, so its price of $30a$ dollars varies with $a$.

Suppose the call now begins trading. For any quote strictly between USD 0 and USD 12, one of these measures prices both the stock and the call consistently. If the call still traded at USD 12, we could buy the original portfolio and sell the call short at zero net cost. Tomorrow the cash flows would cancel if the stock rose or fell, but we would earn USD 12 if it closed unchanged. This is an arbitrage.

**Fundamental theorems of asset pricing.** Consider a finite tree with a single root and positive physical probabilities for all terminal states. Trading is frictionless, with unrestricted borrowing, lending and short selling. A strategy is predictable if the holdings for each period are chosen using only information available at the start of that period. It is self-financing if all trades are financed within the portfolio, with no additional deposits or withdrawals.

There is no arbitrage if and only if a risk-neutral measure exists. In an arbitrage-free market, that measure is unique if and only if the market is complete. Completeness means that every finite-valued, $\mathcal F_T$-measurable payoff can be replicated by a predictable self-financing strategy.

Even when several risk-neutral measures exist, they agree on the price of every replicable claim. Consider a claim with a single payment $X_T$ at $T$ and let $V_t$ be the value of its replicating portfolio. In this finite model the holdings are fixed at the start of each period, and each asset’s discounted gain over the period has expectation zero under $Q$ conditional on the information available then. Since the strategy is self-financing, $V_t/B_t$ is a martingale. Using the terminal condition $V_T=X_T$ gives the claim’s price at time $t$,
$$
V_t=B_t\,\mathbb E_Q\!\left[\frac{X_T}{B_T}\,\middle|\,\mathcal F_t\right].
$$
The same formula holds in continuous time when the discounted value of the replicating portfolio is a true martingale.

## Connections

**Changes of measure and numéraire.**

In the original two-state model, the up and down states receive different weights under $P$ and $Q$. The ratio of the two probabilities in each state gives the [[radon-nikodym-and-lebesgue-decomposition|Radon–Nikodym density]] $Z_T=\mathrm dQ/\mathrm dP$,
$$
Z_T=\begin{cases}
0.4/0.7=4/7 & \text{up},\\
0.6/0.3=2 & \text{down}.
\end{cases}
$$
The density changes the probability weights. The factor $1/B_T$ discounts the payoff.

For all time-zero prices in this section, assume $\mathcal F_0$ is trivial, so every event known at the outset has probability zero or one. As before, the claim pays only at $T$ and its discounted value is a true martingale under $Q$. Using $Z_T$ to express the price as an expectation under $P$ gives
$$
\begin{aligned}
V_0&=\mathbb E_Q[X_T/B_T]\\
&=\mathbb E_P[M_T X_T],\qquad M_T=\frac{Z_T}{B_T}.
\end{aligned}
$$
The product $M_T$ is the **stochastic discount factor**.

**Stock price drift.** How does the change of measure affect the stock’s expected return? In the [[black-scholes-formula|Black–Scholes model]] without dividends, let $W^P$ be standard Brownian motion under $P$. Take constant drift $\mu$, volatility $\sigma>0$ and risk-free rate $r$. Set $\theta=(\mu-r)/\sigma$ and choose
$$
Z_T=\exp\!\left(-\theta W_T^P-\tfrac12\theta^2T\right).
$$
By [[girsanov-theorem|Girsanov's theorem]], $W_t^Q=W_t^P+\theta t$ is standard Brownian motion under $Q$. Substitution in the stock price equation gives
$$
\begin{aligned}
\frac{\mathrm dS_t}{S_t}
&=\mu\,\mathrm dt+\sigma\,\mathrm dW_t^P\\
&=r\,\mathrm dt+\sigma\,\mathrm dW_t^Q.
\end{aligned}
$$
The drift changes from $\mu$ to $r$, while volatility stays at $\sigma$. In this constant-coefficient model the discounted stock price $\mathrm e^{-rt}S_t$ is a martingale under $Q$.

**Forward measure.** With stochastic interest rates, the account value at $T$ is generally unknown today, so we cannot simply take $1/B_T$ outside the expectation. We can use a default-free zero-coupon bond as numéraire instead. Choose a traded bond with a strictly positive price that pays one unit of currency at $T$, when the claim also matures. Its price today is $p(0,T)=\mathbb E_Q[1/B_T]$.

Normalizing the discount factor by the bond price gives the $T$-forward measure $Q^T$ on $\mathcal F_T$ and the corresponding pricing formula
$$
\begin{aligned}
\frac{\mathrm dQ^T}{\mathrm dQ}&=\frac{1}{B_T p(0,T)},\\
V_0&=p(0,T)\mathbb E_{Q^T}[X_T].
\end{aligned}
$$

# 图源 / Figure sources

```tikz fig-weights zh
\begin{tikzpicture}[>=Stealth,x=1cm,y=1cm,every node/.style={font=\large,inner sep=2pt}]
\definecolor{deep}{HTML}{126453}
\definecolor{slate}{HTML}{44546A}
\definecolor{earth}{HTML}{865327}
\node[text=slate] at (0,1.44) {股价 $130$};
\node[text=slate] at (3.12,1.44) {股价 $80$};
\node[text=slate] at (6,1.07) {期望支付};
\node[fill=slate!6,rounded corners=2pt,inner sep=5pt] at (0,.75) {支付 $30$};
\node[fill=slate!6,rounded corners=2pt,inner sep=5pt] at (3.12,.75) {支付 $0$};
\draw[slate!45] (-1.88,.23) -- (7.1,.23);
\foreach \y/\m/\a/\b/\c/\col in {-.34/P/0.7/0.3/21/earth,-1.32/Q/0.4/0.6/12/deep}{
\node[text=\col] at (-1.8,\y) {$\m$};
\node[text=\col] at (0,\y) {$\a\times 30$};
\node[text=slate] at (1.56,\y) {$+$};
\node[text=\col] at (3.12,\y) {$\b\times 0$};
\node[text=slate] at (4.67,\y) {$=$};
\node[text=\col,fill=\col!7,rounded corners=2pt,inner sep=6pt] at (6,\y) {$\c$};
}
\end{tikzpicture}
```

```tikz fig-weights en
\begin{tikzpicture}[>=Stealth,x=1cm,y=1cm,every node/.style={font=\large,inner sep=2pt}]
\definecolor{deep}{HTML}{126453}
\definecolor{slate}{HTML}{44546A}
\definecolor{earth}{HTML}{865327}
\node[text=slate] at (0,1.44) {Stock $130$};
\node[text=slate] at (3.12,1.44) {Stock $80$};
\node[text=slate] at (6,1.07) {Mean payoff};
\node[fill=slate!6,rounded corners=2pt,inner sep=5pt] at (0,.75) {Call $30$};
\node[fill=slate!6,rounded corners=2pt,inner sep=5pt] at (3.12,.75) {Call $0$};
\draw[slate!45] (-1.88,.23) -- (7.1,.23);
\foreach \y/\m/\a/\b/\c/\col in {-.34/P/0.7/0.3/21/earth,-1.32/Q/0.4/0.6/12/deep}{
\node[text=\col] at (-1.8,\y) {$\m$};
\node[text=\col] at (0,\y) {$\a\times 30$};
\node[text=slate] at (1.56,\y) {$+$};
\node[text=\col] at (3.12,\y) {$\b\times 0$};
\node[text=slate] at (4.67,\y) {$=$};
\node[text=\col,fill=\col!7,rounded corners=2pt,inner sep=6pt] at (6,\y) {$\c$};
}
\end{tikzpicture}
```
