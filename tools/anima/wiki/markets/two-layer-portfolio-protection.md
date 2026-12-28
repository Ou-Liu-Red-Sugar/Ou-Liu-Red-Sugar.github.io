+++
order = 7
catalog_order = 503
related = ["diversification", "margin-of-safety", "drawdown-and-holding-capacity", "credit-spread-and-repo-funding", "put-option", "hedging", "margin-collateral", "cross-company-triangulation"]
aliases = ["组合双层保护", "two-layer portfolio protection"]
keywords = ["共同暴露", "共因风险上限", "两层防线", "单笔损失预算"]
passages = [
  { url = "/zh/notebook/global-macro-cross-asset/#nb-p03-common-factor", order = 215 },
  { url = "/zh/notebook/portfolio-diversification-hedging/#nb-p01-overlap", order = 234 },
  { url = "/zh/notebook/portfolio-rebalancing-tracking-review/#nb-m05-let-winners-run", order = 236 },
  { url = "/zh/notebook/portfolio-two-layer-protection/#nb-m03-two-layer-architecture", order = 238 },
  { url = "/zh/notebook/settlement-margin-cash/#nb-b03-hedging", order = 280 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/global-macro-cross-asset/"
zh = "NB-P03 · 全球宏观与跨资产配置"
en = "NB-P03 · Global Macro and Cross-Asset"

[[sources]]
collection = "notebook"
url = "/zh/notebook/portfolio-diversification-hedging/"
zh = "NB-P01 · 投资组合：分散、多资产与风险制衡"
en = "NB-P01 · Diversification, Asset Allocation and Risk"

[[sources]]
collection = "notebook"
url = "/zh/notebook/portfolio-rebalancing-tracking-review/"
zh = "NB-M05 · 组合再平衡、持续跟踪与复盘"
en = "NB-M05 · Portfolio Rebalancing and Review"

[[sources]]
collection = "notebook"
url = "/zh/notebook/settlement-margin-cash/"
zh = "NB-B03 · 保证金、对冲与期间现金"
en = "NB-B03 · Margin, Hedging and Interim Cash"

[[sources]]
collection = "notebook"
url = "/zh/notebook/portfolio-two-layer-protection/"
zh = "NB-M03 · 组合共同暴露、共因上限与两层防线"
en = "NB-M03 · Shared Exposures and Two-Layer Protection"

[[references]]
author = "FINRA"
title = "Concentrate on Concentration Risk"
url = "https://www.finra.org/investors/insights/concentration-risk"
lang = "en"
locators = [{ locator = "Concentration due to correlated assets" }]

[[references]]
author = "The Options Industry Council"
title = "Protective Put (Married Put)"
url = "https://www.optionseducation.org/strategies/all-strategies/protective-put-married-put"
lang = "en"
locators = [{ locator = "Example" }, { locator = "Max Loss" }]

[[references]]
author = "CME Group"
title = "Margin: Know What’s Needed"
url = "https://www.cmegroup.com/education/courses/introduction-to-futures/margin-know-what-is-needed"
lang = "en"
locators = [{ locator = "Types of Futures Margin" }]
+++

# 组合共同暴露与双层保护

假设一座机房通过验收后，运营商才能开始收租，设备供应商也才能收到尾款。两家公司分属不同行业，收款却取决于同一次验收。验收一旦推迟，两家公司都会晚收钱。对同时持有这两只股票的人来说，同一次延期可能让两笔持仓都亏损。

单看每笔持仓，损失也许都在预算内。两笔加起来呢？这取决于我们各买了多少股。我们可以先调整买入的股数，留出近期要用的现金。对于仍想持有的股票，再看能否用合约弥补一部分跌价损失。

## 定义

::: definition [共同暴露] {#def-shared-exposure}
当多笔持仓的价值都会受到同一风险因素影响时，称这些持仓对该因素有**共同暴露**。影响的方向和大小可以不同。
:::

::: definition [组合双层保护] {#def-two-layer-protection}
**组合双层保护**是本站用来安排持仓、现金和对冲合约的方法。第一层根据单笔持仓的损失预算和同一事件下的合计损失预算确定仓位，另为近期付款留出现金。第二层决定是否用合约对冲余下的风险。评估保护效果时，在同一情景、同一日期计算股票和合约的盈亏，并计入对冲成本。

**持仓与现金.** 设账户只用自有资金买入股票，余款留作现金。记期初账户净值为 $A>0$，股票 $i$ 的期初权重为 $w_i$。在给定的测试期内，单独测试股票 $i$ 时，假设它的损失率为 $L_i$。若发生事件 $s$，记受损股票的集合为 $G_s$，其中股票 $i$ 的损失率为 $L_{i,s}$。记单笔损失预算和事件损失预算占期初净值的比例分别为 $c_i$ 和 $C_s$。持仓须同时满足
$$
\begin{aligned}
w_iL_i&\le c_i,\\
\sum_{i\in G_s}w_iL_{i,s}&\le C_s.
\end{aligned}
$$

**合约保护.** 核对某一事件的损失预算时，只加总受损持仓的损失。计算期末净值时，则要把全部股票的盈亏都算进去。设 $X_s$ 为情景 $s$ 下测试期内全部股票的合计盈亏，$H_s$ 为同一期间的合约净盈亏，均以金额表示，盈利为正，亏损为负。假设现金不计息、没有外部资金进出，则测试期末 $T$ 的账户净值为
$$
A_{s,T}=A+X_s+H_s.
$$
对于期初买入、持有至到期日 $T$ 的期权，$H_s$ 等于到期支付减去期初权利金和相关费用。未买保护时，$H_s=0$。
:::

## 例子

**单笔损失与合计损失.**

以下股价和账户金额都是假设值，单位为人民币元。我们有 10 万元，打算在运营商和供应商的股票上各投 2 万元，余下 6 万元留作现金。未来三个月，每笔持仓的损失预算都是 4,000 元。若机房验收延期，两笔持仓的合计损失也要控制在 4,000 元以内。

假设验收延期，三个月后运营商股价较期初下跌 20%，供应商股价下跌 15%。单笔测试也用这两个跌幅。不计股息、利息和税费，两笔持仓各自的损失为
$$
\begin{aligned}
20{,}000\times20\%&=4{,}000,\\
20{,}000\times15\%&=3{,}000.
\end{aligned}
$$

单看每一笔，损失都没超过预算。但合计亏 7,000 元，比为验收延期设定的损失预算多了 3,000 元。若仍按相同金额买入两只股票，合计损失占两笔总投入的比例为
$$
\frac{20\%+15\%}{2}=17.5\%.
$$
记两笔总投入为 $B$ 元。要把损失控制在 4,000 元以内，就得满足
$$
B\le\frac{4{,}000}{0.175}\approx22{,}857\ \text{元}.
$$
假设建仓时就把两笔计划投资都减半，各买 1 万元，留下 8 万元现金。同样的跌幅只会让账户损失 3,500 元。损失变小是因为买的股票少了。若股数不变，另存一笔现金可以用来付账，手中股票的跌价损失仍和原来一样。

## 性质

**看跌期权的保护范围.**

假设运营商股票每股 100 元。按减半后的计划，1 万元可以买 100 股。我们担心股价会跌破 90 元，但仍想持有这 100 股。假设买入三个月后到期、行权价为 90 元的欧式[[put-option|看跌期权]]，覆盖全部 100 股。合约以现金结算，到期收取差额时无需卖出股票。每股权利金为 3 元，从现金中付出 300 元后，还剩 79,700 元。

若期权到期时两只股票的累计跌幅与上例相同，运营商股价为 80 元，期权每股支付 10 元。按期初净值和持仓盈亏计算期末净值时，期权收益要扣掉 300 元权利金。
$$
\begin{aligned}
H_s&=100(90-80)-300=700,\\
A_{s,T}&=100{,}000-3{,}500+700\\
&=97{,}200.
\end{aligned}
$$

也可以直接清点到期日的资产。运营商和供应商的股票分别值 8,000 元和 8,500 元。现金余额已经扣过权利金，此时要加上期权支付的全部 1,000 元。
$$
\begin{aligned}
A_{s,T}&=79{,}700+8{,}000\\
&\quad+8{,}500+1{,}000\\
&=97{,}200.
\end{aligned}
$$

![各投 2 万元，投资者在供应商和运营商股票上分别亏损 3,000 元和 4,000 元。各减半后，两笔损失降至 1,500 元和 2,000 元。再买运营商股票的看跌期权，供应商股票上的损失不变，运营商股票和期权合计亏损 1,300 元，账户共亏 2,800 元。](#fig-1)
*三种安排都在验收结果揭晓前选定。虚线标出验收延期时两笔持仓的合计损失预算。最后一行已计入期权的到期支付和权利金。*

若到期时运营商股价比 80 元再低 1 元，期权就会多付 100 元，刚好补上这 100 股多亏的钱。若只有供应商股价进一步下跌，这份期权不会多付一分钱。反过来，若期权到期时两只股票都维持原价，期权支付为零，账户仍会损失 300 元权利金。

## 关联

**项目回款与合约期限.**

两家公司的收款还取决于同一次验收吗？做[[cross-company-triangulation|跨公司三表印证]]时，可以把客户的资本开支安排与供应商的交货、验收和收款条款对照起来。如果设备已经交付，尾款也已收清，延期仍可能影响后续订单，但不会再拖延这笔货款。两只股票过去的收益率相关系数无法告诉我们尾款是否已经结清。

假如验收推迟半年，原来的看跌期权只能保护到第三个月末。到期后我们还持有这 100 股，若想继续用看跌期权对冲，就得按当时的价格另买合约。

若改用股指期货空头[[hedging|对冲]]，两只股票下跌时，指数未必跟着跌。如果指数先上涨，期货空头就会亏损。一旦期货保证金账户余额低于维持保证金要求，我们就可能收到追加[[margin-collateral|保证金]]的通知。即使预计这笔对冲最终能获利，也要有现金按时补足保证金。

# shared exposure and two-layer portfolio protection

Suppose a data center operator can start collecting rent only when the customer accepts the completed facility. Its equipment supplier must wait for the same approval to collect the final installment. The companies are in different industries, but a delay would postpone both payments. An investor could lose money on both stocks as a result.

Each loss might fit within its own budget. Would the combined loss still be acceptable? That depends on how many shares we buy. We can start by sizing the two positions and setting aside cash for upcoming payments. For the shares we want to keep, we can then ask how much of a price decline a hedge would cover.

## Definition

::: definition [Shared exposure] {#def-shared-exposure}
Positions have **shared exposure** to a risk factor when that factor affects the value of each position. The size and direction of the effects may differ.
:::

::: definition [Two-layer portfolio protection] {#def-two-layer-protection}
**Two-layer portfolio protection** is this site’s approach to sizing positions, holding cash and choosing hedges. The first layer budgets for losses on individual holdings and for combined losses from the same event, while reserving cash for upcoming payments. The second allows us to hedge exposures we retain. We evaluate the hedge net of costs in the same scenario and on the same date as the holdings.

**Positions and cash.** Consider an unlevered account holding stocks and cash. Let $A>0$ be its initial value and $w_i$ the initial weight of stock $i$. Over a given horizon, let $L_i$ be the assumed loss rate on stock $i$ in a standalone stress test. If event $s$ occurs, let $G_s$ be the set of stocks that lose value and $L_{i,s}$ the loss rate on each stock $i$ in that set. Let $c_i$ and $C_s$ be the loss budgets for that position and that event, respectively, as fractions of initial account value. Both constraints apply.
$$
\begin{aligned}
w_iL_i&\le c_i,\\
\sum_{i\in G_s}w_iL_{i,s}&\le C_s.
\end{aligned}
$$

**Contractual hedges.** The event budget counts only losses on the affected holdings. Ending account value includes gains and losses on all stocks. In scenario $s$, let $X_s$ be the combined gain or loss on all stocks and $H_s$ the net gain or loss on the hedge over the same period, both in currency units. Gains are positive and losses negative. With no interest on cash and no external deposits or withdrawals, account value at the end of the period $T$ is
$$
A_{s,T}=A+X_s+H_s.
$$
For an option bought at the outset and held to expiry $T$, $H_s$ is its payoff less the premium and any fees. With no hedge, $H_s=0$.
:::

## Examples

**Individual and combined losses.**

All share prices and account amounts in this example are hypothetical and expressed in Chinese yuan (CNY). Suppose we start with CNY 100,000 and plan to invest CNY 20,000 in each stock, leaving CNY 60,000 in cash. Over the next three months we allow up to CNY 4,000 in stress losses on either stock alone. The combined loss budget for a delay in acceptance is also CNY 4,000.

Assume a delay leaves the operator’s stock down 20% and the supplier’s down 15% after three months. Use the same declines in the individual tests. Ignoring dividends, interest, taxes and fees, the losses in CNY are
$$
\begin{aligned}
20{,}000\times20\%&=4{,}000,\\
20{,}000\times15\%&=3{,}000.
\end{aligned}
$$

Each position meets its own limit. Together, they lose CNY 7,000, exceeding the loss budget for a delay by CNY 3,000. If we split the investment equally between the two stocks, we lose the following fraction of the amount invested.
$$
\frac{20\%+15\%}{2}=17.5\%.
$$
Let $B$ be the total invested in the two stocks. To keep the loss within CNY 4,000, we need
$$
B\le\frac{4{,}000}{0.175}\approx22{,}857\ \text{CNY}.
$$
Suppose we halve both planned purchases at the outset. We invest CNY 10,000 in each stock and keep CNY 80,000 in cash. The same price declines now cost CNY 3,500 because we own fewer shares. Depositing extra cash without changing the share count would help pay bills but leave the loss on the stocks unchanged.

## Properties

**Coverage of the put.**

Under the smaller allocation, CNY 10,000 buys 100 shares of the operator at CNY 100 each. We are concerned about a drop below CNY 90 but want to keep all 100 shares. Suppose we buy a three-month European [[put-option|put]] covering those shares with a strike of CNY 90. The put settles in cash, so we keep the shares even if the put pays off. The premium is CNY 3 per share. Paying CNY 300 leaves us with CNY 79,700 in cash.

If the two stocks are down by the assumed percentages at expiry, the operator’s share price is CNY 80 and the put pays CNY 10 per share. When we start with the initial account value, we count the gain on the put net of the CNY 300 premium. In CNY,
$$
\begin{aligned}
H_s&=100(90-80)-300=700,\\
A_{s,T}&=100{,}000-3{,}500+700\\
&=97{,}200.
\end{aligned}
$$

We can also add up the assets at expiry. The shares in the operator and the supplier are worth CNY 8,000 and CNY 8,500, respectively. The cash balance already reflects the premium, so we add the full CNY 1,000 payoff.
$$
\begin{aligned}
A_{s,T}&=79{,}700+8{,}000\\
&\quad+8{,}500+1{,}000\\
&=97{,}200.
\end{aligned}
$$

![With CNY 20,000 invested in each stock, the investor loses CNY 3,000 on the supplier’s shares and CNY 4,000 on the operator’s. Halving both purchases cuts the losses on the two holdings to CNY 1,500 and CNY 2,000. With the put, the loss on the supplier’s shares is unchanged. The operator’s shares and the put together lose CNY 1,300, bringing the total loss to CNY 2,800.](#fig-1)
*We choose among the three allocations before the outcome is known. The dashed line marks the loss budget for a project delay. The bottom row includes both the put payoff and its premium.*

If the operator’s shares close one yuan lower at CNY 79, the put pays an additional CNY 100, offsetting the extra loss on 100 shares. A further decline in the supplier’s stock alone adds nothing to the payoff. If both stocks finish unchanged, the put expires worthless and the account loses the CNY 300 premium.

## Connections

**Payment dates and hedge expiry.**

Do both payments still depend on the customer’s approval? In [[cross-company-triangulation|cross-company financial statement analysis]], we compare the customer’s capital spending plans with the supplier’s delivery, acceptance and payment terms. If the equipment has been delivered and paid for in full, a delay might still affect future orders, but it cannot defer that payment. Historical stock return correlations cannot tell us whether the invoice has been settled.

A six-month delay would outlast the three-month put. We would still own the 100 shares at expiry. To keep protecting them with a put, we would need to buy another contract at the prevailing price.

If we [[hedging|hedge]] instead by shorting equity index futures, the index may not fall when the two stocks do. A rise in the index would cause a loss on the short position. If that loss takes the margin account balance below the maintenance requirement, we may face a [[margin-collateral|margin]] call. Even a hedge that ultimately pays off can require cash before expiry.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[every node/.style={font=\small,inner sep=1pt},line cap=round]
  \definecolor{ops}{HTML}{135E54}
  \definecolor{hardware}{HTML}{465F7A}
  \definecolor{limit}{HTML}{A03922}
  \node[anchor=west] at (0,0) {到期日账户损失（元）};
  \node[anchor=west,text=limit] at (4,0) {预算 4,000};
  \node[anchor=west] at (0,-.86) {原计划};
  \node[anchor=west] at (0,-2.49) {持仓各减半};
  \node[anchor=west] at (0,-4.12) {减半后另买看跌期权};
  \foreach \y/\cut/\endx/\first/\last/\amt in {-1.52/3/7/3/4/7,-3.15/1.5/3.5/1.5/2/3.5,-4.78/1.5/2.8/1.5/1.3/2.8}{
    \fill[hardware] (0,\y-.31) rectangle (\cut,\y+.31);
    \fill[ops] (\cut,\y-.31) rectangle (\endx,\y+.31);
    \draw[white,thin] (\cut,\y-.31)--(\cut,\y+.31);
    \node[text=white] at (.5*\cut,\y) {\pgfmathparse{1000*\first}\pgfmathprintnumber[1000 sep={,}]{\pgfmathresult}};
    \node[text=white] at (.5*\endx+.5*\cut,\y) {\pgfmathparse{1000*\last}\pgfmathprintnumber[1000 sep={,}]{\pgfmathresult}};
    \node[anchor=east,font=\normalsize] at (8.23,\y) {\pgfmathparse{1000*\amt}\pgfmathprintnumber[1000 sep={,}]{\pgfmathresult}};
  }
  \draw[white,line width=2.2pt] (4,-1.21)--(4,-1.83);
  \draw[limit,line width=1pt,densely dashed] (4,-.29) --(4,-5.24);
  \fill[hardware] (0,-5.73) rectangle (.28,-6.01);
  \node[anchor=west] at (.4,-5.87) {设备供应商};
  \fill[ops] (3,-5.73) rectangle (3.28,-6.01);
  \node[anchor=west] at (3.4,-5.87) {运营商（含期权盈亏）};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[every node/.style={font=\small,inner sep=1pt},line cap=round]
  \definecolor{ops}{HTML}{135E54}
  \definecolor{hardware}{HTML}{465F7A}
  \definecolor{limit}{HTML}{A03922}
  \node[anchor=west] at (0,0) {Loss at expiry (CNY)};
  \node[anchor=west,text=limit] at (4,0) {Budget 4,000};
  \node[anchor=west] at (0,-.86) {Original plan};
  \node[anchor=west] at (0,-2.49) {Half the shares};
  \node[anchor=west] at (0,-4.12) {Half plus put};
  \foreach \y/\cut/\endx/\first/\last/\amt in {-1.52/3/7/3/4/7,-3.15/1.5/3.5/1.5/2/3.5,-4.78/1.5/2.8/1.5/1.3/2.8}{
    \fill[hardware] (0,\y-.31) rectangle (\cut,\y+.31);
    \fill[ops] (\cut,\y-.31) rectangle (\endx,\y+.31);
    \draw[white,thin] (\cut,\y-.31)--(\cut,\y+.31);
    \node[text=white] at (.5*\cut,\y) {\pgfmathparse{1000*\first}\pgfmathprintnumber[1000 sep={,}]{\pgfmathresult}};
    \node[text=white] at (.5*\endx+.5*\cut,\y) {\pgfmathparse{1000*\last}\pgfmathprintnumber[1000 sep={,}]{\pgfmathresult}};
    \node[anchor=east,font=\normalsize] at (8.23,\y) {\pgfmathparse{1000*\amt}\pgfmathprintnumber[1000 sep={,}]{\pgfmathresult}};
  }
  \draw[white,line width=2.2pt] (4,-1.21)--(4,-1.83);
  \draw[limit,line width=1pt,densely dashed] (4,-.29) --(4,-5.24);
  \fill[hardware] (0,-5.73) rectangle (.28,-6.01);
  \node[anchor=west] at (.4,-5.87) {Supplier};
  \fill[ops] (3,-5.73) rectangle (3.28,-6.01);
  \node[anchor=west] at (3.4,-5.87) {Operator including put P\&L};
\end{tikzpicture}
```
