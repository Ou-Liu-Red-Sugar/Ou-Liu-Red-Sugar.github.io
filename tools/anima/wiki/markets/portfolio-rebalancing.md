+++
order = 37
catalog_order = 569
related = ["diversification", "risk-parity", "liquidity", "drawdown-and-holding-capacity"]
aliases = ["再平衡", "调仓再平衡", "投资组合再平衡", "Rebalancing"]
keywords = ["权重漂移", "目标权重", "相对偏离", "容许区间", "偏离度再平衡", "200/175", "weight drift", "threshold rebalancing", "calendar rebalancing", "tolerance band", "target weight"]
passages = [
  { url = "/zh/notebook/portfolio-rebalancing-tracking-review/#nb-m05-mechanical-rebalance", order = 237 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/portfolio-rebalancing-tracking-review/"
zh = "NB-M05 · 组合再平衡、持续跟踪与复盘"
en = "NB-M05 · Portfolio Rebalancing and Review"

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Beginners’ Guide to Asset Allocation, Diversification, and Rebalancing"
url = "https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset"
lang = "en"
locators = [{ locator = "Rebalancing 101" }, { locator = "When to Consider Rebalancing" }]

[[references]]
author = "Yu Zhang, Harshdeep Ahluwalia, Allison Ying, Michael Rabinovich and Aidan Geysen"
title = "Rational Rebalancing · An Analytical Approach to Multiasset Portfolio Rebalancing Decisions and Insights, Vanguard (October 2022)"
url = "https://www.vanguardsouthamerica.com/content/dam/intl/americas/documents/latam/en/2022/10/mx-sa-2558523-rational-rebalancing-an-analytical-approach.pdf"
lang = "en"
locators = [{ locator = "Frequency, threshold and destination", page = 3 }, { locator = "Figure 3, common rebalancing methods", page = 4 }]

[[references]]
author = "Yu Zhang, Harshdeep Ahluwalia, Ankul Daga and Yiran Zi"
title = "The Rebalancing Edge · Optimizing Target-Date Fund Rebalancing Through Threshold-Based Strategies, Vanguard (December 2024)"
url = "https://corporate.vanguard.com/content/dam/corp/research/pdf/the_rebalancing_edge_optimizing_target_date_fund_rebalancing_through_threshold_based_strategies.pdf"
lang = "en"
locators = [{ locator = "Why rebalancing matters, 200/175 example", page = 2 }]

[[references]]
author = "Internal Revenue Service"
title = "Publication 550 (2025) · Investment Income and Expenses"
url = "https://www.irs.gov/publications/p550"
lang = "en"
locators = [{ locator = "Dividends and Other Distributions, dividend reinvestment plans" }, { locator = "How To Figure Gain or Loss, Amount realized" }]
+++

# 组合再平衡

假设年初把六成资金投在股票上，四成买国债。这一年没有调仓，也没有存入或取出资金。股票的回报高于国债。到年底，股票市值恰好是国债市值的两倍，约占组合总值的 $66.7\%$。

股票的目标权重是 $60\%$，原先约定实际占比可在 $55\%$ 到 $65\%$ 之间浮动。现在股票占比超过了上限。卖掉一部分股票，把占比降到 $65\%$ 就够了，还是要调回 $60\%$？如果一股也不卖，能不能只用新存入的钱买国债，把股票占比降下来？

## 定义

::: definition [组合再平衡] {#def-rebalancing}
**组合再平衡**是按预先约定的规则，把偏离目标的资产权重调回目标值，或调到允许范围内指定的位置。投资者可以卖出一类资产、买入另一类，也可以把新增资金投向权重偏低的资产，或在取款时优先卖出权重偏高的资产。

本文只讨论不借款、不卖空的组合。调仓前，把包括现金在内的各项资产按同一时点和币种估值。记第 $i$ 项资产的价值为 $V_i$，组合总值为 $V=\sum_i V_i>0$，则调仓前的权重为
$$
w_i=\frac{V_i}{V}.
$$
:::

::: definition [定期再平衡] {#def-calendar-rebalancing}
**定期再平衡**是按预先约定的时间间隔，把各类资产的权重调回当时的目标值。在约定的调仓日，权重只要偏离目标就要调整。
:::

::: definition [阈值再平衡] {#def-threshold-rebalancing}
**阈值再平衡**以资产权重是否超出预设范围来决定是否调仓。本文把下限 $L$ 和上限 $U$ 都算在允许范围内。设检查时的权重为 $w$，则触发再平衡的条件为
$$
w\notin[L,U].
$$
触发后调回目标值，还是调到允许范围内的其他位置，由规则另行指定。
:::

## 例子

**卖出股票与追加资金.**

沿用开头的六四组合。年初投入 1,000 万美元，其中股票 600 万美元，国债 400 万美元。假设股息用来买股票，利息用来买国债，股票和国债全年的总收益率分别为 $30\%$ 和 $-2.5\%$。下列算式以万美元为单位。不计税费，年末两项市值分别为
$$
\begin{aligned}
V_S&=600\times1.30=780,\\
V_B&=400\times0.975=390.
\end{aligned}
$$
组合总值为 $1{,}170$ 万美元，股票占比为 $780/1{,}170=2/3$，超过了 $65\%$ 的上限。若每年年底检查一次，只有超出约定范围才调整，这一次就触发了再平衡。

**卖股买债.** 假设不再追加资金，成交价与估值相同，卖股所得全部用来买国债。组合总值不变，股票占比调到 $b$ 后，所持股票应值 $1{,}170\times b$ 万美元。两种方案要卖出的股票市值分别为
$$
\begin{aligned}
780-1{,}170\times65\%&=19.5,\\
780-1{,}170\times60\%&=78.
\end{aligned}
$$

![股票占比为 66.7%，高于允许范围 55% 至 65%。从同一持仓出发，卖股 19.5 万美元可回到上限，卖股 78 万美元可回到目标。](#fig-1)
*两支箭头从同一持仓出发。只调到上限，这次卖得少，但下次检查时，股票占比只要略高于 $65\%$，就会再次触发再平衡。*

**只用新增资金买债.** 如果一股也不卖，股票市值仍是 780 万美元。设新存入 $C$ 万美元，全部用来买国债。要让股票占比降至 $b$，组合总值就得增至 $780/b$ 万美元，因此
$$
\begin{aligned}
C&=780/b-1{,}170,\\
C_{65\%}&=30,\qquad C_{60\%}=130.
\end{aligned}
$$
同样要回到 $65\%$，把 19.5 万美元的股票换成国债就够了。若只用新增资金买债，却要投入 30 万美元。前者减少了股票市值，后者增加了组合总值。要是组合里原本就有现金，用这笔现金买债只会改变现金和国债的占比，股票占比不会变。

## 性质

**权重的变化与调仓金额.**

开头的股票占比上升，是因为股票市值比整个组合增长得快。设组合期初总值为 $V_0>0$，各项资产的期初权重都等于各自的目标权重 $w_i^*>0$，且 $\sum_iw_i^*=1$。

假设期间不调仓，没有外部资金进出，各项资产的分配所得再投资于原资产。若第 $i$ 项资产的总收益率为 $R_i$，则组合总收益率为 $R_p=\sum_iw_i^*R_i$。只要期末总值 $V=V_0(1+R_p)$ 仍为正，第 $i$ 项资产在调仓前的权重就是
$$
w_i=\frac{V_0 w_i^*(1+R_i)}{V_0(1+R_p)}
=\frac{w_i^*(1+R_i)}{1+R_p}.
$$

假设调仓时也没有资金进出，按当前估值交易且不计税费。要调回原来的目标权重，第 $i$ 项资产的净买入额为 $\Delta_i=V(w_i^*-w_i)$。代入上式，得到
$$
\frac{\Delta_i}{V}=\frac{w_i^*(R_p-R_i)}{1+R_p}.
$$
当 $R_i>R_p$ 时，$\Delta_i<0$，也就是要卖出一部分。即使某项资产跌了，只要它比整个组合跌得少，调回目标时也得减持。

如果此时追加资金 $C$，再把各项权重调到 $b_i$，其中 $\sum_i b_i=1$，则各项持仓金额的变化（含现金）为
$$
\Delta_i=b_i(V+C)-V_i,\qquad \sum_i\Delta_i=C.
$$
回到年末的股债组合。若追加 30 万美元，组合总值就增至 1,200 万美元。要调回六四，股票的净买入额为 $0.60\times1{,}200-780=-60$ 万美元。卖出 60 万美元的股票，加上新存入的 30 万美元，正好买入 90 万美元的国债。

**检查日期与触发条件.** 假设季末股票占比为 $63\%$。若每季末都调回 $60\%$，在没有外部资金进出的情况下就要卖股。若每季末检查一次，只有超出 $55\%$ 到 $65\%$ 的范围才调整，这一季就不用动。后一种规则把定期检查和阈值结合在一起。

设定阈值还要分清百分比和百分点。若目标权重为 $60\%$，允许相对目标上下偏离 $15\%$，那么上下各可偏离 $0.15\times60\%=9$ 个百分点，允许范围就是 $51\%$ 到 $69\%$。按这条规则，开头的 $66.7\%$ 也不会触发再平衡。

Vanguard 在 2024 年的目标日期基金研究中介绍了每天检查权重的“200/175”规则。两个数都表示与目标权重相差多少个基点。以股票目标权重 $60\%$ 为例，上限比目标高 200 个基点，即 $62\%$。股票占比超过上限时，就调到 $61.75\%$，仍比目标高 175 个基点。这样比直接调回六成少卖一些股票，调仓后距上限还有 25 个基点。

## 关联

**调仓后的收益与风险.**

卖出一部分股票，或是继续持有这些股票，两种做法会让期末的组合价值相差多少？这既要看股价后来怎样变化，也要看卖股所得投向哪里。为了单看股价的影响，这次把卖股所得留作现金。

假设期初有 100 元，一半买入不分红的股票，一半留作现金。现金始终不计息。第一期股价翻倍，股票值 100 元，现金仍是 50 元。此时要调回各半，就得卖出 25 元的股票，留下 75 元股票和 75 元现金。

设第二期股票收益率为 $r$。到第二期末，再平衡后的组合价值记为 $V_{\rm reb}$，一直持有不动的组合价值记为 $V_{\rm hold}$。不计税费，得到
$$
\begin{aligned}
V_{\rm reb}&=75(1+r)+75,\\
V_{\rm hold}&=100(1+r)+50,\\
V_{\rm reb}-V_{\rm hold}&=-25r.
\end{aligned}
$$

![两个组合都从 100 元增至 150 元。若第二期股价减半，调仓后有 112.5 元，买入不动有 100 元。若股价再翻倍，调仓后有 225 元，买入不动有 250 元。](#fig-2)
*两种做法在第一期末的组合价值相同。第二期若股价减半，把 25 元股票换成现金就能少亏 12.5 元。若股价再翻一倍，这样做就会少赚 25 元。*

现在只看期初、第一期末和第二期末这三个时点。沿图中股价先翻倍再减半的路径，再平衡组合从高点 150 元降到 112.5 元，[[drawdown-and-holding-capacity|最大回撤]]为 $1-112.5/150=25\%$。

如果股价连续两期减半呢？第一期末组合只剩 75 元。此时买入股票，把股票占比补到一半，第二期组合就会再跌 $25\%$，只剩 56.25 元。按相同的三个时点计算，最大回撤为 $1-0.75^2=43.75\%$。

每期调回目标权重能确定下一期开始时的资金分配，却不能把最大回撤限制在某个预设水平。若股债组合以[[risk-parity|风险平价]]为目标，还要看两项资产对组合波动率的贡献。假如股票波动率翻倍而国债波动率不变，原先让两项风险贡献相等的股债比例就不再适用。

## 补充

### 估值日期与可用现金

假设上季末持有 80 万元上市股票和 20 万元私募股权。到本季末，上市股票市值降到 60 万元。若私募股权仍沿用上季末的估值，它在组合中的账面占比就会升至 $20/(60+20)=25\%$。

假如在本季末重新估值，私募股权的价值也降到 15 万元，所占比例就仍是 $15/(60+15)=20\%$。若上限为 $22\%$，沿用旧估值会触发再平衡，采用新估值则不会。

如果私募股权的占比确实超过上限，还要考虑[[liquidity|市场流动性]]。短期内若找不到买家，投资者想通过增持上市股票降低私募股权的占比，就得另筹资金。

### 美国应税账户

再看卖股买债的例子。假设个人投资者在普通应税账户中持有一批股票作为投资，卖出时扣除费用后得到 19.5 万美元。这批股票的调整后计税基础为 16 万美元。按美国 2025 纳税年度的个人联邦所得税规则，出售时实现的资本利得为 $19.5-16=3.5$ 万美元。

如果改用外部资金买入国债，投资者保留这批股票，就不会实现这笔资本利得。持有期间收到的应税现金股息仍须申报，即使用股息按市价买入更多股票也是如此。

# portfolio rebalancing

Suppose you start the year with 60% in stocks and 40% in government bonds. You leave the portfolio alone for the year, with no contributions or withdrawals. Stocks outperform bonds. By year-end your stocks are worth twice as much as your bonds and account for about $66.7\%$ of the portfolio.

Your target for stocks is $60\%$, with a permitted range of $55\%$ to $65\%$. Should you sell just enough stock to get back to $65\%$, or go all the way back to $60\%$? Could you reach either weight by putting new money into bonds and keeping all your shares?

## Definition

::: definition [Portfolio rebalancing] {#def-rebalancing}
**Portfolio rebalancing** brings asset weights back to their targets or to a specified point within an agreed range. Investors can sell one asset to buy another, direct new contributions to underweight assets or fund withdrawals by selling overweight assets.

Consider a portfolio with no borrowing or short positions. Value all holdings, including cash, at the same time and in the same currency. If holding $i$ is worth $V_i$ and total portfolio value is $V=\sum_i V_i>0$, its weight before rebalancing is
$$
w_i=\frac{V_i}{V}.
$$
:::

::: definition [Calendar-based rebalancing] {#def-calendar-rebalancing}
**Calendar-based rebalancing** restores asset weights to their current targets at predetermined intervals. Any deviation from target on a scheduled date calls for an adjustment.
:::

::: definition [Threshold-based rebalancing] {#def-threshold-rebalancing}
**Threshold-based rebalancing** sets a permitted range for an asset weight and calls for an adjustment only if the weight is outside that range when checked. Here the range includes the lower and upper limits $L$ and $U$. A weight $w$ triggers rebalancing if
$$
w\notin[L,U].
$$
The rule specifies separately whether to restore the target weight or move to another point in the range.
:::

## Examples

**Selling stocks or adding cash.**

In the opening example, suppose you start with USD 10 million, investing USD 6 million in stocks and USD 4 million in government bonds. Dividends are reinvested in stocks and interest in bonds. Total returns for the year are $30\%$ on stocks and $-2.5\%$ on bonds. Ignoring taxes and trading costs, the year-end values in millions of dollars are
$$
\begin{aligned}
V_S&=6\times1.30=7.8,\\
V_B&=4\times0.975=3.9.
\end{aligned}
$$
The portfolio is now worth USD 11.7 million, so stocks account for $7.8/11.7=2/3$ of the total. A year-end review would trigger rebalancing because the stock weight exceeds the $65\%$ limit.

**Selling stocks to buy bonds.** Suppose you add no money, trade at the prices used to value the portfolio and invest all the proceeds in bonds. Total portfolio value stays the same. To bring the stock weight to $b$, keep USD $11.7\times b$ million in stocks. The amounts to sell, in millions of dollars, are
$$
\begin{aligned}
7.8-11.7\times65\%&=0.195,\\
7.8-11.7\times60\%&=0.78.
\end{aligned}
$$

![Stocks account for 66.7% of the portfolio, above the 55% to 65% band. Selling USD 195,000 of stock brings the weight back to the upper limit. Selling USD 780,000 instead brings it back to the target.](#fig-1)
*Both arrows start at the same weight. Stopping at the upper limit means selling less today. At the next review, a stock weight even slightly above $65\%$ will trigger rebalancing again.*

**Buying bonds with new money.** If you keep all your shares, the stock position is still worth USD 7.8 million. Suppose you contribute $C$ million dollars and invest it all in bonds. To reduce the stock weight to $b$, the portfolio must be worth $7.8/b$ million dollars, so
$$
\begin{aligned}
C&=7.8/b-11.7,\\
C_{65\%}&=0.30,\qquad C_{60\%}=1.30.
\end{aligned}
$$
To reach $65\%$ you can sell USD 195,000 of stock or contribute USD 300,000. Selling reduces the value of the stock position. Contributing increases the value of the portfolio. Buying bonds with cash already in the account would change neither the total nor the weight of stocks.

## Properties

**Weight drift and trade size.**

In the example, the stock weight rose because the stock position grew faster than the portfolio as a whole. Let $V_0>0$ be the initial portfolio value. Suppose each asset starts at its target weight $w_i^*>0$, with $\sum_iw_i^*=1$.

Assume no rebalancing or external cash flows during the period, and reinvest each asset’s distributions in that asset. Let $R_i$ be the total return on asset $i$. The portfolio return is $R_p=\sum_iw_i^*R_i$. If the ending value $V=V_0(1+R_p)$ is positive, the weight of asset $i$ just before rebalancing is
$$
w_i=\frac{V_0 w_i^*(1+R_i)}{V_0(1+R_p)}
=\frac{w_i^*(1+R_i)}{1+R_p}.
$$

Suppose you restore the original weights without adding or withdrawing money. If trades take place at the prices used to value the portfolio and there are no taxes or trading costs, the net amount to invest in asset $i$ is $\Delta_i=V(w_i^*-w_i)$. Substituting for $w_i$ gives
$$
\frac{\Delta_i}{V}=\frac{w_i^*(R_p-R_i)}{1+R_p}.
$$
If $R_i>R_p$, then $\Delta_i<0$, indicating a sale. Even a holding that lost money needs trimming if it lost less in percentage terms than the portfolio did.

Now suppose you contribute $C$ and rebalance to weights $b_i$ that sum to one. The changes in position values, including cash, satisfy
$$
\Delta_i=b_i(V+C)-V_i,\qquad \sum_i\Delta_i=C.
$$
In the year-end example, a contribution of USD 300,000 brings the total to USD 12 million. Restoring the 60/40 mix requires a change in the stock position of $0.60\times12-7.8=-0.60$ million dollars. You can use the USD 600,000 in sale proceeds and the USD 300,000 contribution to buy USD 900,000 of bonds.

**Review dates and trading thresholds.** Suppose the stock weight is $63\%$ at quarter-end. In the absence of external cash flows, a quarterly reset to $60\%$ requires selling stock. A quarterly review with a $55\%$ to $65\%$ band requires no trade. The latter rule combines a review schedule with a threshold for rebalancing.

A relative tolerance of $15\%$ around a $60\%$ target allows a deviation of $0.15\times60\%=9$ percentage points in either direction. The resulting range is $51\%$ to $69\%$. Even the $66.7\%$ stock weight in the opening example would fall within this band.

A 2024 Vanguard study of target-date funds describes a rule known as “200/175” that checks weights daily. Both numbers measure the distance from the target in basis points. For a $60\%$ stock target, the upper limit is $62\%$, or 200 basis points above target. A weight above that limit triggers a move back to $61.75\%$, still 175 basis points above target. This requires selling less stock than a full reset and leaves 25 basis points of room below the upper limit.

## Connections

**Returns and risk after rebalancing.**

How does selling part of a stock position affect the portfolio’s final value compared with keeping all the shares? It depends both on the stock’s subsequent return and on what the proceeds earn. To isolate the effect of the share price, suppose you keep the proceeds in cash.

Start with USD 100, half in a stock that pays no dividends and half in cash. Assume cash earns no interest in either period. The stock doubles in the first period, leaving USD 100 in stock and USD 50 in cash. Selling USD 25 of stock restores equal weights, with USD 75 in each.

Let $r$ be the stock return in the second period. Denote the final values of the rebalanced and buy-and-hold portfolios by $V_{\rm reb}$ and $V_{\rm hold}$, respectively. Ignoring taxes and costs, we have
$$
\begin{aligned}
V_{\rm reb}&=75(1+r)+75,\\
V_{\rm hold}&=100(1+r)+50,\\
V_{\rm reb}-V_{\rm hold}&=-25r.
\end{aligned}
$$

![Both portfolios grow from USD 100 to USD 150. If the stock price halves, the rebalanced portfolio ends at USD 112.50 and the buy-and-hold portfolio at USD 100. If it doubles again, the values are USD 225 and USD 250.](#fig-2)
*The two portfolios have the same value at the end of the first period. Selling USD 25 of stock saves USD 12.50 if the price halves and costs USD 25 in forgone gains if it doubles again.*

Observe the portfolios only at the start and at the end of each period. In the scenario where the stock doubles and then halves, the rebalanced portfolio falls from USD 150 to USD 112.50. Its [[drawdown-and-holding-capacity|maximum drawdown]] is $1-112.5/150=25\%$.

What if the stock price halves in both periods? After the first decline, the portfolio is worth USD 75. If you buy enough stock to restore its weight to $50\%$, the portfolio loses another $25\%$ in the second period and ends at USD 56.25. Measured at the same three dates, the maximum drawdown is $1-0.75^2=43.75\%$.

A reset fixes the capital allocation at the start of the next period but does not guarantee a limit on drawdowns. A stock–bond portfolio with a [[risk-parity|risk parity]] policy targets each asset’s contribution to portfolio volatility. If stock volatility doubles and bond volatility stays the same, the original weights no longer equalize the two risk contributions.

## Supplements

### Valuation dates and available cash

Suppose a portfolio held USD 800,000 in listed stocks and USD 200,000 in private equity at the end of last quarter. At the end of this quarter, the listed stocks are worth USD 600,000. If private equity is still carried at the previous valuation, its reported weight is $200/(600+200)=25\%$, using thousands of dollars.

If an updated valuation puts private equity at USD 150,000 as of the same date, its weight is still $150/(600+150)=20\%$. With a $22\%$ ceiling, the stale valuation would trigger rebalancing and the updated valuation would not.

Even when private equity does exceed its limit, a lack of [[liquidity|market liquidity]] may prevent a prompt sale. An investor who wants to reduce the private equity weight by buying listed stocks would then need another source of cash.

### US taxable accounts

Return to the example of selling stocks to buy bonds. Suppose an individual sells stock held for investment in a US taxable account and receives USD 195,000 after selling expenses. The adjusted basis of the shares sold is USD 160,000. Under US federal income tax rules for individuals for the 2025 tax year, the sale realizes a capital gain of USD 35,000.

Using outside funds to buy bonds leaves those shares unsold, so it does not realize that gain. Taxable cash dividends on the original holdings still have to be reported, even if reinvested in shares at market value.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[line cap=round,line join=round,>=Stealth,every node/.style={font=\normalsize,inner sep=1.5pt}]
\definecolor{sea}{HTML}{006552}
\definecolor{rust}{HTML}{9E3C1B}
\definecolor{ink}{HTML}{173747}
\node[anchor=west,ink] at (-.16,4.35) {股票权重};
\node[anchor=east,rust] at (7.19,4.35) {调仓前 $66.7\%$};
\fill[sea!11] (0,3.36) rectangle (6,3.82);
\draw[ink!75,thin] (-.15,3.59)--(7.18,3.59);
\foreach \x/\p in {0/55,3/60,6/65}{
  \draw[sea,thick] (\x,3.36)--(\x,3.82);
  \node[sea] at (\x,3.02) {$\p\%$};
}
\draw[ink!42,densely dashed] (3,2.68)--(3,.55);
\draw[ink!42,densely dashed] (6,2.68)--(6,2.05);
\draw[rust!75,densely dashed] (7,4.00)--(7,.55);
\fill[rust] (7,3.59) circle (2.45pt);
\foreach \x/\y in {6/2.05,3/.55}{
  \draw[->,sea,line width=1.1pt] (6.97,\y)--(\x,\y);
  \fill[rust] (7,\y) circle (1.95pt);
}
\node[anchor=west,ink] at (-.16,2.05) {卖股 19.5 万美元};
\node[anchor=east,sea] at (5.70,2.05) {回到上限};
\node[anchor=west,ink] at (-.16,.55) {卖股 78 万美元};
\node[anchor=south,sea] at (4.84,.68) {回到目标};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[line cap=round,line join=round,>=Stealth,every node/.style={font=\normalsize,inner sep=1.5pt}]
\definecolor{sea}{HTML}{006552}
\definecolor{rust}{HTML}{9E3C1B}
\definecolor{ink}{HTML}{173747}
\node[anchor=west,ink] at (-.16,4.35) {Stock weight};
\node[anchor=east,rust] at (7.19,4.35) {Before $66.7\%$};
\fill[sea!11] (0,3.36) rectangle (6,3.82);
\draw[ink!75,thin] (-.15,3.59)--(7.18,3.59);
\foreach \x/\p in {0/55,3/60,6/65}{
  \draw[sea,thick] (\x,3.36)--(\x,3.82);
  \node[sea] at (\x,3.02) {$\p\%$};
}
\draw[ink!42,densely dashed] (3,2.68)--(3,.55);
\draw[ink!42,densely dashed] (6,2.68)--(6,2.05);
\draw[rust!75,densely dashed] (7,4.00)--(7,.55);
\fill[rust] (7,3.59) circle (2.45pt);
\foreach \x/\y in {6/2.05,3/.55}{
  \draw[->,sea,line width=1.1pt] (6.97,\y)--(\x,\y);
  \fill[rust] (7,\y) circle (1.95pt);
}
\node[anchor=west,ink] at (-.16,2.05) {Sell USD 195,000};
\node[anchor=east,sea] at (5.70,2.05) {To limit};
\node[anchor=west,ink] at (-.16,.55) {Sell USD 780,000};
\node[anchor=south,sea] at (4.84,.68) {To target};
\end{tikzpicture}
```

```tikz fig-2 zh
\begin{tikzpicture}[line cap=round,line join=round,every node/.style={font=\normalsize,inner sep=1.3pt}]
\definecolor{sea}{HTML}{006552}
\definecolor{rust}{HTML}{9E3C1B}
\definecolor{ink}{HTML}{173747}
\node[anchor=west,ink] at (-.35,6.80) {组合价值（元）};
\draw[sea,line width=1pt] (-.25,6.10)--(.58,6.10);
\fill[sea] (.165,6.10) circle (2.1pt);
\node[anchor=west,sea] at (.73,6.10) {再平衡};
\draw[rust,line width=1pt,dashed] (3.25,6.10)--(4.08,6.10);
\fill[rust] (3.592,6.025) rectangle (3.74,6.175);
\node[anchor=west,rust] at (4.23,6.10) {买入并持有};
\foreach \x in {.35,2.67,5.82}{\draw[ink!13] (\x,.17)--(\x,5.45);}
\draw[ink,line width=1pt] (.35,.40)--(2.67,2.00);
\draw[rust,dashed,line width=1pt] (5.82,5.20)--(2.67,2.00)--(5.82,.40);
\draw[sea,line width=1pt] (5.82,4.40)--(2.67,2.00)--(5.82,.80);
\fill[ink] (.35,.40) circle (2.3pt);
\fill[ink] (2.67,2.00) circle (2.3pt);
\node[ink] at (.19,.96) {$100$};
\node[ink] at (2.22,2.47) {$150$};
\node[ink,anchor=east] at (4.23,4.38) {第二期股价 $+100\%$};
\node[ink] at (3.03,.43) {股价 $-50\%$};
\foreach \y/\ty/\p in {5.2/5.2/250,.40/.26/100}{
 \fill[rust] (5.745,{\y-.075}) rectangle (5.895,{\y+.075});
 \node[anchor=west,rust] at (5.98,\ty) {$\p$};
}
\foreach \y/\ty/\p in {4.40/4.40/225,.80/.98/112.5}{
 \fill[sea] (5.82,\y) circle (2.25pt);
 \node[anchor=west,sea] at (5.98,\ty) {$\p$};
}
\node[ink] at (.35,-.34) {期初};
\node[ink] at (2.67,-.34) {第一期末};
\node[ink] at (5.82,-.34) {第二期末};
\end{tikzpicture}
```

```tikz fig-2 en
\begin{tikzpicture}[line cap=round,line join=round,every node/.style={font=\normalsize,inner sep=1.3pt}]
\definecolor{sea}{HTML}{006552}
\definecolor{rust}{HTML}{9E3C1B}
\definecolor{ink}{HTML}{173747}
\node[anchor=west,ink] at (-.35,6.80) {Portfolio value (USD)};
\draw[sea,line width=1pt] (-.25,6.10)--(.58,6.10);
\fill[sea] (.165,6.10) circle (2.1pt);
\node[anchor=west,sea] at (.73,6.10) {Rebalance};
\draw[rust,line width=1pt,dashed] (3.25,6.10)--(4.08,6.10);
\fill[rust] (3.592,6.025) rectangle (3.74,6.175);
\node[anchor=west,rust] at (4.23,6.10) {Buy and hold};
\foreach \x in {.35,2.67,5.82}{\draw[ink!13] (\x,.17)--(\x,5.45);}
\draw[ink,line width=1pt] (.35,.40)--(2.67,2.00);
\draw[rust,dashed,line width=1pt] (5.82,5.20)--(2.67,2.00)--(5.82,.40);
\draw[sea,line width=1pt] (5.82,4.40)--(2.67,2.00)--(5.82,.80);
\fill[ink] (.35,.40) circle (2.3pt);
\fill[ink] (2.67,2.00) circle (2.3pt);
\node[ink] at (.19,.96) {$100$};
\node[ink] at (2.22,2.47) {$150$};
\node[ink,anchor=east] at (4.23,4.38) {Stock $+100\%$};
\node[ink] at (3.03,.43) {Stock $-50\%$};
\foreach \y/\ty/\p in {5.2/5.2/250,.40/.26/100}{
 \fill[rust] (5.745,{\y-.075}) rectangle (5.895,{\y+.075});
 \node[anchor=west,rust] at (5.98,\ty) {$\p$};
}
\foreach \y/\ty/\p in {4.40/4.40/225,.80/.98/112.5}{
 \fill[sea] (5.82,\y) circle (2.25pt);
 \node[anchor=west,sea] at (5.98,\ty) {$\p$};
}
\node[ink] at (.35,-.34) {Start};
\node[ink] at (2.67,-.34) {End of period 1};
\node[ink] at (5.82,-.34) {End of period 2};
\end{tikzpicture}
```
