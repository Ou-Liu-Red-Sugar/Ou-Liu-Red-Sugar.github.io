+++
order = 30
catalog_order = 562
related = ["call-option", "put-call-parity", "option-greeks", "hedging", "two-layer-portfolio-protection"]
aliases = ["认沽期权", "卖权", "看跌期权的内在价值", "Intrinsic value of a put", "保护性看跌期权策略", "Protective put", "备足现金卖出看跌期权", "Cash-secured put"]
keywords = ["married put", "保护性看跌期权", "现金担保看跌期权", "put", "行权指派", "执行价格", "实值看跌期权"]
passages = [
  { url = "/zh/notebook/credit-tail-risk-hedging/#nb-p05-tail-puts", order = 186 },
  { url = "/zh/notebook/portfolio-two-layer-protection/#nb-m03-tactical-hedge", order = 239 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/credit-tail-risk-hedging/"
zh = "NB-P05 · 信用与尾部风险对冲"
en = "NB-P05 · Credit and Tail-Risk Hedging"

[[sources]]
collection = "notebook"
url = "/zh/notebook/portfolio-two-layer-protection/"
zh = "NB-M03 · 组合共同暴露、共因上限与两层防线"
en = "NB-M03 · Shared Exposures and Two-Layer Protection"

[[references]]
author = "The Options Clearing Corporation"
title = "Equity Options"
url = "https://www.theocc.com/clearance-and-settlement/clearing/equity-options-product-specifications"
lang = "en"
locators = [{ locator = "Unit of Trade, Exercise Style and Exercise Settlement Time" }]

[[references]]
author = "The Options Clearing Corporation"
title = "Index Options"
url = "https://www.theocc.com/clearance-and-settlement/clearing/index-options"
lang = "en"
locators = [{ locator = "Exercise Style and Exercise Settlement Price" }]

[[references]]
author = "Options Industry Council"
title = "Long Put"
url = "https://www.optionseducation.org/strategies/all-strategies/long-put"
lang = "en"
locators = [{ locator = "Net Position, Max Loss and Breakeven" }]

[[references]]
author = "Options Industry Council"
title = "Protective Put (Married Put)"
url = "https://www.optionseducation.org/strategies/all-strategies/protective-put-married-put"
lang = "en"
locators = [{ locator = "Position and timing of the stock purchase, Maximum Loss" }]

[[references]]
author = "Options Industry Council"
title = "Cash-Secured Put"
url = "https://www.optionseducation.org/strategies/all-strategies/cash-secured-put"
lang = "en"
locators = [{ locator = "Description and Net Position" }]

[[references]]
author = "Options Industry Council"
title = "Naked Put (Uncovered Put, Short Put)"
url = "https://www.optionseducation.org/strategies/all-strategies/naked-put-uncovered-put-short-put"
lang = "en"
locators = [{ locator = "Volatility and Comments" }]

[[references]]
author = "FINRA"
title = "Rule 2360. Options"
url = "https://www.finra.org/rules-guidance/rulebooks/finra-rules/2360"
lang = "en"
locators = [{ locator = "§(b)(23)(A)(ii)–(viii), exercise cut-off times and contrary instructions, and (C), allocation of exercise notices" }]

[[references]]
author = "Options Industry Council"
title = "Options Assignment"
url = "https://www.optionseducation.org/referencelibrary/faq/options-assignment"
lang = "en"
locators = [{ locator = "How can I tell when I will be assigned? Assignment of an opening sale and exercise by exception" }]

[[references]]
author = "Martin Haugh"
title = "Martingale Pricing Theory in Discrete-Time and Discrete-Space Models"
url = "https://www.columbia.edu/~mh2078/FoundationsFE/MartingalePricingDiscreteModels.pdf"
lang = "en"
locators = [{ locator = "Appendix B, Theorem 15 and Eq. (17)", page = 25 }, { locator = "Example 14, Pricing an American Put Option", page = 26 }]

[[references]]
author = "Cboe"
title = "Trading Strategies for Extended Global Trading Hours for VIX and SPX Options"
url = "https://www.cboe.com/insights/posts/trading-strategies-for-extended-global-trading-hours-for-vix-and-spx-options"
lang = "en"
locators = [{ locator = "§2, SPX volatility skew on October 22, 2021" }]
+++

# 看跌期权

买入一份实物交割的股票**看跌期权**，就有权按约定的价格卖出股票。到期时，如果股价低于这个价格，行权就比按市价卖出更划算。不过，买方为取得这项权利已经付了一笔权利金。要是行权多得的钱还抵不上权利金，单看这份期权，买方仍然亏钱。

## 定义

::: definition [看跌期权] {#def-put}
**看跌期权**（put option）的持有人有权按行权价 $K$ 卖出合约规定数量的标的资产。若合约采用现金结算，双方只结算价差。持有人也可以选择不行权。

欧式看跌期权只能在到期日行权，美式看跌期权还可以在到期前合约允许的日期行权。

实物交割时，持有人行权后交付标的资产，收到履约指派的卖方须按行权价买入。

现金结算时，记合约规定的结算价为 $S^*$，合约乘数为 $m$。持有人行权后，每张合约的应收金额为
$$
m\max(K-S^*,0).
$$
:::

::: definition [看跌期权的内在价值] {#def-put-intrinsic}
设股票看跌期权的每股行权价为 $K$，时点 $t$ 的股价为 $S_t$。这份期权在该时点的每股**内在价值**为
$$
I_t=(K-S_t)^+=\max(K-S_t,0).
$$
内在价值不扣除权利金。若 $S_t<K$，这份看跌期权就处于**实值**状态。
:::

::: definition [保护性看跌期权策略] {#def-protective-put}
投资者为已经持有的股票买入看跌期权，期权合约对应的股数与持股数相同，这种做法称为**保护性看跌期权策略**（protective put）。若同时买入股票与看跌期权，这种组合在英文中称为 married put。
:::

::: definition [备足现金卖出看跌期权] {#def-cash-secured-put}
**备足现金卖出看跌期权**（cash-secured put）是指卖出实物交割的股票看跌期权时，预留足够的现金。即使全部合约都被指派履约，卖方也能按行权价买入约定的全部股票。
:::

## 例子

**行权价与盈亏平衡价.**

假设投资者买入 10 张 Apple（`AAPL`）股票的看跌期权，每张对应 100 股。行权价为每股 190 美元，权利金为每股 6 美元。

本例中，买卖双方都持仓至到期。若期权实值，买方全部行权，卖方的 10 张合约也全部被指派履约。否则买方不行权，卖方也不被指派。以下忽略利息、股息和交易费用。

如果到期股价为 187 美元，买方按 190 美元行权，比按市价卖股每股多得 3 美元。扣掉权利金，买方每股仍亏 3 美元。若放弃行权，每股就要亏掉全部 6 美元权利金。

记每股行权价为 $K$，到期股价为 $S_T$，期初每股权利金为 $p_0$。单看期权，买卖双方的每股净损益分别为
$$
\begin{aligned}
\Pi_{\mathrm{long}}&=(K-S_T)^+-p_0,\\
\Pi_{\mathrm{short}}&=p_0-(K-S_T)^+.
\end{aligned}
$$

![到期股价为 184 美元时，买卖双方的损益都为零。股价低于 184 美元，买方盈利，卖方亏损。股价升到 190 美元及以上，买方每股亏 6 美元，卖方每股赚 6 美元。](#fig-net-put)
*图中不计持股损益。空心点对应上例，股价为 187 美元时，买方每股亏 3 美元。*

两条线在 184 美元处相交。此时行权多得的钱刚好抵消权利金。到期股价低于盈亏平衡价 $K-p_0$，买方才有盈利。

例如，到期股价跌到 150 美元时，买方每股净赚 $190-150-6=34$ 美元。10 张期权对应 1,000 股，合计盈利 3.4 万美元。

## 性质

**持股保护与履约成本.**

如果买方此前以每股 200 美元买入了这 1,000 股股票，到期股价为 150 美元时，股票本身每股亏 50 美元。计入看跌期权每股 34 美元的盈利后，每股还亏 16 美元。即使股价跌得更低，买方仍能按 190 美元卖股。因此，这个组合每股最多亏
$$
200-190+6=16\ \text{美元}.
$$

再看卖方。假设另一名投资者以每股 6 美元的权利金卖出 10 张同样的看跌期权。若全部被指派履约，卖方要付 19 万美元买进 1,000 股。抵扣先前收到的 6,000 美元权利金后，每股净支出为 184 美元。按当时 150 美元的市价计算，卖方每股亏 34 美元。

预留 19 万美元能保证卖方有钱买股，股价下跌造成的损失仍由卖方承担。若卖方只缴了[[margin-collateral|初始保证金]]，到期前股价下跌或隐含波动率上升，都可能使买回期权平仓的成本增加。券商还可能要求卖方追加保证金。

**提前行权与到期指派.** 图中假设买方持有期权至到期。如果买方同时持有股票和美式看跌期权，提前行权就能提早拿到卖股款，但也放弃了日后再决定是否按行权价卖股的权利。要判断是否值得提前行权，可以比较立即行权与继续持有各值多少钱。

在美国，标准化股票期权若适用美国期权清算公司（OCC）的到期自动行权程序，行权与否通常取决于股票收盘价。对于看跌期权，收盘价比行权价低至少 0.01 美元，且没有相反指示，就会触发自动行权。

若期权在正常交易日到期，按美国金融业监管局（FINRA）的规则，持有人通常最迟要在美东时间当天下午 5 时 30 分决定是否行权。券商可以更早停止接受指示。

例如，行权价为 190 美元，股票收于 190.05 美元，未达到自动行权条件。盘后股价若跌到 189 美元，持有人仍可在适用的截止时间前向券商发出行权指示。

OCC 将行权通知随机分派给持有同系列期权空头的清算会员账户，再由券商按既定规则分派给卖方账户。卖方因此不能仅凭收盘价断定自己是否要买入股票。

## 关联

**行权价与期权报价.**

同一指数的看跌期权即使在同一天到期，行权价不同，能提供的保护也不同。要比较市场怎样为这些保护定价，可以把各份期权的权利金换算成[[implied-volatility|隐含波动率]]。例如，Cboe 估算了 2021 年 10 月 22 日 S&P 500 指数期权的 30 天波动率曲线。在这条曲线上，隐含波动率最高的是行权价低于指数水平的虚值看跌期权。

如果将行权价也固定下来，还可以比较看跌期权与看涨期权的报价。选取同一指数的一张欧式看跌期权和一张欧式[[call-option|看涨期权]]，两者的行权价 $K$、到期日、合约乘数 $m$ 和结算方式都相同。买入看涨期权，同时卖出看跌期权。记到期结算指数为 $S_T$，则每单位指数的到期净所得为
$$
(S_T-K)^+-(K-S_T)^+=S_T-K.
$$
这一对合约的到期净所得为 $m(S_T-K)$，相当于持有交割价为 $K$ 的指数远期多头。建仓时两份期权的权利金未必相等，二者的差额在无套利市场中受[[put-call-parity|看涨看跌平价关系]]约束。

## 补充

### 二叉树中的提前行权决策

在无摩擦、无套利的股票二叉树模型中，假设美式看跌期权每一步都可以行权。记每股行权价为 $K$，第 $n$ 步的股价和每股期权价值分别为 $S_n$ 和 $P_n$。到期时（第 $N$ 步），持有人可以行权，也可以放弃行权，所以
$$
P_N=(K-S_N)^+.
$$
从第 $N$ 步往回推。设每一步无风险投资的本息合计为本金的 $R$ 倍，$R>0$。在到期前的第 $n$ 步（$n<N$），若暂不行权，下一步仍可决定是否行权。记截至第 $n$ 步已知的信息为 $\mathcal F_n$，[[risk-neutral-measure|风险中性测度]]为 $Q$。在 $Q$ 下，按这些信息计算下一步期权价值的条件期望，再折现到本步，就得到继续持有的价值 $H_n$。

若立即行权，按行权价卖股与按市价卖股的所得之差为每股 $K-S_n$。将这个差额与继续持有的价值比较，得到
$$
\begin{aligned}
H_n&=R^{-1}\mathbb E^Q[P_{n+1}\mid\mathcal F_n],\\
P_n&=\max\{K-S_n,H_n\}.
\end{aligned}
$$
持有人可以一直等到期满，届时仍可放弃行权，所以 $H_n\ge 0$。若 $S_n>K$，按行权价卖股的收入反倒低于按市价卖股的收入。只有当 $K-S_n>H_n$ 时，立即行权才更有利。若 $K-S_n=H_n$，立即行权与继续持有一样划算。

# put option

A physically settled stock **put option** gives its holder the right to sell shares at an agreed price. If the stock trades below that price at expiry, exercising the put brings in more than selling the shares on the market. If the difference falls short of the premium paid for the put, the holder still loses money on the option.

## Definition

::: definition [Put option] {#def-put}
A **put option** gives its holder the right to sell a specified quantity of the underlying asset at the strike price $K$. If the contract calls for cash settlement, the price difference determines the cash payment instead. In either case, the holder may choose not to exercise.

A European put can be exercised only at expiry. An American put can also be exercised on any earlier date the contract permits.

With physical settlement, the exercising holder delivers the asset and the assigned writer must buy it at the strike price.

With cash settlement, no asset changes hands. Let $S^*$ be the settlement value specified in the contract and $m$ the contract multiplier. The amount due to the holder per contract upon exercise is
$$
m\max(K-S^*,0).
$$
:::

::: definition [Intrinsic value of a put] {#def-put-intrinsic}
For a stock put with strike price $K$ and stock price $S_t$ at time $t$, the **intrinsic value** per share is
$$
I_t=(K-S_t)^+=\max(K-S_t,0).
$$
Intrinsic value excludes the premium. The put is **in the money** if $S_t<K$.
:::

::: definition [Protective put] {#def-protective-put}
A **protective put** position combines shares an investor already owns with puts covering the same number of shares. Buying the shares and the puts at the same time is called a married put.
:::

::: definition [Cash-secured put] {#def-cash-secured-put}
An investor establishes a **cash-secured put** by selling a physically settled stock put and setting aside enough cash to buy all the shares at the strike price if assigned on every contract.
:::

## Examples

**Strike price and breakeven price.**

Suppose an investor buys ten puts on Apple (`AAPL`) stock. Each contract covers 100 shares. The strike price is USD 190 and the premium is USD 6 per share.

Assume both sides hold their positions to expiry. If the puts are in the money, the holder exercises all ten contracts and the writer is assigned on all ten. Otherwise, there is no exercise or assignment. Ignore interest, dividends and trading costs.

If the stock trades at USD 187 at expiry, exercising brings in USD 3 more per share than selling at the market price. After the premium, the holder still loses USD 3 per share. Without exercise, the loss would be the entire USD 6 premium per share.

Let $K$ be the strike, $S_T$ the stock price at expiry and $p_0$ the initial premium per share. The holder’s and writer’s net profits per share on the option alone are
$$
\begin{aligned}
\Pi_{\mathrm{long}}&=(K-S_T)^+-p_0,\\
\Pi_{\mathrm{short}}&=p_0-(K-S_T)^+.
\end{aligned}
$$

![Both sides break even at USD 184. Below USD 184 the holder profits and the writer loses money. At or above USD 190 the holder loses USD 6 per share and the writer earns USD 6.](#fig-net-put)
*The chart excludes any gain or loss on the stock. The open circle marks the holder’s loss of USD 3 per share at a stock price of USD 187.*

The two lines meet at USD 184. At that price the benefit of exercising just covers the premium. The holder makes a profit only below the breakeven price $K-p_0$.

If the stock falls to USD 150 at expiry, for instance, the holder earns $190-150-6=34$ dollars per share. The ten contracts cover 1,000 shares, so the total profit is USD 34,000.

## Properties

**Protection for the holder and the cost of assignment.**

Now suppose the holder bought the 1,000 shares for USD 200 each before buying the puts. At USD 150, the loss on the stock is USD 50 per share. The gain of USD 34 per share on the puts reduces the combined loss to USD 16 per share. Even if the stock falls further, the holder can still sell at USD 190. The maximum loss per share on the combined position is therefore
$$
200-190+6=16\ \mathrm{USD}.
$$

Consider an investor who wrote ten such puts for the same premium. If assigned on all ten contracts, the writer must pay USD 190,000 for 1,000 shares. The USD 6,000 premium reduces the net cost to USD 184 per share. At a market price of USD 150 the writer has a loss of USD 34 per share.

Setting aside USD 190,000 ensures the writer can pay for the shares but leaves the writer exposed to a fall in the stock price. A writer who posted only [[margin-collateral|initial margin]] may face a margin call before expiry if a fall in the stock price or a rise in implied volatility makes the puts more expensive to buy back.

**Early exercise and assignment at expiry.** The chart assumes the holder waits until expiry. An investor who owns the stock and an American put can exercise early to receive the sale proceeds sooner. The trade-off is that the investor loses the right to decide later whether to sell at the strike. The choice depends on the value of immediate exercise compared with the value of keeping the put.

For US standardized equity options subject to the Options Clearing Corporation’s (OCC) exercise-by-exception procedure, a put is generally exercised at expiry if the stock closes at least USD 0.01 below the strike and there are no contrary instructions.

The holder can instruct the broker to exercise or not to exercise. For options expiring on a regular trading day, the Financial Industry Regulatory Authority (FINRA) generally sets the deadline for that decision at 5:30 p.m. Eastern time. Brokers may set earlier cutoffs.

Suppose the strike is USD 190 and the stock closes at USD 190.05. The put does not qualify for exercise by exception. If the stock drops to USD 189 after hours, the holder can still instruct the broker to exercise before the applicable cutoff.

OCC assigns exercise notices at random to clearing member accounts with short positions in the same series. Brokers then allocate the assignments to short accounts under established procedures. The closing price alone cannot tell a writer whether they will have to buy the shares.

## Connections

**Strike prices and option quotes.**

Puts on the same index with the same expiry but different strikes offer different levels of protection. One way to compare how the market prices that protection is to compute the [[implied-volatility|implied volatility]] of each put from its premium. On Cboe’s estimated 30-day volatility curve for S&P 500 index options on October 22, 2021, implied volatility was highest for out-of-the-money puts with strikes below the index level.

Holding the strike fixed allows a different comparison. Pair a European put with a European [[call-option|call]] on the same index. Both have strike $K$, multiplier $m$, the same expiry and the same settlement terms. Buy the call and sell the put. If $S_T$ is the index settlement value at expiry, the combined payoff per index unit is
$$
(S_T-K)^+-(K-S_T)^+=S_T-K.
$$
The two contracts together pay $m(S_T-K)$, replicating a long forward on the index with delivery price $K$. The premiums need not be equal at inception. In an arbitrage-free market, [[put-call-parity|put–call parity]] constrains their difference.

## Supplements

### Early exercise in a binomial tree

Consider a frictionless, arbitrage-free binomial stock price model with an American put exercisable at each step. Let $K$ be the strike, $S_n$ the stock price and $P_n$ the put value per share at step $n$. At expiry (step $N$), the holder can exercise or let the put expire, so
$$
P_N=(K-S_N)^+.
$$
Work back from step $N$. Let $R>0$ be the gross risk-free return per step and $\mathcal F_n$ the information available at step $n$. At any step $n<N$, the holder can wait and decide again at the next step. The continuation value $H_n$ is the discounted conditional expectation of the next put value under the [[risk-neutral-measure|risk-neutral measure]] $Q$.

The difference per share between the proceeds from exercising immediately and those from selling at the market price is $K-S_n$. Comparing immediate exercise with continuation gives
$$
\begin{aligned}
H_n&=R^{-1}\mathbb E^Q[P_{n+1}\mid\mathcal F_n],\\
P_n&=\max\{K-S_n,H_n\}.
\end{aligned}
$$
The holder can always wait until expiry and let the put lapse, so $H_n\ge 0$. If $S_n>K$, exercising would bring in less than selling at the market price. Immediate exercise is preferable when $K-S_n>H_n$. The holder is indifferent between exercise and continuation exactly when $K-S_n=H_n$.

# 图源 / Figure sources

```tikz fig-net-put zh
\begin{tikzpicture}[line cap=round,every node/.style={font=\normalsize,inner sep=1pt}]
\definecolor{longp}{HTML}{00634D}
\definecolor{shortp}{HTML}{983F21}
\draw[longp,line width=1.3pt] (1.15,3.67)--(1.87,3.67);
\node[anchor=west] at (1.97,3.67){买方};
\draw[shortp,densely dashed,line width=1.1pt] (4.13,3.67)--(4.85,3.67);
\node[anchor=west] at (4.95,3.67){卖方};
\node[anchor=west] at (-.84,2.98){期权每股净损益（美元）};
\foreach \p in {-12,-6,0,6,12}{
 \node[anchor=east] at (-.10,{.19*\p}){$\p$};
 \draw[black!25] (0,{.19*\p})--(6.72,{.19*\p});
}
\draw[black!56] (0,0)--(6.72,0);
\draw[black!50] (0,-2.5)--(0,2.31);
\draw[black!50] (0,-2.5)--(6.72,-2.5);
\foreach \v in {172,178,184,190,196}{
 \draw[black!50] ({.28*(\v-172)},-2.5)--++(0,-.10);
 \node[anchor=north] at ({.28*(\v-172)},-2.67){$\v$};
}
\draw[black!55,densely dotted,line width=.8pt] (3.36,0)--(3.36,-2.5) (5.04,1.14)--(5.04,-2.5);
\draw[longp,line width=1.35pt] (0,2.28)--(5.04,-1.14)--(6.72,-1.14);
\draw[shortp,densely dashed,line width=1.15pt] (0,-2.28)--(5.04,1.14)--(6.72,1.14);
\fill[black!80] (3.36,0) circle (2.4pt);
\fill[shortp] (5.04,1.14) circle (2.4pt);
\fill[longp] (5.04,-1.14) circle (2.4pt);
\draw[longp,fill=white,line width=1pt] (4.2,-.57) circle (2.7pt);
\draw[longp,line width=.7pt] (4.2,-.72)--(4.2,-1.58);
\node[anchor=north,text=longp] at (4.2,-1.64){$187$};
\node at (3.36,-3.41){到期股价（美元）};
\end{tikzpicture}
```

```tikz fig-net-put en
\begin{tikzpicture}[line cap=round,every node/.style={font=\normalsize,inner sep=1pt}]
\definecolor{longp}{HTML}{00634D}
\definecolor{shortp}{HTML}{983F21}
\draw[longp,line width=1.3pt] (1.15,3.67)--(1.87,3.67);
\node[anchor=west] at (1.97,3.67){Holder};
\draw[shortp,densely dashed,line width=1.1pt] (4.13,3.67)--(4.85,3.67);
\node[anchor=west] at (4.95,3.67){Writer};
\node[anchor=west] at (-.84,2.98){Net profit per share on the put (USD)};
\foreach \p in {-12,-6,0,6,12}{
 \node[anchor=east] at (-.10,{.19*\p}){$\p$};
 \draw[black!25] (0,{.19*\p})--(6.72,{.19*\p});
}
\draw[black!56] (0,0)--(6.72,0);
\draw[black!50] (0,-2.5)--(0,2.31);
\draw[black!50] (0,-2.5)--(6.72,-2.5);
\foreach \v in {172,178,184,190,196}{
 \draw[black!50] ({.28*(\v-172)},-2.5)--++(0,-.10);
 \node[anchor=north] at ({.28*(\v-172)},-2.67){$\v$};
}
\draw[black!55,densely dotted,line width=.8pt] (3.36,0)--(3.36,-2.5) (5.04,1.14)--(5.04,-2.5);
\draw[longp,line width=1.35pt] (0,2.28)--(5.04,-1.14)--(6.72,-1.14);
\draw[shortp,densely dashed,line width=1.15pt] (0,-2.28)--(5.04,1.14)--(6.72,1.14);
\fill[black!80] (3.36,0) circle (2.4pt);
\fill[shortp] (5.04,1.14) circle (2.4pt);
\fill[longp] (5.04,-1.14) circle (2.4pt);
\draw[longp,fill=white,line width=1pt] (4.2,-.57) circle (2.7pt);
\draw[longp,line width=.7pt] (4.2,-.72)--(4.2,-1.58);
\node[anchor=north,text=longp] at (4.2,-1.64){$187$};
\node at (3.36,-3.41){Stock price at expiry (USD)};
\end{tikzpicture}
```
