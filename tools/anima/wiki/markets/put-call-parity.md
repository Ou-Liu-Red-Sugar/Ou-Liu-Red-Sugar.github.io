+++
order = 4
catalog_order = 500
related = ["call-option", "put-option", "black-scholes-formula", "risk-neutral-measure", "implied-volatility", "enterprise-value-bridge", "credit-spread-and-repo-funding"]
aliases = ["期权平价恒等式", "看涨看跌平价", "put-call parity", "put/call parity"]
keywords = ["合成远期", "synthetic forward", "平价套利"]
passages = [
  { url = "/learning/stochastic.pdf#page=188", order = 139 },
]

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=188"
zh = "随机过程与金融市场 PDF"
en = "Stochastic Processes and Financial Markets PDF"

[[references]]
author = "Alfred Chong"
title = "General Properties of Options"
url = "https://aimo.web.illinois.edu/Chapter_2.pdf"
lang = "en"
locators = [{ locator = "§2.2.12 · Synthetic forward", page = 11 }, { locator = "§2.3.5 · Put-call parity at time t", page = 22 }, { locator = "§§2.3.9–2.3.11 · Early exercise", page = 25 }]

[[references]]
author = "Martin Haugh"
title = "The Black-Scholes Model"
url = "https://www.columbia.edu/~mh2078/FoundationsFE/BlackScholes.pdf"
lang = "en"
locators = [{ locator = "§3 · Put-Call Parity, Eq. (21)", page = 6 }]

[[references]]
author = "Options Industry Council"
title = "Put/Call Parity"
url = "https://www.optionseducation.org/advancedconcepts/put-call-parity"
lang = "en"
locators = [{ locator = "Arbitrage · Synthetic positions" }]

[[references]]
author = "Robert C. Merton"
title = "On the Pricing of Corporate Debt: The Risk Structure of Interest Rates"
url = "https://onlinelibrary.wiley.com/doi/10.1111/j.1540-6261.1974.tb03058.x/full"
lang = "en"
locators = [{ locator = "§III · On Pricing “Risky” Discount Bonds" }]
+++

# 看涨看跌平价关系

假设我们买入一份欧式[[call-option|看涨期权]]，同时卖出一份欧式[[put-option|看跌期权]]。两份期权的标的是同一只股票，行权价都是 $K$，也在同一天到期。以下按每份期权对应一股计算。

到期时，若股价高于 $K$，我们可以按 $K$ 买入一股。若股价低于 $K$，看跌期权的买方可以按 $K$ 把股票卖给我们。只要对方行权，我们就有义务买入。

事先约定到期按 $K$ 买入一股，就构成了远期合约的多头头寸。这个头寸和上面的期权组合在到期时的净支付相同，期间也都没有现金收支。在无套利市场中，两者今天的价值就应相同。这样一来，看涨和看跌期权的价格就有了确定的关系。

## 定义

在时刻 $t<T$，记同一只股票的欧式看涨期权和欧式看跌期权的每股价格分别为 $C_t$ 和 $P_t$。两者的行权价 $K$、到期日 $T$ 和结算方式相同。记股价为 $S_t$，剩余年限为 $\tau=T-t$，无风险利率 $r$ 和连续股息率 $q$ 均为固定的连续复利年率。

假设市场无摩擦、无套利，可以按无风险利率自由借贷，卖空股票和期权，并将股息再投资。**看涨看跌平价关系**指同一时刻看涨期权与看跌期权的价格之差满足
$$
C_t-P_t=S_t e^{-q\tau}-K e^{-r\tau}.
$$

## 例子

**到期支付与建仓成本.**

买入看涨期权、卖出看跌期权，建仓时的净支出为 $C_t-P_t$。若结果为负，就是建仓时净收了一笔权利金。记到期股价为 $S_T$，两份期权的合计支付为
$$
(S_T-K)^+-(K-S_T)^+=S_T-K.
$$

![到期支付为一条斜率为 1 的直线。行权价以下的负支付来自看跌期权空头，行权价以上的正支付来自看涨期权多头，两段在行权价处相接。](#fig-payoff)
*股价恰好等于行权价时，两份期权的到期支付都为零。图中尚未计入建仓时收付的权利金。*

要复制图中的支付，到期时需要一股股票和一笔应还 $K$ 的借款。今天买入 $e^{-q\tau}$ 股，另借入 $K e^{-r\tau}$。把收到的股息全部按当时股价再投资，持股数就会按股息率 $q$ 连续增长，到期正好有一股。到期还款时，借款连本带息也正好是 $K$。这个组合中途没有净现金收支，期初净成本就是平价等式的右边。

远期合约今天的价值取决于约定的交割价。对一份今天签订、到期日为 $T$ 的远期合约，使合约初始价值为零的交割价称为远期价格，记作 $F_{t,T}$。在上述连续股息率假设下，
$$
\begin{aligned}
F_{t,T}&=S_t e^{(r-q)\tau},\\
C_t-P_t&=e^{-r\tau}(F_{t,T}-K).
\end{aligned}
$$
只有当行权价恰好等于远期价格时，期权组合才可以零成本建立。

**已知现金股息.** 若改为在持有期内的已知日期支付金额确定的现金股息，记各笔股息在 $t$ 时的现值之和为 $D_t$。今天买入一股，同时按各笔股息的现值分别借款。每次领到股息，就用它还清相应的借款。这样，到期持有一股所需的初始净投入为 $S_t-D_t$。平价关系相应变为
$$
C_t-P_t=S_t-D_t-Ke^{-r\tau}.
$$

**报价偏离平价.** 假设股票不分红，现价和行权价均为 100 美元，两份期权都在一年后到期，按连续复利计的无风险年利率为 5%。市场上有人愿意以 10 美元买入看涨期权，也有人愿意以 4 美元卖出看跌期权。若按这两笔报价卖出看涨期权、买入看跌期权，我们能收到多少？把净收入与复制原组合的成本作比较，金额均以美元计。
$$
\begin{aligned}
\text{净收入}&=10-4=6,\\
\text{复制成本}&=100-100e^{-0.05}\\
&\approx4.88.
\end{aligned}
$$
期权组合较贵，所以我们按上述报价卖出这个组合，同时买入一股股票并借入 $100e^{-0.05}$ 美元。忽略交易费用，今天净收
$$
6+100e^{-0.05}-100\approx1.12\quad\text{美元}.
$$
到期股价高于 100 美元时，看涨期权的买方可以按 100 美元向我们买股。股价低于 100 美元时，我们可以行使看跌期权，按 100 美元卖股。股价恰好为 100 美元时，直接按市价卖出即可。把一股股票和两份期权的到期价值合起来，恰好够还清借款。以美元计，
$$
S_T-(S_T-100)^++(100-S_T)^+=100.
$$

若期权组合反而便宜，就买入看涨期权、卖出看跌期权，同时[[short-selling|卖空]]一股股票，存入 $100e^{-0.05}$ 美元。到期时，存款连本带息为 100 美元，正好够买回一股归还出借人。两个方向都要按每笔交易能成交的价格计算。卖空股票还得先确认能否借到股票，以及价差能否覆盖借券费等成本。

## 性质

**隐含波动率与提前行权.**

**隐含波动率.** 对满足平价关系的一对欧式期权，能从两份报价反推出不同的波动率吗？在 [[black-scholes-formula|Black–Scholes 公式]]中，若给两份期权设定相同的波动率，再一起调高或调低，两个价格都会变，价差却不变。模型与市场给出的价差相同，所以一旦模型算出的看涨期权价格等于报价，看跌期权的价格也就与报价相符。因此在其他输入一致、正解存在且唯一时，两者的[[implied-volatility|隐含波动率]]相同。

**美式期权.** 买方可以提前行权，卖方就可能在到期前交割。此时只比较到期支付已经不够。仍取相同的行权价和到期日，记美式看涨、看跌期权的价格为 $C_t^{\mathrm{Am}}$ 和 $P_t^{\mathrm{Am}}$。若股票不分红且 $r\ge 0$，则
$$
S_t-K\le C_t^{\mathrm{Am}}-P_t^{\mathrm{Am}}
\le S_t-Ke^{-r\tau}.
$$

**上界.** 美式看涨期权的持有人可以等到到期日再行权，因而 $C_t^{\mathrm{Am}}\ge C_t$。反过来，若美式看涨期权更贵，我们就卖出这份期权，买入对应的欧式看涨期权，建仓时收取差价。

假如对方在 $u<T$ 时提前行权，我们要交付一股股票，并收到 $K$。由欧式期权的平价关系及 $P_u\ge 0$、$r\ge 0$ 可知
$$
\begin{aligned}
C_u&=P_u+S_u-Ke^{-r(T-u)}\\
&\ge S_u-K.
\end{aligned}
$$
因此，卖掉欧式看涨期权所得加上 $K$，足够按市价买入一股交割。若对方没有提前行权，两份期权到期时的收支正好抵消。这样，建仓时收取的差价就成了无风险利润，故 $C_t^{\mathrm{Am}}=C_t$。

美式看跌期权的持有人也可以等到到期日，故 $P_t^{\mathrm{Am}}\ge P_t$。由此得到上界
$$
\begin{aligned}
C_t^{\mathrm{Am}}-P_t^{\mathrm{Am}}
&\le C_t-P_t\\
&=S_t-Ke^{-r\tau}.
\end{aligned}
$$

**下界.** 卖空一股股票，买入美式看涨期权、卖出美式看跌期权，同时存入 $K$。由于股票不分红，卖空期间无须补付股息。利率非负，存款随时都够支付 $K$。

若对方提前行使看跌期权，就取出 $K$ 买下股票归还出借人，手中还留有看涨期权。若对方没有提前行权，到期时也能用这笔存款买回股票。股价高于 $K$ 时我们行使看涨期权，低于 $K$ 时对方可以行使看跌期权，股价恰好为 $K$ 时按市价买入即可。无论何时交割，都不必再投入资金。因此在无套利市场中，建仓成本不能为负。
$$
C_t^{\mathrm{Am}}-P_t^{\mathrm{Am}}+K-S_t\ge 0.
$$

## 关联

**公司债的违约损失.**

在 Merton 的公司债定价模型中，考虑一家只发行普通股和一笔零息债的公司，债券面值为 $D$，到期日为 $T$。为简化起见，本例另假设公司在到期前不再融资。公司在此期间也不向股东分配现金。

只在到期日判断是否违约。若资产不足以偿还债务，全部资产都归债权人，不计破产成本。记时刻 $t$ 公司全部资产的价值为 $A_t$，股权与债务的市场价值分别为 $E_t$ 和 $L_t$。到期时，股东和债权人的所得分别为
$$
\begin{aligned}
E_T&=(A_T-D)^+,\\
L_T&=D-(D-A_T)^+.
\end{aligned}
$$
股东的到期所得与一份看涨期权的支付相同，标的是公司全部资产，行权价为 $D$。债权人少收的金额恰好等于一份同标的、同行权价、同到期日的看跌期权的支付。记这份看跌期权在 $t$ 时的价格为 $P_t^A$。由平价关系，
$$
\begin{aligned}
L_t&=De^{-r\tau}-P_t^A,\\
E_t&=A_t-L_t.
\end{aligned}
$$
这里的 $A_t$ 包括公司全部资产。若[[enterprise-value-bridge|从企业价值推算普通股价值]]时只估算了经营业务，还要加上未计入的非经营资产。

# put–call parity

Suppose we buy a European [[call-option|call]] and write a European [[put-option|put]] on the same stock, with the same strike $K$ and expiry. Each option covers one share.

If the stock finishes above $K$, we can buy a share for $K$. If it finishes below $K$, the put holder can sell us a share for $K$, and we must buy it if the holder exercises.

A commitment to buy one share at expiry for $K$ is a long forward position. It has the same payoff as the two options combined. Neither position has any interim cash flows, so both must have the same value today in an arbitrage-free market. This ties the call and put prices together.

## Definition

Let $C_t$ and $P_t$ be the prices per share at time $t<T$ of a European call and put on the same stock with the same strike $K$, expiry $T$ and settlement terms. Write $S_t$ for the stock price and $\tau=T-t$ for the time to expiry in years. The risk-free rate $r$ and continuous dividend yield $q$ are constant, continuously compounded annual rates.

Assume a frictionless, arbitrage-free market with unrestricted borrowing and lending at the risk-free rate, short selling and dividend reinvestment. **Put–call parity** is the relation
$$
C_t-P_t=S_t e^{-q\tau}-K e^{-r\tau}.
$$

## Examples

**Payoffs and initial costs.**

Buying the call and writing the put costs $C_t-P_t$ in net premiums. A negative cost means we receive cash up front. If the stock price at expiry is $S_T$, the combined payoff is
$$
(S_T-K)^+-(K-S_T)^+=S_T-K.
$$

![The combined payoff is a straight line with slope one. The short put accounts for the negative part below the strike and the long call for the positive part above it. The two segments meet at the strike.](#fig-payoff)
*At the strike, both options pay zero. The graph excludes the premiums paid and received at inception.*

We can replicate this payoff by holding one share and owing $K$ at expiry. Buy $e^{-q\tau}$ shares today and reinvest each dividend in the stock. The share count grows at rate $q$, reaching one at expiry. At the same time, borrow $K e^{-r\tau}$ so that the repayment is $K$. The portfolio has no net interim cash flows. Its initial cost is the right-hand side of the parity equation.

The value of a forward depends on the agreed delivery price. The forward price $F_{t,T}$ is the delivery price that makes a new contract expiring at $T$ worth zero today. With the continuous dividend yield assumed above,
$$
\begin{aligned}
F_{t,T}&=S_t e^{(r-q)\tau},\\
C_t-P_t&=e^{-r\tau}(F_{t,T}-K).
\end{aligned}
$$
The option position therefore costs zero only when the strike equals the forward price.

**Known cash dividends.** Suppose instead that the stock pays known cash dividends on fixed dates during the holding period. Let $D_t$ be their present value. Buy one share and borrow against the dividends, using each payment to settle the corresponding loan. The net cost of obtaining one share at expiry falls to $S_t-D_t$, so
$$
C_t-P_t=S_t-D_t-Ke^{-r\tau}.
$$

**A violation of parity.** Suppose the stock pays no dividends, spot and strike are both USD 100, and both options expire in one year. The continuously compounded annual risk-free rate is 5%. We can sell the call at a bid of USD 10 and buy the put at an ask of USD 4. Compare the net proceeds with the cost of replication, both in dollars per share.
$$
\begin{aligned}
\text{Proceeds}&=10-4=6,\\
\text{Cost}&=100-100e^{-0.05}\\
&\approx4.88.
\end{aligned}
$$
The option position is more expensive. Sell it at the quoted prices, buy one share and borrow $100e^{-0.05}$ dollars. Ignoring trading costs, the net cash inflow today is
$$
6+100e^{-0.05}-100\approx1.12\quad\text{USD}.
$$
If the stock finishes above USD 100, the call holder can buy it from us for USD 100. Below the strike, we can exercise the put to sell the share for USD 100. At the strike, we can sell at the market price. In all three cases the combined proceeds in USD exactly cover the loan repayment.
$$
S_T-(S_T-100)^++(100-S_T)^+=100.
$$

If the option position is too cheap, buy the call, write the put, [[short-selling|sell one share short]] and deposit $100e^{-0.05}$ dollars. At expiry, the deposit has grown to USD 100, enough to buy a share to return to the lender. In either direction, use executable prices for each trade. For a short sale, check whether shares are available to borrow and whether the discrepancy covers the stock loan fee and other costs.

## Properties

**Implied volatility and early exercise.**

**Implied volatility.** Changing the volatility input in the [[black-scholes-formula|Black–Scholes formula]] changes both European option prices but leaves their difference unchanged, provided we use the same volatility for both. If market quotes also satisfy parity, a volatility that fits the call quote must fit the put quote as well. With the other inputs held fixed and a unique positive solution, the two options therefore have the same [[implied-volatility|implied volatility]].

**American options.** When the holder can exercise early, the writer may have to settle before expiry. Comparing only the terminal payoffs no longer suffices. Let $C_t^{\mathrm{Am}}$ and $P_t^{\mathrm{Am}}$ be the prices of an American call and put with the same strike and expiry. For a non-dividend-paying stock and $r\ge 0$,
$$
S_t-K\le C_t^{\mathrm{Am}}-P_t^{\mathrm{Am}}
\le S_t-Ke^{-r\tau}.
$$

**Upper bound.** An American call holder can wait until expiry, so $C_t^{\mathrm{Am}}\ge C_t$. Suppose the American call were more expensive. We could write it, buy the European call and collect the difference today.

If the holder exercises at $u<T$, we owe one share and receive $K$. Since $P_u\ge 0$ and $r\ge 0$, parity for the European options gives
$$
\begin{aligned}
C_u&=P_u+S_u-Ke^{-r(T-u)}\\
&\ge S_u-K.
\end{aligned}
$$
Selling the European call and adding the $K$ we receive gives us enough to buy the share for delivery. If there is no early exercise, the two positions offset each other at expiry. Either way, the initial premium difference would be an arbitrage profit. Hence $C_t^{\mathrm{Am}}=C_t$.

The American put holder can also wait until expiry, so $P_t^{\mathrm{Am}}\ge P_t$. This gives the upper bound
$$
\begin{aligned}
C_t^{\mathrm{Am}}-P_t^{\mathrm{Am}}
&\le C_t-P_t\\
&=S_t-Ke^{-r\tau}.
\end{aligned}
$$

**Lower bound.** Short one share, buy the American call, write the American put and deposit $K$. The stock pays no dividends, so we owe the lender no dividend payments. Since interest rates are nonnegative, at least $K$ is available at any time.

If the put holder exercises early, withdraw $K$, take delivery of the share and return it to the lender. We still own the call. Otherwise we can buy back the share at expiry. Above the strike we exercise the call. Below it the put holder can exercise. At the strike we can buy in the market. This position covers all obligations, so its initial cost cannot be negative.
$$
C_t^{\mathrm{Am}}-P_t^{\mathrm{Am}}+K-S_t\ge 0.
$$

## Connections

**Default losses on corporate debt.**

Consider a firm in Merton’s model financed by common equity and a single zero-coupon bond with face value $D$ due at $T$. For simplicity, assume in this example that the firm raises no new capital before maturity. It also makes no payouts to shareholders in the meantime.

Default can occur only at maturity. If assets fall short of the promised payment, creditors take all the assets. There are no bankruptcy costs. Let $A_t$ be the total value of the firm’s assets and $E_t$ and $L_t$ the market values of equity and debt at time $t$. At maturity, shareholders and creditors receive
$$
\begin{aligned}
E_T&=(A_T-D)^+,\\
L_T&=D-(D-A_T)^+.
\end{aligned}
$$
Equity has the payoff of a call on the firm’s assets with strike $D$. The shortfall borne by creditors equals the payoff of a put on the same assets with the same strike and expiry. Let $P_t^A$ be the price of that put. Put–call parity gives
$$
\begin{aligned}
L_t&=De^{-r\tau}-P_t^A,\\
E_t&=A_t-L_t.
\end{aligned}
$$
Here $A_t$ includes all assets. An [[enterprise-value-bridge|enterprise-to-equity value bridge]] starting with the value of operations must add non-operating assets omitted from that valuation.

# 图源 / Figure sources

```tikz fig-payoff zh
\begin{tikzpicture}[x=1cm,y=1cm,>=Stealth,every node/.style={inner sep=3pt,font=\large}]
\definecolor{night}{HTML}{475669}
\definecolor{leaf}{HTML}{076D55}
\definecolor{rust}{HTML}{A34522}
\draw[->,night,semithick] (0,-2.18)--(0,2.68) node[above] {到期支付};
\draw[->,night,semithick] (0,0)--(7.18,0) node[right] {$S_T$};
\node[anchor=east] at (0,0) {$0$};
\node[anchor=east] at (0,-1.9) {$-K$};
\draw[rust,very thick] (0,-1.9)--(3.35,0);
\draw[leaf,very thick] (3.35,0)--(6.70,1.9);
\filldraw[night] (3.35,0) circle (2.2pt) node[below right] {$K$};
\node[rust,align=center] (put) at (4.85,-1.46) {看跌期权空头\\$-(K-S_T)^+$};
\node[leaf,align=center] (call) at (2.00,1.54) {看涨期权多头\\$(S_T-K)^+$};
\draw[leaf,->] (call.east) -- (5.20,1.055);
\draw[rust,->] (put.west) -- (1.52,-1.04);
\end{tikzpicture}
```

```tikz fig-payoff en
\begin{tikzpicture}[x=1cm,y=1cm,>=Stealth,every node/.style={inner sep=3pt,font=\large}]
\definecolor{night}{HTML}{475669}
\definecolor{leaf}{HTML}{076D55}
\definecolor{rust}{HTML}{A34522}
\draw[->,night,semithick] (0,-2.18)--(0,2.68) node[above] {Payoff};
\draw[->,night,semithick] (0,0)--(7.18,0) node[right] {$S_T$};
\node[anchor=east] at (0,0) {$0$};
\node[anchor=east] at (0,-1.9) {$-K$};
\draw[rust,very thick] (0,-1.9)--(3.35,0);
\draw[leaf,very thick] (3.35,0)--(6.70,1.9);
\filldraw[night] (3.35,0) circle (2.2pt) node[below right] {$K$};
\node[rust,align=center] (put) at (4.85,-1.46) {Short put\\$-(K-S_T)^+$};
\node[leaf,align=center] (call) at (2.00,1.54) {Long call\\$(S_T-K)^+$};
\draw[leaf,->] (call.east) -- (5.20,1.055);
\draw[rust,->] (put.west) -- (1.52,-1.04);
\end{tikzpicture}
```
