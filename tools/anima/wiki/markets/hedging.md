+++
order = 29
catalog_order = 561
related = ["portfolio-beta", "put-option", "call-option", "market-neutrality", "short-selling", "futures-contract"]
aliases = ["套期保值", "风险对冲", "Hedge"]
keywords = ["基差", "基差风险", "最小方差对冲", "最小方差套期保值", "交叉套期保值", "对冲比例", "套保", "basis risk", "minimum-variance hedge", "cross hedge", "hedge ratio", "Metallgesellschaft", "MGRM"]
passages = [
  { url = "/notes/from-beta-to-conditional-expectation/#portfolio-hedge", order = 7 },
  { url = "/zh/notebook/settlement-margin-cash/#nb-b03-hedging", order = 281 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/settlement-margin-cash/"
zh = "NB-B03 · 保证金、对冲与期间现金"
en = "NB-B03 · Margin, Hedging and Interim Cash"

[[references]]
author = "Montana State University"
title = "AGEC 421, Chapter 4. Hedging Strategies Using Futures and Options"
url = "https://www.montana.edu/ebelasco/agec421/classnotes/strategies.pdf"
lang = "en"
locators = [{ locator = "§4.1, Short hedges", page = 1 }, { locator = "§4.1, Long hedges", page = 3 }, { locator = "§4.2, Basis Risk", page = 4 }, { locator = "§4.3, Minimum-variance hedge ratio, equation (4.1)", page = 6 }]

[[references]]
author = "Options Industry Council"
title = "Protective Put (Married Put)"
url = "https://www.optionseducation.org/strategies/all-strategies/protective-put-married-put"
lang = "en"
locators = [{ locator = "Max loss, breakeven and profit at expiration" }]

[[references]]
author = "CME Group"
title = "Understanding Stock Index Futures"
url = "https://www.cmegroup.com/education/files/understanding-stock-index-futures.pdf"
lang = "en"
locators = [{ locator = "Beta Adjustment Strategies, hedge ratio and contract notional", page = 11 }]

[[references]]
author = "Southwest Airlines Co."
title = "Form 10-Q for the quarter ended March 31, 2025"
url = "https://www.sec.gov/Archives/edgar/data/92380/000009238025000083/luv-20250331.htm"
lang = "en"
locators = [{ locator = "Note 3, fuel hedging on an economic basis and Brent crude oil exposure" }]

[[references]]
author = "Anatoli Kuprianov"
title = "Derivatives Debacles: Case Studies of Large Losses in Derivatives Markets (Federal Reserve Bank of Richmond, Fall 1995)"
url = "https://www.richmondfed.org/-/media/richmondfedorg/publications/research/economic_quarterly/1995/fall/pdf/kuprov.pdf"
lang = "en"
locators = [{ locator = "p. 5, MGRM’s delivery contracts", page = 5 }, { locator = "pp. 6–7, funding pressure, futures and swaps", page = 6 }, { locator = "pp. 16–17, competing interpretations of the hedge", page = 16 }]

[[references]]
author = "Singapore Airlines Limited"
title = "Annual Report FY2019/20"
url = "https://links.sgx.com/1.0.0/corporate-announcements/49HNASWK03F3KERY/622429_SIA%20AR2019-20%20pdf.pdf"
lang = "en"
locators = [{ locator = "Financial review, Group expenditure and surplus hedges", page = 50 }, { locator = "Group income statement, fuel hedging ineffectiveness", page = 111 }, { locator = "Consolidated statement of cash flows, operating activities", page = 120 }, { locator = "Note 3(g), expected fuel purchases and reclassification", page = 141 }, { locator = "Note 41(a), fuel derivatives", page = 194 }, { locator = "Note 41(a), discontinued hedge accounting", page = 195 }]
+++

# 对冲

投资者担心手中的资产跌价，可以卖出相应的期货来对冲。另一种做法是付一笔权利金，买入看跌期权，取得按约定价格卖出这项资产的权利。两种办法都能减轻价格大跌造成的损失。如果价格反而上涨，哪种办法能让投资者保留更多收益？

## 定义

::: definition [对冲] {#def-hedging}
投资者或企业为了降低现有头寸或未来收支面临的某项风险，可以另建一个头寸，力求在选定的期限内用这个头寸的盈利抵消该风险造成的部分或全部损失。这种做法称为**对冲**（hedging）。用期货等工具对冲价格风险，也称为**套期保值**。
:::

::: definition [基差风险] {#def-basis-risk}
选定一种现货，再选定期货的品种和到期月份。把现货和期货的价格换算成同一币种，按相同的计量单位报价。记时点 $t$ 的现货价为 $S_t$，期货价为 $F_t$。本文把**基差**定义为
$$
b_t=S_t-F_t.
$$
如果事先无法确定对冲结束时的基差，实际买入成本或卖出收入就可能偏离预期。这种风险称为**基差风险**（basis risk）。
:::

::: definition [最小方差对冲] {#def-minimum-variance}
记对冲期内原头寸的损益为 $\Delta V$，做多一单位对冲工具的损益为 $\Delta H$。二者以同一币种计量，方差有限，且 $\operatorname{Var}(\Delta H)>0$。记对冲工具的持仓数量为 $h$，做多为正，做空为负。

假设期内不调仓、不计费用，$h$ 可取任意实数。**最小方差对冲**（minimum-variance hedge）的目标是使合计损益的方差最小。相应的头寸为
$$
h^*=\underset{h\in\mathbb R}{\arg\min}\,
\operatorname{Var}(\Delta V+h\Delta H).
$$
:::

## 例子

**期货与看跌期权的到期损益.**

假设投资者以 100 美元买入一单位现货。要对冲跌价风险，可以按每单位 100 美元卖出等量期货，也可以花 5 美元买入一份欧式[[put-option|看跌期权]]，到期时有权按 90 美元卖出这一单位现货。

期货和期权同日到期，期货按到期现货价 $S_T$ 结算。假设投资者持仓至到期，忽略利息、分红和交易费用。

现货本身的损益是 $S_T-100$ 美元。卖出期货后，期货空头的盈亏恰好与现货相反。若改买看跌期权，只有在 $S_T<90$ 时行权才有利，但无论是否行权，投资者都已付出权利金。

记 $(x)^+=\max(x,0)$。每单位现货与期货空头的合计损益记为 $\Pi_F$，与看跌期权的合计损益记为 $\Pi_P$。以美元计，
$$
\begin{aligned}
\Pi_F&=(S_T-100)+(100-S_T)\\
&=0,\\
\Pi_P&=S_T-100+(90-S_T)^+-5\\
&=\max(S_T,90)-105.
\end{aligned}
$$

![到期现货价从 70 美元升到 130 美元时，未对冲的损益从亏 30 美元升到赚 30 美元。卖出等量期货时合计损益为零。加买看跌期权后，合计损益在现货价不超过 90 美元时为负 15 美元，之后逐美元增加，在 105 美元处为零。到期价为 85 美元时，买入看跌期权与不对冲的损失相同。](#fig-hedges)
*三条线都计入了现货的损益。看跌期权组合的折点对应 90 美元的行权价。计入权利金后，这个组合到 105 美元才收支相抵。*

图中的空心点对应到期价 85 美元。此时，行权比按市价卖出多得 5 美元，刚好抵消权利金，投资者买不买看跌期权都亏 15 美元。只有当到期价低于 85 美元时，买入看跌期权才比不对冲少亏。

若到期价跌到 70 美元，期货空头恰好补回现货的全部损失。买入看跌期权的投资者仍要承担从 100 美元跌到 90 美元的损失，加上权利金，一共亏 15 美元。这也是该组合的最大损失。

若到期价涨到 120 美元，期货空头的亏损会抵消现货的全部盈利。买入看跌期权的投资者可以放弃行权，扣除权利金后还能赚 15 美元。在这个例子里，到期价超过 105 美元，买入看跌期权的组合就比卖出期货的组合赚得多。

## 性质

**对冲规模与剩余风险.**

图中代表期货对冲的线是水平的，因为现货与期货头寸数量相同、方向相反，期货又按到期现货价结算。如果用[[futures-contract|股指期货]]对冲一篮子股票，股票组合的涨跌幅就未必和指数相同。要抵消组合随大盘变动的那部分风险，基金经理先得估计组合对指数有多敏感。

设股票市值为 $V$，股票组合相对于 S&P 500 全收益指数的估计 [[portfolio-beta|Beta 系数]]为 $\widehat\beta>0$。这里把 1 美元的期货名义金额作为一个单位，假设做多一个单位的损益相对于同期市场超额收益率的 Beta 为 1。

这样，$h$ 就是带正负号的期货名义金额，多头为正，空头为负。暂不考虑合约张数取整，要把估计的市场敞口降到零，需满足
$$
V\widehat\beta+h=0.
$$

例如，股票市值为 5,000 万美元，估计 Beta 为 1.2。以 M 美元（100 万美元）为单位，所需的期货头寸为
$$
h=-50\times1.2=-60.
$$
基金经理因此卖出名义金额为 6,000 万美元的股指期货。

随后，基金经理把每只股票的持股数都减了两成，所得款留作现金。假设股价、期货价格和股票组合的估计 Beta 均不变，现金的 Beta 为零。股票市值已降至 4,000 万美元，若保留原来的期货空头，合计市场敞口就会变成
$$
40\times1.2-60=-12.
$$
这相当于净做空 1,200 万美元的指数。要把估计的市场敞口调回零，基金经理需买回名义金额为 1,200 万美元的股指期货，留下 4,800 万美元的空头。

**航油采购与基差风险.** 基金持有股票，担心股价下跌，所以卖出期货。航空公司将来要买航油，担心的是油价上涨，因而可以买入期货。假设航空公司用原油期货对冲航油涨价的风险。像这样用一种商品的期货对冲另一种商品的价格风险，称为**交叉套期保值**。

先假设原油期货对应的桶数与计划采购的航油桶数相同。到采购日 $T$，航空公司按计划如数买入航油，同时将期货全部平仓。

记时点 $t$ 每桶航油的现货价为 $S_t$，每桶原油的期货价为 $F_t$，均以美元计。下标 $0$ 表示建仓日。不计费用和利息，将期货多头的盈亏计入采购成本后，每桶航油的实际成本为
$$
S_T-(F_T-F_0)=F_0+b_T.
$$

建仓时 $F_0$ 已知，采购日的基差 $b_T$ 却还不能确定。记对冲期间航油现货价和原油期货价的变动分别为 $\Delta S$ 和 $\Delta F$。如果每桶航油涨了 12 美元，原油期货每桶只涨了 7 美元，那么与建仓时的航油现货价相比，每桶实际采购成本增加了
$$
\Delta S-\Delta F=12-7=5\ \text{美元}.
$$
这 5 美元正是对冲期间基差的增幅。

**采购量减少.** 换一种情形，假设航油现货和原油期货每桶都跌了 10 美元。基差没有变化，若航空公司按计划买足航油，省下的油款就恰好能弥补期货亏损。可要是航空公司削减航班，用不了原来那么多航油呢？

假设航空公司原计划采购 $N$ 桶航油，买入了对应 $N$ 桶原油的期货，后来一直没有减仓。到采购日，公司只买了 $Q$ 桶航油，同时把期货全部平仓。为单独考察价格变动的影响，我们用建仓时的航油现货价计算买同样 $Q$ 桶的费用，作为比较的基准。

记对冲期间的基差变动为 $\Delta b=\Delta S-\Delta F$。计入期货损益后，采购总支出与这一基准的差额为
$$
\begin{aligned}
D&=QS_T-N(F_T-F_0)-QS_0\\
 &=Q\Delta S-N\Delta F\\
 &=Q\Delta b-(N-Q)\Delta F.
\end{aligned}
$$

例如，航空公司原计划采购 10 万桶，实际只买了 8 万桶。与建仓日相比，采购日的航油现货价每桶低了 10 美元，航空公司买这 8 万桶就省了 80 万美元。期货多头仍对应 10 万桶，亏了 100 万美元。原计划中的另外 2 万桶没有买，也就没有节省的油款来弥补这部分期货亏损。

算上期货亏损，航空公司比按建仓日的现货价买入 8 万桶多花了 20 万美元。如果改用采购日的现货价来比较呢？不论是否对冲，当天买入 8 万桶的油款都一样。做了对冲的航空公司还要承担全部期货亏损，因此比不对冲多花 100 万美元。

Singapore Airlines Limited（`C6L`）及其子公司也曾因预计用油量下降而出现对冲头寸过大的情况。集团原先用互换、期权等合约对冲航油涨价的风险。由于预计 2020/21 财年的运力将大幅缩减，集团判断原计划中的部分航油采购不会发生。

集团对这部分采购停止采用套期会计。在截至 2020 年 3 月 31 日的财年，集团将此前计入公允价值储备的累计损失转入当期损益，金额约为 7.1 亿新元。

在合并现金流量表中，集团从税前亏损推算经营活动现金流量净额时，又加回了这笔损失。这项调整不代表集团收回了现金。单凭这笔损失，也无法得知集团当期为结算相关合约支付了多少钱。

## 关联

**期货结算与收付款时间.**

回到航空公司买入原油期货的例子。即使按原计划买足航油，航空公司也得考虑何时需要现金。如果原油期货和航油现货价格在采购日前一起下跌，公司可能当天就要用现金结算期货亏损，却要等到采购日才能少付油款。

到 1993 年，Metallgesellschaft 的美国子公司 Metallgesellschaft Refining and Marketing（MGRM）已签下长期合同，承诺按固定价格供应汽油、取暖油等油品。为对冲采购成本上涨的风险，MGRM 持有短期期货多头，还使用了石油互换。

1993 年末油价下跌。由于期货[[futures-contract|逐日盯市]]，MGRM 需要追加[[margin-collateral|保证金]]，部分短期互换到期时也要付款。采购价格下降后，按原来的固定价格供货对 MGRM 更有利。可是交货要分几年完成，供货合同即使增值，也不能立刻给 MGRM 带来缴纳保证金所需的现金。

## 补充

### 消去因子敞口与降低损益方差

在股指期货的例子里，基金经理想把估计的市场敞口降到零。如果对冲工具的价格还会受其他因素影响，消去市场敞口的头寸未必能让合计损益的方差最小。

设共同风险因子的变动为 $X$，方差有限且为正。将原头寸的损益 $\Delta V$ 和做多一单位对冲工具的损益 $\Delta H$ 分别对 $X$ 作带截距的线性回归。记两次回归的残差为 $\varepsilon$ 和 $\eta$，则
$$
\begin{aligned}
\Delta V&=a_V+b_VX+\varepsilon,\\
\Delta H&=a_H+b_HX+\eta.
\end{aligned}
$$
合计损益中 $X$ 的系数为 $b_V+hb_H$。只要 $b_H\ne0$，取
$$
h_0=-b_V/b_H
$$
就能消去这个系数，剩余的随机波动来自 $\varepsilon+h_0\eta$。

若改以合计损益的方差 $v(h)$ 最小为目标，就要考虑两个头寸各自的波动以及两者的关系。记 $A=\operatorname{Var}(\Delta V)$、$B=\operatorname{Var}(\Delta H)>0$、$C=\operatorname{Cov}(\Delta V,\Delta H)$。将 $v(h)$ 展开后配方，得到
$$
\begin{aligned}
v(h)&=A+2hC+h^2B\\
&=B(h+C/B)^2\\
&\quad+A-C^2/B.
\end{aligned}
$$
由于 $B>0$，平方项为零时方差最小。此时的头寸和最小方差分别为
$$
h^*=-\frac{C}{B},\qquad
v(h^*)=A-\frac{C^2}{B}.
$$

假设 $\Delta V=X$，$\Delta H=X+\eta$，其中 $X$ 与 $\eta$ 不相关，均值为零，方差都为 1。此时 $A=C=1$，$B=2$。若取 $h_0=-1$，剩下 $-\eta$，方差为 1。若只做空半个单位，
$$
\begin{aligned}
h^*&=-\tfrac12,\\
\Delta V+h^*\Delta H&=\tfrac12(X-\eta).
\end{aligned}
$$
这样虽然保留了一半因子敞口，合计损益的方差却降到了 $1/2$。

# hedging

An investor who owns an asset can hedge against a drop in its price by selling futures on the asset. Alternatively, the investor can pay a premium for a put option, which gives the right to sell the asset at an agreed price. Both strategies can limit losses if the price falls sharply. If it rises instead, which hedge lets the investor keep more of the gain?

## Definition

::: definition [Hedging] {#def-hedging}
**Hedging** means taking a position to reduce a specific risk to an existing position or a future cash flow. The aim is for gains on the hedge to offset some or all of the losses due to that risk over a chosen period.
:::

::: definition [Basis risk] {#def-basis-risk}
Choose a spot asset and specify the underlying asset and delivery month of the futures contract. Express the spot price $S_t$ and futures price $F_t$ at time $t$ in the same currency and unit of measure. We define the **basis** as
$$
b_t=S_t-F_t.
$$
The hedger may not know in advance what the basis will be when the hedge ends. The resulting uncertainty about the effective cost of a purchase or the net proceeds of a sale is called **basis risk**.
:::

::: definition [Minimum-variance hedge] {#def-minimum-variance}
Let $\Delta V$ be the profit or loss on the original position and $\Delta H$ the profit or loss on one long unit of the hedging instrument over the same period. Measure both in the same currency and assume finite variances with $\operatorname{Var}(\Delta H)>0$. Let $h$ denote the number of units of the hedging instrument, positive for a long position and negative for a short one.

Assume no rebalancing or costs and allow $h$ to take any real value. A **minimum-variance hedge** minimizes the variance of the combined profit or loss. Its size is
$$
h^*=\underset{h\in\mathbb R}{\arg\min}\,
\operatorname{Var}(\Delta V+h\Delta H).
$$
:::

## Examples

**Futures and puts at expiry.**

An investor buys one unit of an asset for USD 100. The investor can sell futures on the same quantity at USD 100 per unit or pay USD 5 for a European [[put-option|put option]] that gives the right to sell the unit for USD 90 at expiry.

The futures and the put expire on the same date, and the futures settle at the spot price $S_T$ on that date. Assume the investor holds all positions to expiry. Ignore interest, dividends and trading costs.

The profit or loss on the asset alone is $S_T-100$ dollars. The short futures position offsets that gain or loss exactly. With the put, it pays to exercise only if $S_T<90$, but the investor has paid the premium either way.

Write $(x)^+=\max(x,0)$. Let $\Pi_F$ and $\Pi_P$ denote the profit or loss on the asset combined with short futures and with a long put, respectively. In US dollars per unit,
$$
\begin{aligned}
\Pi_F&=(S_T-100)+(100-S_T)\\
&=0,\\
\Pi_P&=S_T-100+(90-S_T)^+-5\\
&=\max(S_T,90)-105.
\end{aligned}
$$

![As the final spot price rises from USD 70 to USD 130, the unhedged position goes from a loss of USD 30 to a gain of USD 30. The asset combined with short futures breaks even throughout. With the put, the loss is USD 15 up to a spot price of USD 90. Profit then rises dollar for dollar, reaching zero at USD 105. At USD 85, the loss with the put equals the loss without a hedge.](#fig-hedges)
*All three lines include the profit or loss on the asset. The line for the position with the put bends at the strike of USD 90. After allowing for the premium, the position breaks even at USD 105.*

The open circle marks the point where the loss is the same with and without the put. At a spot price of USD 85, exercising the put brings in USD 5 more than selling at the market price, just enough to cover the premium. Only below USD 85 does buying the put reduce the loss relative to holding the asset alone.

If the spot price falls to USD 70, the short futures position offsets the entire loss on the asset. With the put, the investor bears the decline from USD 100 to USD 90 plus the premium. That brings the loss to USD 15, the maximum for this strategy.

If the spot price rises to USD 120, the loss on the short futures position offsets the entire gain on the asset. The investor who bought the put can let it expire and keep USD 15 after the premium. In this example, the put strategy outperforms the futures strategy whenever the final spot price exceeds USD 105.

## Properties

**Hedge size and residual risk.**

The line for the position hedged with futures is flat because the long and short positions cover equal quantities and the futures settle at the final spot price. When a fund manager uses [[futures-contract|stock index futures]] to hedge a basket of stocks, the basket may not move in step with the index. To offset the market component of the risk, the manager first needs an estimate of the basket’s sensitivity to the index.

Let $V$ be the market value of the stocks and $\widehat\beta>0$ their estimated [[portfolio-beta|beta]] relative to the S&P 500 Total Return Index. Take one dollar of futures notional as the unit of the hedge. Assume the profit or loss on one long unit has a beta of one with respect to the market’s excess return over the same period.

Then $h$ is the signed notional value of the futures position, positive for a long and negative for a short. Ignoring the need to trade whole contracts, the manager can eliminate the estimated market exposure by choosing $h$ to satisfy
$$
V\widehat\beta+h=0.
$$

Suppose the stocks are worth USD 50 million and their estimated beta is 1.2. In millions of US dollars, the required position is
$$
h=-50\times1.2=-60.
$$
The manager therefore sells index futures with a notional value of USD 60 million.

The manager then sells 20% of each holding and holds the proceeds in cash. Assume stock and futures prices and the basket’s estimated beta remain unchanged, and cash has a beta of zero. The stocks are now worth USD 40 million. If the original futures position stays in place, the combined market exposure becomes
$$
40\times1.2-60=-12.
$$
The portfolio now has the market exposure of a USD 12 million short position in the index. To bring estimated exposure back to zero, the manager buys back futures with a notional value of USD 12 million, leaving a short position of USD 48 million.

**Jet fuel and basis risk.** The fund sells futures to hedge against a fall in the value of the stocks it owns. An airline planning to buy jet fuel faces the opposite risk. It can buy futures to hedge against a price increase. Suppose the airline uses crude oil futures to hedge the price of jet fuel. Using futures on one commodity to hedge the price of another is called **cross-hedging**.

First assume the futures cover the same number of barrels as the planned purchase. On the purchase date $T$, the airline buys the full planned quantity of jet fuel and closes the futures position.

Let $S_t$ be the spot price of jet fuel and $F_t$ the futures price of crude oil at time $t$, both in US dollars per barrel. The hedge begins at time $0$. Ignoring fees and interest, the effective cost per barrel after accounting for the futures position is
$$
S_T-(F_T-F_0)=F_0+b_T.
$$

The airline knows $F_0$ when it opens the hedge, but the basis $b_T$ on the purchase date is uncertain. Let $\Delta S$ and $\Delta F$ denote the changes in the two prices over the life of the hedge. Suppose jet fuel rises by USD 12 per barrel and crude oil futures by only USD 7. Relative to the initial spot price of jet fuel, the effective cost per barrel rises by
$$
\Delta S-\Delta F=12-7=5\ \mathrm{USD}.
$$
The extra USD 5 per barrel equals the change in the basis.

**A smaller purchase.** Suppose instead that jet fuel and crude futures both fall by USD 10 per barrel. The basis is unchanged, so the savings on fuel would exactly offset the futures loss if the airline bought the planned quantity. What if the airline cuts flights and needs less fuel?

Suppose the airline plans to buy $N$ barrels of jet fuel and buys crude oil futures covering the same number of barrels. It keeps the entire position open until the purchase date, when it buys only $Q$ barrels of jet fuel and closes the futures position. To isolate the effect of price changes, compare the combined cost with what the same $Q$ barrels of jet fuel would have cost at the initial spot price.

Let $\Delta b=\Delta S-\Delta F$ be the change in the basis over the hedge period. The difference between the combined cost and this benchmark is
$$
\begin{aligned}
D&=QS_T-N(F_T-F_0)-QS_0\\
 &=Q\Delta S-N\Delta F\\
 &=Q\Delta b-(N-Q)\Delta F.
\end{aligned}
$$

Suppose the airline planned to buy 100,000 barrels but buys only 80,000. The USD 10 drop in the price per barrel saves it USD 800,000 on the fuel relative to the initial spot price. The futures position still covers 100,000 barrels and loses USD 1 million. On the 20,000 barrels the airline never buys, there are no fuel savings to offset the futures loss.

The combined cost is therefore USD 200,000 higher than the cost of buying 80,000 barrels at the initial spot price. What if the airline had left the purchase unhedged and bought the same 80,000 barrels at the spot price on the purchase date? The fuel bill would be identical. The hedge adds the entire USD 1 million futures loss to that bill.

Singapore Airlines Limited (`C6L`) and its subsidiaries also found themselves overhedged when expected fuel consumption fell. The group used swaps, options and other instruments to hedge forecast jet fuel purchases. In anticipation of large capacity cuts in FY2020/21, the group no longer expected some of those purchases to take place.

The group discontinued hedge accounting for those purchases. In the year ended March 31, 2020, it reclassified about SGD 710 million in accumulated losses from the fair value reserve to profit or loss.

In the consolidated statement of cash flows, the group added back this loss when reconciling its pretax loss to net cash from operating activities. The adjustment did not represent a cash receipt. The loss alone does not tell us how much the group paid to settle the contracts that year.

## Connections

**Futures settlement and cash flow timing.**

Consider again the airline that bought crude oil futures. Even if it buys the full amount of jet fuel as planned, it may need cash before the purchase date. If crude oil futures and spot jet fuel prices fall together, the airline may have to settle the futures loss that day. It pays less for fuel only when it makes the purchase.

By 1993, Metallgesellschaft Refining and Marketing (MGRM), a US subsidiary of Metallgesellschaft, had entered into long-term contracts to supply gasoline, heating oil and other fuels at fixed prices. To hedge against rising purchase prices, MGRM held long positions in short-dated futures and also used oil swaps.

When oil prices fell in late 1993, [[futures-contract|daily marking to market]] of the futures triggered [[margin-collateral|margin]] calls. Some short-term swaps also required payment at maturity. Lower purchase prices made MGRM’s fixed-price sales contracts more valuable. But deliveries stretched over years, and the increase in contract value did not immediately provide cash to meet margin calls.

## Supplements

### Neutralizing one factor and minimizing variance

The fund manager in the index futures example aimed to eliminate estimated market exposure. If other factors also affect the price of the hedging instrument, the hedge that eliminates market exposure may not minimize the variance of the combined profit or loss.

Let $X$ be the change in a common risk factor and assume it has finite positive variance. Regress the original position’s profit or loss $\Delta V$ on $X$. Do the same for the profit or loss $\Delta H$ on one long unit of the hedge. Include an intercept in both regressions. Denote the residuals by $\varepsilon$ and $\eta$, respectively. The two equations are
$$
\begin{aligned}
\Delta V&=a_V+b_VX+\varepsilon,\\
\Delta H&=a_H+b_HX+\eta.
\end{aligned}
$$
The coefficient on $X$ for the hedged position is $b_V+hb_H$. For $b_H\ne0$, choosing
$$
h_0=-b_V/b_H
$$
sets that coefficient to zero. The remaining fluctuations come from $\varepsilon+h_0\eta$.

Minimizing the variance of the combined profit or loss, $v(h)$, requires accounting for both variances and the covariance between the two positions. Let $A=\operatorname{Var}(\Delta V)$, $B=\operatorname{Var}(\Delta H)>0$ and $C=\operatorname{Cov}(\Delta V,\Delta H)$. Expanding and completing the square gives
$$
\begin{aligned}
v(h)&=A+2hC+h^2B\\
&=B(h+C/B)^2\\
&\quad+A-C^2/B.
\end{aligned}
$$
Since $B>0$, the minimum occurs when the squared term is zero. The optimal position and the minimum variance are
$$
h^*=-\frac{C}{B},\qquad
v(h^*)=A-\frac{C^2}{B}.
$$

Suppose $\Delta V=X$ and $\Delta H=X+\eta$, where $X$ and $\eta$ are uncorrelated, each with zero mean and unit variance. Then $A=C=1$ and $B=2$. Taking $h_0=-1$ leaves $-\eta$ with variance one. Shorting just half a unit gives
$$
\begin{aligned}
h^*&=-\tfrac12,\\
\Delta V+h^*\Delta H&=\tfrac12(X-\eta).
\end{aligned}
$$
This hedge retains half the original factor exposure but reduces the variance of combined profit or loss to $1/2$.

# 图源 / Figure sources

```tikz fig-hedges zh
\begin{tikzpicture}[line cap=round,every node/.style={font=\normalsize,inner sep=1pt}]
\definecolor{stock}{HTML}{953F20}
\definecolor{fut}{HTML}{375882}
\definecolor{put}{HTML}{00644D}
\draw[stock,densely dashed,line width=1pt] (-.86,3.75)--(-.31,3.75);
\node[anchor=west] at (-.24,3.75){不对冲};
\draw[fut,line width=1.1pt] (1.80,3.75)--(2.35,3.75);
\node[anchor=west] at (2.42,3.75){卖期货};
\draw[put,line width=1.3pt] (4.48,3.75)--(5.03,3.75);
\node[anchor=west] at (5.10,3.75){买看跌期权};
\node[anchor=west] at (-.86,3.00){每单位组合损益（美元）};
\foreach \p in {-30,-15,0,15,30}{
 \node[anchor=east] at (-.14,{.08*\p}){$\p$};
 \draw[black!23] (0,{.08*\p})--(6.72,{.08*\p});
}
\draw[black!46] (0,-2.53)--(0,2.58);
\draw[black!46] (0,-2.53)--(6.72,-2.53);
\foreach \v in {70,80,90,100,110,120,130}{
 \draw[black!45] ({.112*(\v-70)},-2.53)--++(0,-.10);
 \node[anchor=north] at ({.112*(\v-70)},-2.72){$\v$};
}
\node at (3.36,-3.5){到期现货价（美元）};
\draw[stock,densely dashed,line width=1pt](0,-2.4)--(6.72,2.4);
\draw[fut,line width=1.1pt](0,0)--(6.72,0);
\draw[put,densely dotted,line width=.8pt] (2.24,-1.20)--(2.24,-2.53) (3.92,0)--(3.92,-2.53);
\draw[put,line width=1.3pt](0,-1.20)--(2.24,-1.20)--(6.72,2);
\draw[stock,line width=.85pt] (1.46,-1.00)--(1.14,-.68);
\node[text=stock] at (.86,-.56){$85$};
\draw[stock,fill=white,line width=.95pt] (1.68,-1.2) circle (2.5pt);
\fill[put](2.24,-1.2) circle (2.35pt);
\fill[put](3.92,0) circle (2.35pt);
\node[anchor=west,text=put,fill=white] at (4.02,-.47){$105$};
\end{tikzpicture}
```

```tikz fig-hedges en
\begin{tikzpicture}[line cap=round,every node/.style={font=\normalsize,inner sep=1pt}]
\definecolor{stock}{HTML}{953F20}
\definecolor{fut}{HTML}{375882}
\definecolor{put}{HTML}{00644D}
\draw[stock,densely dashed,line width=1pt] (-.86,3.75)--(-.31,3.75);
\node[anchor=west] at (-.24,3.75){Unhedged};
\draw[fut,line width=1.1pt] (2.12,3.75)--(2.67,3.75);
\node[anchor=west] at (2.74,3.75){Short futures};
\draw[put,line width=1.3pt] (5.10,3.75)--(5.65,3.75);
\node[anchor=west] at (5.72,3.75){Long put};
\node[anchor=west] at (-.86,3.00){Profit per unit (USD)};
\foreach \p in {-30,-15,0,15,30}{
 \node[anchor=east] at (-.14,{.08*\p}){$\p$};
 \draw[black!23] (0,{.08*\p})--(6.72,{.08*\p});
}
\draw[black!46] (0,-2.53)--(0,2.58);
\draw[black!46] (0,-2.53)--(6.72,-2.53);
\foreach \v in {70,80,90,100,110,120,130}{
 \draw[black!45] ({.112*(\v-70)},-2.53)--++(0,-.10);
 \node[anchor=north] at ({.112*(\v-70)},-2.72){$\v$};
}
\node at (3.36,-3.5){Spot price at expiry (USD)};
\draw[stock,densely dashed,line width=1pt](0,-2.4)--(6.72,2.4);
\draw[fut,line width=1.1pt](0,0)--(6.72,0);
\draw[put,densely dotted,line width=.8pt] (2.24,-1.20)--(2.24,-2.53) (3.92,0)--(3.92,-2.53);
\draw[put,line width=1.3pt](0,-1.20)--(2.24,-1.20)--(6.72,2);
\draw[stock,line width=.85pt] (1.46,-1.00)--(1.14,-.68);
\node[text=stock] at (.86,-.56){$85$};
\draw[stock,fill=white,line width=.95pt] (1.68,-1.2) circle (2.5pt);
\fill[put](2.24,-1.2) circle (2.35pt);
\fill[put](3.92,0) circle (2.35pt);
\node[anchor=west,text=put,fill=white] at (4.02,-.47){$105$};
\end{tikzpicture}
```
