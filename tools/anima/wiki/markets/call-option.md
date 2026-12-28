+++
order = 31
catalog_order = 564
related = ["put-option", "put-call-parity", "option-greeks", "hedging", "short-selling", "binary-option"]
aliases = ["认购期权", "买权", "看涨期权的内在价值与时间价值", "Intrinsic value and time value of a call", "备兑看涨期权策略", "Covered call", "裸卖出看涨期权", "Naked call"]
keywords = ["备兑开仓", "买入看涨期权", "时间价值", "uncovered call", "buy-write", "cash settlement", "卖出平仓", "short call", "实值看涨期权"]
passages = [
  { url = "/zh/notebook/portfolio-two-layer-protection/#nb-m03-tactical-hedge", order = 240 },
]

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
title = "Long Call"
url = "https://www.optionseducation.org/strategies/all-strategies/long-call"
lang = "en"
locators = [{ locator = "Net Position, Max Loss and Breakeven" }]

[[references]]
author = "Options Industry Council"
title = "Covered Call (Buy/Write)"
url = "https://www.optionseducation.org/strategies/all-strategies/covered-call-buy-write"
lang = "en"
locators = [{ locator = "Description, Max Gain and Max Loss" }]

[[references]]
author = "Options Industry Council"
title = "Naked Call (Uncovered Call, Short Call)"
url = "https://www.optionseducation.org/strategies/all-strategies/naked-call-uncovered-call-short-call"
lang = "en"
locators = [{ locator = "Description and Max Loss" }]

[[references]]
author = "上海证券交易所"
title = "上海证券交易所股票期权试点交易规则"
url = "https://www.sse.com.cn/lawandrules/sselawsrules2025/option/c/c_20250610_10781448.shtml"
lang = "zh"
locators = [{ locator = "上证发〔2015〕7 号，附件第四十七条、第四十九条及第一百六十六条第（二十二）项" }]

[[references]]
author = "Options Industry Council"
title = "Options Exercise"
url = "https://www.optionseducation.org/referencelibrary/faq/options-exercise"
lang = "en"
locators = [{ locator = "Early exercise of a covered call, intrinsic and time value, and exercise before the ex-dividend date" }]

[[references]]
author = "Options Industry Council"
title = "Theta"
url = "https://www.optionseducation.org/advancedconcepts/theta"
lang = "en"
locators = [{ locator = "Changes in option value as time passes" }]

[[references]]
author = "Alfred Chong"
title = "General Properties of Options"
url = "https://aimo.web.illinois.edu/Chapter_2.pdf"
lang = "en"
locators = [{ locator = "§2.2.12, Synthetic forward", page = 11 }, { locator = "§2.3.6, European call price bound", page = 23 }, { locator = "§§2.3.9–2.3.10, Early exercise of American calls", page = 25 }]

[[references]]
author = "Robert C. Merton"
title = "On the Pricing of Corporate Debt: The Risk Structure of Interest Rates"
url = "https://onlinelibrary.wiley.com/doi/10.1111/j.1540-6261.1974.tb03058.x/full"
lang = "en"
locators = [{ locator = "§ III, equations (9.c) and (11)" }]
+++

# 看涨期权

购买实物交割的股票**看涨期权**时，投资者先付权利金，取得按约定价格买股的权利。如果决定行权，还要按这个价格支付购股款。卖方先收取权利金，一旦被指派履约，就得按约定价格交付股票，哪怕股价已经涨得很高。

## 定义

::: definition [看涨期权] {#def-call}
**看涨期权**（call option）的持有人有权按行权价 $K$ 买入合约规定数量的标的资产。若合约采用现金结算，双方只结算价差。持有人可以选择不行权。

欧式看涨期权只能在到期日行权，美式看涨期权还可以在到期前合约允许的日期行权。

实物交割时，持有人行权后按行权价付款，收到履约指派的卖方须交付标的资产。

现金结算时，记合约规定的结算价为 $S^*$，合约乘数为 $m$。持有人行权后，每张合约的应收金额为
$$
m\max(S^*-K,0).
$$
:::

::: definition [看涨期权的内在价值与时间价值] {#def-call-intrinsic}
设股票看涨期权的每股行权价为 $K$，时点 $t$ 的股价为 $S_t$，同一时点看涨期权的每股价格为 $C_t$。这份期权的每股**内在价值** $I_t$ 与**时间价值** $U_t$ 分别为
$$
\begin{aligned}
I_t&=(S_t-K)^+=\max(S_t-K,0),\\
U_t&=C_t-I_t.
\end{aligned}
$$
若 $S_t>K$，这份看涨期权就处于**实值**状态。
:::

::: definition [备兑看涨期权策略] {#def-covered-call}
投资者持有某只股票，同时卖出该股票的看涨期权。若合约采用实物交割，且投资者的持股数足以在全部合约被指派履约时如数交股，这种组合称为**备兑看涨期权策略**（covered call）。
:::

::: definition [裸卖出看涨期权] {#def-naked-call}
卖出实物交割的股票看涨期权时，若卖方既没有相应股票，也没有用其他头寸对冲股价上涨的风险，这种做法称为**裸卖出看涨期权**（naked call）。
:::

## 例子

**行权价与购股成本.**

假设投资者买入 10 张实物交割的股票看涨期权，每张对应 100 股。行权价为每股 155 美元，权利金为每股 4 美元。买方先付 4,000 美元。若 10 张全部行权，还要支付 15.5 万美元买进 1,000 股。

本例中，买卖双方都持仓至到期。若期权实值，买方全部行权，卖方的合约也全部被指派履约。否则买方不行权，卖方也不被指派。不计利息、股息和交易费用。

如果到期股价为 157 美元，买方按 155 美元行权，每股能省下 2 美元。可买方已经为这项权利付了每股 4 美元，所以即使行权，每股仍亏 2 美元。

记行权价为 $K$，到期股价为 $S_T$，期初权利金为每股 $c_0$。单看期权，买卖双方的每股净损益分别为
$$
\begin{aligned}
\Pi_{\mathrm{long}}&=(S_T-K)^+-c_0,\\
\Pi_{\mathrm{short}}&=c_0-(S_T-K)^+.
\end{aligned}
$$

![股价不高于 155 美元时，买方每股亏 4 美元，卖方每股赚 4 美元。股价涨过 155 美元后，买方的损益逐美元增加，卖方逐美元减少，两条线在 159 美元处相交。](#fig-net-call)
*图中只计期权损益。空心点对应上例，股价为 157 美元时，买方每股亏 2 美元。*

两条线在到期股价为 159 美元时相交，买卖双方在期权上都不赚不亏。买方行权省下的钱恰好抵消权利金，所以盈亏平衡价为 $K+c_0=159$ 美元。

被指派履约的卖方先前收了每股 4 美元的权利金，交股时再收每股 155 美元的股款，两笔合起来也是每股 159 美元。把交付的股票也算在内，卖方的总损益还取决于购股成本。

## 性质

**备兑与裸卖出的损益.**

假设卖方此前以每股 140 美元买入了 1,000 股，刚好能用来履行全部 10 张合约的交股义务。若到期股价涨到 190 美元，只持股的投资者每股可赚 50 美元。看涨期权卖方却得按 155 美元交股。加上权利金，每股赚 $155-140+4=19$ 美元。

若到期股价不超过 155 美元，卖方可以留下股票和权利金。合并这两种情形，备兑组合的每股净损益（美元）为
$$
\begin{aligned}
\Pi_{\mathrm{covered}}
&=S_T-140+4-(S_T-155)^+\\
&=\min(S_T,155)-136.
\end{aligned}
$$

![仅持股的损益从股价 100 美元时亏 40 美元升至股价 190 美元时赚 50 美元。备兑组合从亏 36 美元起，股价涨到 155 美元后每股固定赚 19 美元，与仅持股的损益在股价 159 美元时相等。](#fig-covered)
*两种持仓的购股成本都是每股 140 美元。到期股价达到行权价 155 美元时，备兑组合的每股盈利就达到上限 19 美元。*

这张图的两条线也在股价为 159 美元时相交。空心点表示两种持仓的盈利相同，每股都是 19 美元。此时，卖方收到的 4 美元权利金刚好补上按 155 美元交股少赚的 4 美元。股价超过 159 美元，只持有股票才赚得更多。

股价下跌时，权利金也只能抵消每股 4 美元的损失。若到期股价跌到 100 美元，备兑组合每股仍亏 $140-100-4=36$ 美元。

**裸卖出.** 假设卖方手中没有股票，也没有其他对冲头寸。到期股价涨到 400 美元，卖方被指派履约，按市价买入股票，再按 155 美元交股。算上权利金，每股净损益为
$$
4+155-400=-241\ \text{美元}.
$$
按这 10 张合约计算，合计亏损 24.1 万美元。如果股价没有上限，裸卖出的损失也没有上限。

**卖出平仓与提前行权.** 再看买方，假设他当初买入的是美式看涨期权。到期前某天，股价为 160 美元，买方可以按每股 8 美元卖出期权平仓。若改为行权后立即卖股，扣掉购股款，每股只能拿到 $160-155=5$ 美元。直接卖出期权能多拿 3 美元，这就是当时的时间价值。

扣除期初每股 4 美元的权利金后，两种做法的每股净利润（美元）分别为
$$
\begin{aligned}
\text{卖出平仓}\quad &8-4=4,\\
\text{行权后卖股}\quad &5-4=1.
\end{aligned}
$$

为什么卖出期权能多拿这笔钱？持有人可以等到到期再付购股款，也可以在股价下跌后放弃行权。设从现在到到期日，股票都不除息。在无摩擦、无套利的市场中，若行权价和无风险利率均为正，实值看涨期权在到期前的价格就会高于其内在价值。此时，直接卖出期权比立即行权再按市价卖股更划算。

如果股票即将除息，提前行权取得股票可能让持有人领到股息。这时就要权衡股息收入与提前付款、放弃日后选择权的代价。

期权的时间价值用金额表示。[[option-greeks|Theta]] 衡量的是在股价、[[implied-volatility|隐含波动率]]等其他定价因素不变时，期权价格随时间推移而变化的速率。

## 关联

**看涨期权的到期支付.**

对于普通看涨期权，到期股价超过行权价多少，买方每股就能得到多少。另一种合约只在到期股价高于行权价时支付一笔固定金额，否则不支付。即使股价涨得再高，支付额也不再增加。这是支付固定现金的[[binary-option|二元期权]]。

买入一份欧式看涨期权，同时卖出一份欧式[[put-option|看跌期权]]。两份合约的标的、行权价 $K$、到期日、乘数和结算方式都相同。记标的资产到期价格为 $S_T$，则每单位的到期净所得为
$$
(S_T-K)^+-(K-S_T)^+=S_T-K.
$$
这与交割价为 $K$ 的远期多头的到期支付相同，尚未计入建仓时的权利金。在无摩擦、无套利的市场中，两份期权的权利金之差由[[put-call-parity|看涨看跌平价关系]]确定。

看涨期权的到期支付还可以用来描述股东在债务到期时的所得。在 Merton 的基本模型中，公司只发行[[common-stock|普通股]]和一笔面值为 $D$、在 $T$ 时到期的零息债券。记债务到期时公司资产的价值为 $V_T$。债权人先受偿，剩余资产归普通股股东。若资产不够还债，股东因承担有限责任，无须补足差额。因此，债务到期时全部股权的价值为
$$
E_T=(V_T-D)^+.
$$
它与以公司资产为标的、行权价为 $D$ 的欧式看涨期权有相同的到期支付。

## 补充

### 上交所的备兑开仓

上海证券交易所《股票期权试点交易规则》中的**备兑开仓**有具体的操作要求。投资者须先提交备兑锁定指令，锁定足量的标的证券，再卖出相应数量的认购期权。备兑备用证券数量不足，备兑开仓指令就无效。

### 不分红股票的美式看涨期权

记当前时刻为 $t$，到期日为 $T$，剩余年数为 $\tau=T-t>0$。假设从现在到到期日，股票都不除息。行权价 $K>0$，无风险利率 $r>0$ 为固定的连续复利年率。市场无摩擦、无套利，投资者可以卖空股票、交易期权和按无风险利率借贷。

记当前股价为 $S_t$。美式看涨期权的持有人可以等到到期再行权，所以其价格 $C_t^A$ 不低于其他条款相同的欧式看涨期权价格 $C_t^E$。设 $P_t^E$ 为对应欧式看跌期权的价格。由看涨看跌平价关系可得
$$
\begin{aligned}
C_t^A&\ge C_t^E\\
&=S_t-Ke^{-r\tau}+P_t^E\\
&\ge S_t-Ke^{-r\tau}\\
&>S_t-K.
\end{aligned}
$$
倒数第二步用到了看跌期权价格非负。最后一步用到 $Ke^{-r\tau}<K$。因为利率为正，今天只需存入这笔购股款的现值，到期连本带息就能付清股款。若 $S_t>K$，提前行权再按市价卖股只能得到 $S_t-K$，直接卖出期权能得到更多。

# call option

The buyer of a physically settled stock **call option** pays a premium for the right to buy shares at an agreed price. Exercising the option requires a separate payment for the shares. The writer receives the premium up front. If assigned, the writer must deliver the shares at the agreed price, however high the stock has risen.

## Definition

::: definition [Call option] {#def-call}
A **call option** gives its holder the right to buy a specified quantity of the underlying asset at the strike price $K$. If the contract calls for cash settlement, the price difference determines the cash payment instead. The holder may choose not to exercise.

A European call can be exercised only at expiry. An American call can also be exercised on any earlier date the contract permits.

With physical settlement, the holder pays the strike price for each unit on exercise and the assigned writer must deliver the underlying asset.

With cash settlement, let $S^*$ denote the settlement value specified by the contract and $m$ the contract multiplier. The amount due to the exercising holder per contract is
$$
m\max(S^*-K,0).
$$
:::

::: definition [Intrinsic value and time value of a call] {#def-call-intrinsic}
For a stock call with strike price $K$, let $S_t$ and $C_t$ be the stock price and the call price per share at time $t$. The call’s **intrinsic value** $I_t$ and **time value** $U_t$ per share are
$$
\begin{aligned}
I_t&=(S_t-K)^+=\max(S_t-K,0),\\
U_t&=C_t-I_t.
\end{aligned}
$$
The call is **in the money** when $S_t>K$.
:::

::: definition [Covered call] {#def-covered-call}
In a **covered call** position, an investor sells physically settled calls on a stock and holds enough shares to deliver if assigned on every contract.
:::

::: definition [Naked call] {#def-naked-call}
Writing a **naked call** means selling a physically settled stock call without holding the shares or hedging the exposure to a rise in their price.
:::

## Examples

**Strike price and cost of buying the shares.**

Suppose an investor buys ten physically settled calls on a stock. Each contract covers 100 shares. The strike is USD 155 and the premium is USD 4 per share. The holder pays USD 4,000 up front. Exercising all ten calls would require a further USD 155,000 to buy the 1,000 shares.

Assume both sides hold their positions to expiry. If the calls are in the money, the holder exercises all ten contracts and the writer is assigned on all ten. Otherwise there is no exercise or assignment. Ignore interest, dividends and trading costs.

If the stock trades at USD 157 at expiry, exercising saves the holder USD 2 per share compared with buying on the market. After paying USD 4 per share for the call, the holder still loses USD 2 per share.

Let $K$ be the strike price, $S_T$ the stock price at expiry and $c_0$ the initial premium per share. On the call alone, the holder’s and writer’s net profits per share are
$$
\begin{aligned}
\Pi_{\mathrm{long}}&=(S_T-K)^+-c_0,\\
\Pi_{\mathrm{short}}&=c_0-(S_T-K)^+.
\end{aligned}
$$

![At or below USD 155 the holder loses USD 4 per share and the writer earns USD 4. For each dollar above USD 155 the holder’s profit rises by one dollar and the writer’s falls by one. The lines intersect at USD 159.](#fig-net-call)
*The chart covers the call alone. The open circle marks the holder’s loss of USD 2 per share at a stock price of USD 157.*

The two lines meet at a stock price of USD 159, where both sides break even on the option. The amount the holder saves by exercising just covers the premium, so the breakeven price is $K+c_0=159$ dollars.

The writer collected USD 4 per share up front. If assigned, the writer receives another USD 155 per share on delivery, for a total of USD 159. Once the shares are included, the writer’s overall profit or loss also depends on what it cost to buy them.

## Properties

**Covered and naked calls at expiry.**

Suppose the writer bought 1,000 shares at USD 140 each, enough to cover all ten calls. If the stock trades at USD 190 at expiry, holding the stock alone would earn USD 50 per share. The writer, however, must deliver the shares at USD 155. Including the premium, the profit per share is $155-140+4=19$ dollars.

At or below USD 155, the writer keeps both the stock and the premium. Combining the two cases, the net profit per share on the covered call in US dollars is
$$
\begin{aligned}
\Pi_{\mathrm{covered}}
&=S_T-140+4-(S_T-155)^+\\
&=\min(S_T,155)-136.
\end{aligned}
$$

![The profit on the stock alone rises from a loss of USD 40 at a stock price of USD 100 to a gain of USD 50 at USD 190. The covered call starts at a loss of USD 36 and reaches its maximum profit of USD 19 at USD 155. Both positions earn USD 19 at USD 159.](#fig-covered)
*Both positions start with shares purchased at USD 140 each. The covered call reaches its maximum profit of USD 19 per share when the stock reaches the USD 155 strike.*

The lines in this chart also meet at a stock price of USD 159. Here the open circle marks a profit of USD 19 per share for both the stock alone and the covered call. The USD 4 premium exactly offsets the USD 4 the writer gives up by delivering the shares at USD 155. The stock alone earns more only above USD 159.

If the stock falls, the premium absorbs only USD 4 of the loss per share. At a final stock price of USD 100, the covered call loses $140-100-4=36$ dollars per share.

**Naked call.** Now suppose the writer holds no shares and has no other hedge. The stock reaches USD 400 at expiry. The writer is assigned and buys shares at the market price to deliver at USD 155. Including the premium, the net result per share is
$$
4+155-400=-241\ \mathrm{USD}.
$$
The ten contracts produce a loss of USD 241,000. If the stock price has no upper bound, neither does the writer’s loss.

**Selling to close or exercising early.** Now consider the buyer of an American call. On a day before expiry, the stock trades at USD 160 and the holder can sell the call for USD 8 per share. Exercising at USD 155 and immediately selling the shares yields $160-155=5$ dollars per share. Selling the call instead brings in USD 3 more, the call’s time value.

After deducting the initial USD 4 premium per share, the net profits in US dollars per share are
$$
\begin{aligned}
\text{Sell the call}\quad &8-4=4,\\
\text{Exercise, sell stock}\quad &5-4=1.
\end{aligned}
$$

Why is the call worth more than its immediate exercise value? Waiting lets the holder postpone payment of the strike and decline to exercise if the stock falls. Suppose the stock does not go ex-dividend from now through expiry. If the strike and the risk-free rate are positive and the market is frictionless and free of arbitrage, selling an in-the-money call before expiry brings in more than exercising and immediately selling the shares.

If the stock is about to go ex-dividend, exercising early may entitle the holder to the dividend. The holder must weigh that benefit against paying the strike early and giving up the choice of whether to exercise later.

Time value is a monetary amount. [[option-greeks|Theta]] is the rate at which the option price changes as time passes, holding the stock price, [[implied-volatility|implied volatility]] and other pricing inputs fixed.

## Connections

**Payoffs at expiry.**

For an ordinary call, each dollar above the strike at expiry adds a dollar to the holder’s payoff per share. A [[binary-option|binary option]] can instead pay a fixed cash amount if the stock finishes above the strike and nothing otherwise. Further increases in the stock price do not change that payment.

Buy a European call and sell a European [[put-option|put]] on the same underlying. Both have strike $K$, the same expiry and multiplier, and identical settlement terms. If the underlying price at expiry is $S_T$, the combined payoff per unit is
$$
(S_T-K)^+-(K-S_T)^+=S_T-K.
$$
This is the payoff on a long forward with delivery price $K$. It excludes the premiums paid and received at inception. In a frictionless, arbitrage-free market, [[put-call-parity|put–call parity]] determines the difference between those premiums.

The value left for shareholders when a firm’s debt comes due can also be expressed as a call payoff. In Merton’s basic model, the firm is financed by [[common-stock|common stock]] and a single zero-coupon bond with face value $D$ due at $T$. Let $V_T$ be the value of the firm’s assets at that date. Bondholders are paid first, and shareholders receive what remains. Limited liability means shareholders do not have to make up any shortfall. Total equity at debt maturity is therefore worth
$$
E_T=(V_T-D)^+.
$$
This is the payoff on a European call on the firm’s assets with strike $D$.

## Supplements

### Opening a covered position in Shanghai

To open a covered call position under the Shanghai Stock Exchange’s pilot rules for stock options, an investor must first submit an instruction to lock up enough underlying securities for delivery. The investor can then sell the corresponding calls. If too few securities are locked up, the order to open a covered position is invalid.

### American calls on stocks that pay no dividends

Let $t$ be the current time, $T$ the expiry date and $\tau=T-t>0$ the time remaining in years. Assume the stock does not go ex-dividend from now through expiry. The strike $K$ is positive and the continuously compounded annual risk-free rate $r>0$ is constant. Markets are frictionless and free of arbitrage. Investors can short the stock, trade options and borrow or lend at the risk-free rate.

Let $S_t$ be the current stock price. An American call holder can always wait until expiry, so the American call price $C_t^A$ must be at least the price $C_t^E$ of an otherwise identical European call. Let $P_t^E$ be the corresponding European put price. Put–call parity gives
$$
\begin{aligned}
C_t^A&\ge C_t^E\\
&=S_t-Ke^{-r\tau}+P_t^E\\
&\ge S_t-Ke^{-r\tau}\\
&>S_t-K.
\end{aligned}
$$
The penultimate step uses the nonnegative price of the put. The final inequality is strict because $Ke^{-r\tau}<K$. At a positive interest rate, a deposit of $Ke^{-r\tau}$ today grows to $K$ by expiry. If $S_t>K$, a holder who exercises and immediately sells the shares receives only $S_t-K$, less than the proceeds from selling the call.

# 图源 / Figure sources

```tikz fig-net-call zh
\begin{tikzpicture}[line cap=round,every node/.style={font=\normalsize,inner sep=1pt}]
\definecolor{longc}{HTML}{00634D}
\definecolor{shortc}{HTML}{983F21}
\draw[longc,line width=1.3pt] (1.15,3.67)--(1.87,3.67);
\node[anchor=west] at (1.97,3.67){买方};
\draw[shortc,densely dashed,line width=1.1pt] (4.13,3.67)--(4.85,3.67);
\node[anchor=west] at (4.95,3.67){卖方};
\node[anchor=west] at (-.84,2.98){期权每股净损益（美元）};
\foreach \p in {-8,-4,0,4,8}{
 \node[anchor=east] at (-.10,{.285*\p}){$\p$};
 \draw[black!25] (0,{.285*\p})--(6.72,{.285*\p});
}
\draw[black!56] (0,0)--(6.72,0);
\draw[black!50] (0,-2.5)--(0,2.31);
\draw[black!50] (0,-2.5)--(6.72,-2.5);
\foreach \v in {151,155,159,163,167}{
 \draw[black!50] ({.42*(\v-151)},-2.5)--++(0,-.10);
 \node[anchor=north] at ({.42*(\v-151)},-2.67){$\v$};
}
\draw[black!55,densely dotted,line width=.8pt] (3.36,0)--(3.36,-2.5) (1.68,1.14)--(1.68,-2.5);
\draw[longc,line width=1.35pt] (0,-1.14)--(1.68,-1.14)--(6.72,2.28);
\draw[shortc,densely dashed,line width=1.15pt] (0,1.14)--(1.68,1.14)--(6.72,-2.28);
\fill[black!80] (3.36,0) circle (2.4pt);
\fill[shortc] (1.68,1.14) circle (2.4pt);
\fill[longc] (1.68,-1.14) circle (2.4pt);
\draw[longc,fill=white,line width=1pt] (2.52,-.57) circle (2.7pt);
\draw[longc,line width=.7pt] (2.52,-.72)--(2.52,-1.58);
\node[anchor=north,text=longc] at (2.52,-1.64){$157$};
\node at (3.36,-3.41){到期股价（美元）};
\end{tikzpicture}
```

```tikz fig-net-call en
\begin{tikzpicture}[line cap=round,every node/.style={font=\normalsize,inner sep=1pt}]
\definecolor{longc}{HTML}{00634D}
\definecolor{shortc}{HTML}{983F21}
\draw[longc,line width=1.3pt] (1.15,3.67)--(1.87,3.67);
\node[anchor=west] at (1.97,3.67){Holder};
\draw[shortc,densely dashed,line width=1.1pt] (4.13,3.67)--(4.85,3.67);
\node[anchor=west] at (4.95,3.67){Writer};
\node[anchor=west] at (-.84,2.98){Net profit per share on the call (USD)};
\foreach \p in {-8,-4,0,4,8}{
 \node[anchor=east] at (-.10,{.285*\p}){$\p$};
 \draw[black!25] (0,{.285*\p})--(6.72,{.285*\p});
}
\draw[black!56] (0,0)--(6.72,0);
\draw[black!50] (0,-2.5)--(0,2.31);
\draw[black!50] (0,-2.5)--(6.72,-2.5);
\foreach \v in {151,155,159,163,167}{
 \draw[black!50] ({.42*(\v-151)},-2.5)--++(0,-.10);
 \node[anchor=north] at ({.42*(\v-151)},-2.67){$\v$};
}
\draw[black!55,densely dotted,line width=.8pt] (3.36,0)--(3.36,-2.5) (1.68,1.14)--(1.68,-2.5);
\draw[longc,line width=1.35pt] (0,-1.14)--(1.68,-1.14)--(6.72,2.28);
\draw[shortc,densely dashed,line width=1.15pt] (0,1.14)--(1.68,1.14)--(6.72,-2.28);
\fill[black!80] (3.36,0) circle (2.4pt);
\fill[shortc] (1.68,1.14) circle (2.4pt);
\fill[longc] (1.68,-1.14) circle (2.4pt);
\draw[longc,fill=white,line width=1pt] (2.52,-.57) circle (2.7pt);
\draw[longc,line width=.7pt] (2.52,-.72)--(2.52,-1.58);
\node[anchor=north,text=longc] at (2.52,-1.64){$157$};
\node at (3.36,-3.41){Stock price at expiry (USD)};
\end{tikzpicture}
```

```tikz fig-covered zh
\begin{tikzpicture}[line cap=round,every node/.style={font=\normalsize,inner sep=1pt}]
\definecolor{stk}{HTML}{485680}
\definecolor{cc}{HTML}{9B401C}
\draw[stk,densely dashed,line width=1pt] (-.32,4.0)--(.36,4.0);
\node[anchor=west] at (.48,4.0){只持有股票};
\draw[cc,line width=1.4pt] (3.24,4.0)--(3.92,4.0);
\node[anchor=west] at (4.04,4.0){备兑策略};
\node[anchor=west] at (-.86,3.29){每股净损益（美元）};
\foreach \p in {-40,-20,0,20,40}{
 \node[anchor=east] at (-.10,{.05*\p}){$\p$};
 \draw[black!21] (0,{.05*\p})--(6.75,{.05*\p});
}
\draw[black!56] (0,0)--(6.75,0);
\draw[black!50] (0,-2.20)--(0,2.57);
\draw[black!50] (0,-2.20)--(6.75,-2.20);
\foreach \v in {100,120,140,155,170,190}{
 \draw[black!50] ({.075*(\v-100)},-2.20)--++(0,-.10);
 \node[anchor=north] at ({.075*(\v-100)},-2.37){$\v$};
}
\draw[cc,line width=.8pt,densely dotted] (4.125,.95)--(4.125,-2.20);
\draw[stk,densely dashed,line width=1.0pt] (0,-2)--(6.75,2.5);
\draw[cc,line width=1.35pt] (0,-1.80)--(4.125,.95)--(6.75,.95);
\fill[cc] (4.125,.95) circle (2.2pt);
\node[anchor=east,text=cc] at (6.75,.58){$+19$};
\draw[black!75,fill=white,line width=1pt] (4.425,.95) circle (2.6pt);
\draw[black!65,line width=.7pt] (4.35,1.08)--(3.72,1.75);
\node[anchor=east] at (3.67,1.78){$159$};
\node at (3.36,-3.13){到期股价（美元）};
\end{tikzpicture}
```

```tikz fig-covered en
\begin{tikzpicture}[line cap=round,every node/.style={font=\normalsize,inner sep=1pt}]
\definecolor{stk}{HTML}{485680}
\definecolor{cc}{HTML}{9B401C}
\draw[stk,densely dashed,line width=1pt] (-.32,4.0)--(.36,4.0);
\node[anchor=west] at (.48,4.0){Stock alone};
\draw[cc,line width=1.4pt] (3.24,4.0)--(3.92,4.0);
\node[anchor=west] at (4.04,4.0){Covered call};
\node[anchor=west] at (-.86,3.29){Net profit per share (USD)};
\foreach \p in {-40,-20,0,20,40}{
 \node[anchor=east] at (-.10,{.05*\p}){$\p$};
 \draw[black!21] (0,{.05*\p})--(6.75,{.05*\p});
}
\draw[black!56] (0,0)--(6.75,0);
\draw[black!50] (0,-2.20)--(0,2.57);
\draw[black!50] (0,-2.20)--(6.75,-2.20);
\foreach \v in {100,120,140,155,170,190}{
 \draw[black!50] ({.075*(\v-100)},-2.20)--++(0,-.10);
 \node[anchor=north] at ({.075*(\v-100)},-2.37){$\v$};
}
\draw[cc,line width=.8pt,densely dotted] (4.125,.95)--(4.125,-2.20);
\draw[stk,densely dashed,line width=1.0pt] (0,-2)--(6.75,2.5);
\draw[cc,line width=1.35pt] (0,-1.80)--(4.125,.95)--(6.75,.95);
\fill[cc] (4.125,.95) circle (2.2pt);
\node[anchor=east,text=cc] at (6.75,.58){$+19$};
\draw[black!75,fill=white,line width=1pt] (4.425,.95) circle (2.6pt);
\draw[black!65,line width=.7pt] (4.35,1.08)--(3.72,1.75);
\node[anchor=east] at (3.67,1.78){$159$};
\node at (3.36,-3.13){Stock price at expiry (USD)};
\end{tikzpicture}
```
