+++
order = 31
catalog_order = 545
related = ["margin-of-safety", "hurdle-rate", "drawdown-and-holding-capacity", "two-layer-portfolio-protection"]
aliases = ["风险回报比", "Risk/Reward"]
passages = [
  { url = "/zh/notebook/price-position-risk-reward-alternatives/#nb-f05-counterparty-sketch", order = 244 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/price-position-risk-reward-alternatives/"
zh = "NB-F05 · 买入价格、持有回报与替代选择"
en = "NB-F05 · Purchase Price, Holding-Period Return and Alternatives"

[[references]]
author = "IG Academy"
title = "Balancing risk and reward"
url = "https://www.ig.com/uk/ig-academy/money-management/balancing-risk-and-reward"
lang = "en"
locators = [{ locator = "Rule 3 · Calculate your risk vs reward ratio" }]

[[references]]
author = "CME Group"
title = "The 2% Rule"
url = "https://www.cmegroup.com/education/courses/trade-and-risk-management/the-2-percent-rule"
lang = "en"
locators = [{ locator = "2% Rule and 2:1 Risk–Reward Ratio" }]

[[references]]
author = "FINRA"
title = "Stop Orders: Factors to Consider During Volatile Markets"
url = "https://www.finra.org/investors/insights/stop-orders-factors-consider-during-volatile-markets"
lang = "en"
locators = [{ locator = "Stop Prices Aren’t Guaranteed Execution Prices · March 26, 2025" }]
+++

# 风险收益比

假设以每股 72 美元买入一只股票，打算一年后卖出。在下行情景中，每股亏 12 美元，在上行情景中则每股赚 48 美元。先写损失额，再写盈利额，**风险收益比**就是 $1:4$。知道这个比值，能判断这笔投资平均是赚是亏吗？

## 定义

设投资者以每股 $P_0>0$ 买入股票。在同一持有期内，记下行和上行两种情景的每股期末所得分别为 $V_d$ 和 $V_u$。每股期末所得包括卖出价和持有期间收到并留存至期末的现金股息。所有金额用同一币种表示，忽略税费和现金利息。

若 $V_d<P_0<V_u$，记下行情景中的每股损失额为 $L=P_0-V_d$，上行情景中的每股盈利额为 $G=V_u-P_0$。本站采用的**风险收益比**（risk–reward ratio）定义如下，比值本身没有单位。
$$
\mathrm{RRR}=\frac{L}{G}
=\frac{P_0-V_d}{V_u-P_0}.
$$

## 例子

**买价与盈亏.**

开头两种情景的期末所得分别为每股 60 美元和 120 美元。假设这两个估计不变。按每股 100 美元买入和按每股 72 美元买入，盈亏会有什么不同？

![每股期末所得分别为 60 和 120 美元。以 100 美元买入，下行损失 40 美元，上行盈利 20 美元，风险收益比为 2。以 72 美元买入，损失 12 美元或盈利 48 美元，风险收益比为 0.25。](#fig-1)
*买价把两种期末所得之间的 60 美元分成两段。从上排到下排，买价每降低 1 美元，左边的损失额就减少 1 美元，右边的盈利额就增加 1 美元。*

有些资料把盈利额写在前面。按这种顺序，图中以 72 美元买入的情形就写成 $4:1$。两种写法都见于交易教材。比如，每承担 1 单位的损失风险，争取赚 2 单位，IG 的教材写作 $1:2$，CME Group 的例题则写作 $2:1$。

## 性质

**预期盈亏与上行概率.**

要判断预期盈亏，除了知道每种情景下赚多少或亏多少，还得知道它们各有多大可能发生。假设期末只可能有这两种结果，且不计资金的时间价值。若上行情景的概率为 $p$，下行情景的概率就是 $1-p$。记每股盈亏为 $X$，其期望为
$$
\mathbb E[X]=pG-(1-p)L.
$$
令预期盈亏为零，解得盈亏平衡所需的上行概率
$$
p_*=\frac{L}{L+G}
=\frac{\mathrm{RRR}}{1+\mathrm{RRR}}.
$$
当且仅当 $p>p_*$ 时，预期盈亏为正。图中两种买价对应的临界概率分别为
$$
\begin{aligned}
P_0=100\quad &p_*=\frac{40}{60}=\frac23,\\
P_0=72\quad &p_*=\frac{12}{60}=20\%.
\end{aligned}
$$

以每股 72 美元买入时，$20\%$ 是预期盈亏恰好为零所需的上行概率。至于期末有多大可能拿到 120 美元，还要另作估计。若期末还可能有其他结果，就不能把上行情景以外的全部概率都算给下行情景。

再看一笔成本为 2 美元的投资，成功时连本带利收回 20 美元，净赚 18 美元，失败时则损失全部本金。风险收益比只有 $2/18=1/9$，但要使预期盈亏为零，成功概率仍需达到 $10\%$。若成功概率只有 $3\%$，以美元计，这笔投资的预期盈亏为
$$
0.03\times18-0.97\times2=-1.40.
$$

## 关联

**一笔持仓对组合的影响.**

回到开头的股票。设买入时这笔持仓的市值占期初组合净值的比例为 $w$，持股数一直不变。下行情景中，每股损失 $L$，相当于买价的 $L/P_0$。若以每股 72 美元买入，期初权重为 $12\%$，这笔持仓的损失占期初组合净值的比例为
$$
w\frac{L}{P_0}=12\%\times\frac{12}{72}=2\%.
$$
这 $2\%$ 只计入了这一笔持仓的损失。同一事件还可能影响其他股票。按本站的[[two-layer-portfolio-protection|组合双层保护]]方法，估计整个组合的盈亏时，要在同一情景、同一持有期内合计各笔持仓的盈亏，再加上对冲合约的净收益。对冲成本只扣一次。

仅凭期初和期末的净值，还算不出这段时间的最大回撤。评估[[drawdown-and-holding-capacity|回撤与持有能力]]，还要看期间组合净值怎样从高点跌到随后出现的低点。

## 补充

### 估值、成交价与期限

**估值.** 买价为 72 美元，若买入日的每股基准估值为 90 美元，[[margin-of-safety|安全边际]]就是 $20\%$。这个折扣没有给出下行和上行两种情景的期末所得。假设基准估值不变，上行情景仍能收回 120 美元。若把下行情景的所得从 60 美元下调到 48 美元，风险收益比就会从 $1:4$ 变成 $1:2$。

**成交价.** 下行情景的期末所得可能包含现金股息，不能当成卖出价的下限。以美国股票为例，普通卖出止损单触发后转为[[market-order|市价单]]。若股价跳空低开，实际成交价可能远低于触发价。

**持有期.** 同样赚 $20\%$，持有一年时年化回报率是 $20\%$，持有六年则只有 $1.2^{1/6}-1\approx3.09\%$。与[[hurdle-rate|最低要求回报率]]比较时，还要把回报率换算到同样的期限。

# risk–reward ratio

Suppose you buy a share for USD 72 and plan to sell it in a year. You could lose USD 12 in the downside scenario or gain USD 48 in the upside scenario. Quoting the loss first gives a **risk–reward ratio** of $1:4$. Does that tell you whether to expect a profit?

## Definition

Let $P_0>0$ be the purchase price per share. For a given holding period, let $V_d$ and $V_u$ denote the final payoffs per share in the downside and upside scenarios, respectively. Each payoff includes the sale price and any cash dividends held until the end of the period. Use one currency and ignore taxes, fees and interest on cash.

For $V_d<P_0<V_u$, let $L=P_0-V_d$ be the loss per share in the downside scenario and $G=V_u-P_0$ the gain per share in the upside scenario. This site uses the following definition of the **risk–reward ratio**, which has no units.
$$
\mathrm{RRR}=\frac{L}{G}
=\frac{P_0-V_d}{V_u-P_0}.
$$

## Examples

**Entry price and potential profit or loss.**

In the opening example, the two final payoffs are USD 60 and USD 120 per share. Holding those estimates fixed, how do the potential loss and gain compare at entry prices of USD 100 and USD 72?

![If the final payoffs are USD 60 and USD 120 per share, paying USD 100 risks a loss of 40 for a gain of 20, a ratio of 2. Paying USD 72 risks a loss of 12 for a gain of 48, a ratio of 0.25.](#fig-1)
*The entry price splits the USD 60 gap between the two payoffs. Each dollar off the price cuts the potential loss on the left by one dollar and adds one dollar to the potential gain on the right.*

Some sources quote the gain first. Under that convention the lower row would show $4:1$. Both conventions appear in trading materials. For example, IG writes $1:2$ for risking one unit to make two, while CME Group uses $2:1$ in a similar example.

## Properties

**Expected profit and the break-even probability.**

To estimate expected profit, we also need the probabilities of the outcomes. Assume for now that the two scenarios cover all possible outcomes and ignore the time value of money. If the higher payoff has probability $p$, the lower one has probability $1-p$. Let $X$ denote profit or loss per share. Its expected value is
$$
\mathbb E[X]=pG-(1-p)L.
$$
Setting expected profit to zero gives the break-even probability of the higher payoff,
$$
p_*=\frac{L}{L+G}
=\frac{\mathrm{RRR}}{1+\mathrm{RRR}}.
$$
Expected profit is positive if and only if $p>p_*$. For the two entry prices shown in the figure, expressed in USD, the break-even probabilities are
$$
\begin{aligned}
P_0=100\quad &p_*=\frac{40}{60}=\frac23,\\
P_0=72\quad &p_*=\frac{12}{60}=20\%.
\end{aligned}
$$

At USD 72 per share, the $20\%$ threshold tells us what it takes to break even in expectation. We still need to estimate the chance of receiving USD 120. If other outcomes are possible, we cannot assign all of the remaining probability to the downside scenario.

Consider a different investment that costs USD 2 and pays USD 20 on success or nothing on failure. The gain on success is USD 18. The ratio is just $2/18=1/9$, yet the probability of success must reach $10\%$ to break even in expectation. At a success probability of only $3\%$, the expected profit in USD is
$$
0.03\times18-0.97\times2=-1.40.
$$

## Connections

**How one position affects portfolio value.**

Return to the stock in the opening example. Let $w$ be the position’s initial weight, measured as a fraction of the portfolio’s net asset value at purchase. Assume the investor holds the same number of shares throughout. In the downside scenario, the fractional loss on the position is $L/P_0$. At USD 72 per share and an initial weight of $12\%$, the loss on this position as a fraction of initial portfolio value is
$$
w\frac{L}{P_0}=12\%\times\frac{12}{72}=2\%.
$$
The $2\%$ loss comes from one position alone. The same event may affect other holdings. Under this site’s [[two-layer-portfolio-protection|two-layer portfolio protection]] approach, combine gains and losses on all positions over the same period and under the same scenario. Add the net payoff from hedges, deducting hedging costs only once.

The initial and final portfolio values alone cannot tell us the maximum drawdown. Assessing [[drawdown-and-holding-capacity|drawdown and holding capacity]] also requires the path of portfolio value during the period, including the declines from each peak to a subsequent low.

## Supplements

### Valuation, execution and holding period

**Valuation.** At an entry price of USD 72 and a base-case value of USD 90 per share on the purchase date, the [[margin-of-safety|margin of safety]] is $20\%$. This discount does not specify either final payoff. Hold the base-case value and the upside payoff of USD 120 fixed. Lowering the downside payoff from USD 60 to USD 48 changes the ratio from $1:4$ to $1:2$.

**Execution.** The downside payoff may include cash dividends. It does not set a floor on the sale price. In the US stock market, a conventional sell stop order becomes a [[market-order|market order]] when triggered. If the stock gaps down overnight, the execution price can be well below the stop price.

**Holding period.** A $20\%$ gain over one year is a $20\%$ annual return. Over six years, the same gain annualizes to $1.2^{1/6}-1\approx3.09\%$. Express the return and the [[hurdle-rate|hurdle rate]] over the same horizon before comparing them.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[every node/.style={font=\normalsize,inner sep=0pt},
  loss/.style={text=red!53!black,font=\normalsize\bfseries},
  gain/.style={text=teal!61!black,font=\normalsize\bfseries}]
  \node[anchor=west] at (0,0) {$V_d=60$};
  \node[font=\small,text=black!72] at (3.75,0) {美元／股};
  \node[anchor=east] at (7.5,0) {$V_u=120$};
  \foreach \x in {0,7.5} \draw[black!40,densely dashed] (\x,-.25) -- (\x,-4.36);
  \foreach \y/\price/\risk/\reward/\ratio in {0/100/40/20/2,-2.36/72/12/48/0.25} {
    \begin{scope}[yshift=\y cm]
      \pgfmathsetmacro{\entry}{(\price-60)/8}
      \fill[red!9] (0,-1.52) rectangle (\entry,-.86);
      \fill[teal!12] (\entry,-1.52) rectangle (7.5,-.86);
      \draw[red!53!black,line width=1pt] (0,-1.52) -- (\entry,-1.52);
      \draw[teal!61!black,line width=1pt] (\entry,-1.52) -- (7.5,-1.52);
      \node at (\entry,-.48) {买入 $P_0=\price$};
      \draw[black!80,line width=.8pt] (\entry,-.83) -- (\entry,-1.57);
      \fill[black!80] (\entry,-.87) -- ++(-.10,.16) -- ++(.20,0) -- cycle;
      \node[loss] at ({\entry/2},-1.19) {损失 \risk};
      \node[gain] at ({(\entry+7.5)/2},-1.19) {盈利 \reward};
      \node at (3.75,-1.96) {$\mathrm{RRR}=\textcolor{red!53!black}{\risk}\,/\,\textcolor{teal!61!black}{\reward}=\ratio$};
    \end{scope}
  }
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[every node/.style={font=\normalsize,inner sep=0pt},
  loss/.style={text=red!53!black,font=\normalsize\bfseries},
  gain/.style={text=teal!61!black,font=\normalsize\bfseries}]
  \node[anchor=west] at (0,0) {$V_d=60$};
  \node[font=\small,text=black!72] at (3.75,0) {USD per share};
  \node[anchor=east] at (7.5,0) {$V_u=120$};
  \foreach \x in {0,7.5} \draw[black!40,densely dashed] (\x,-.25) -- (\x,-4.36);
  \foreach \y/\price/\risk/\reward/\ratio in {0/100/40/20/2,-2.36/72/12/48/0.25} {
    \begin{scope}[yshift=\y cm]
      \pgfmathsetmacro{\entry}{(\price-60)/8}
      \fill[red!9] (0,-1.52) rectangle (\entry,-.86);
      \fill[teal!12] (\entry,-1.52) rectangle (7.5,-.86);
      \draw[red!53!black,line width=1pt] (0,-1.52) -- (\entry,-1.52);
      \draw[teal!61!black,line width=1pt] (\entry,-1.52) -- (7.5,-1.52);
      \node at (\entry,-.48) {Entry $P_0=\price$};
      \draw[black!80,line width=.8pt] (\entry,-.83) -- (\entry,-1.57);
      \fill[black!80] (\entry,-.87) -- ++(-.10,.16) -- ++(.20,0) -- cycle;
      \node[loss] at ({\entry/2},-1.19) {Loss \risk};
      \node[gain] at ({(\entry+7.5)/2},-1.19) {Gain \reward};
      \node at (3.75,-1.96) {$\mathrm{RRR}=\textcolor{red!53!black}{\risk}\,/\,\textcolor{teal!61!black}{\reward}=\ratio$};
    \end{scope}
  }
\end{tikzpicture}
```
