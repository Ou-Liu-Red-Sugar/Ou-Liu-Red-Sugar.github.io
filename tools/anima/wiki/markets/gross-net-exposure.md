+++
order = 26
catalog_order = 558
related = ["market-neutrality", "short-selling", "margin-collateral", "portfolio-beta", "two-layer-portfolio-protection"]
aliases = ["多空敞口", "总敞口", "净敞口", "Gross exposure", "Net exposure"]
keywords = ["股票敞口", "多空仓位", "130/30", "净空头", "净多头", "gross equity exposure", "net equity exposure", "net long", "net short", "delta-adjusted exposure"]
passages = [
  { url = "/zh/notebook/long-short-market-neutral/#nb-p02-exposure", order = 230 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/long-short-market-neutral/"
zh = "NB-P02 · 股票多空与市场中性"
en = "NB-P02 · Long–Short Equity and Market Neutrality"

[[references]]
author = "BlackRock Frontiers Investment Trust plc"
title = "Annual Report and Financial Statements, 30 September 2026"
url = "https://www.blackrock.com/gls-download/literature/annual-report/blackrock-frontiers-investment-trust-plc-annual-report.pdf"
lang = "en"
locators = [{ locator = "p. 37, gross and net exposure as percentages of net assets", page = 39 }, { locator = "p. 132, Gross market exposure and net market exposure", page = 134 }]

[[references]]
author = "US Securities and Exchange Commission"
title = "Net Asset Value"
url = "https://www.investor.gov/introduction-investing/investing-basics/glossary/net-asset-value"
lang = "en"
locators = [{ locator = "Fund net assets and per-share NAV" }]

[[references]]
author = "FINRA"
title = "Rule 4210. Margin Requirements"
url = "https://www.finra.org/rules-guidance/rulebooks/finra-rules/4210"
lang = "en"
locators = [{ locator = "(a)(5), equity in an account" }]

[[references]]
author = "FINRA"
title = "Know What Triggers a Margin Call"
url = "https://www.finra.org/investors/insights/margin-calls"
lang = "en"
locators = [{ locator = "Margin requirements and liquidation of assets" }]

[[references]]
author = "Options Industry Council"
title = "Delta"
url = "https://www.optionseducation.org/advancedconcepts/delta"
lang = "en"
locators = [{ locator = "Long and short options, put delta and the effect of a move in the underlying" }]

[[references]]
author = "Aswath Damodaran"
title = "Picking the Right Projects: Investment Analysis"
url = "https://pages.stern.nyu.edu/~adamodar/pdfiles/cfovhds/inv.pdf"
lang = "en"
locators = [{ locator = "p. 73, Betas are weighted averages", page = 73 }]
+++

# 总敞口与净敞口

周初，两只基金各有 1 亿美元净资产，报告的股票净敞口都是 $+10\%$。甲持有 1,000 万美元的股票，余下的都是现金。乙的股票多头市值却有 1.8 亿美元。它还[[short-selling|卖空]]了一批股票，按周初股价买回来要花 1.7 亿美元。多空相抵，乙也只净做多 1,000 万美元。

如果这些股票全都涨 $1\%$，两只基金从股价变动中赚到的钱一样多。可要是买入的股票都跌了，乙卖空的股票反倒涨了呢？这时乙的多头和空头都会亏钱。要算会亏多少，就得知道两边各持有多大的头寸。

## 定义

::: definition [总敞口] {#def-gross-exposure}
按同一时点、同一币种计量，记股票多头市值为 $L\ge 0$，股票空头市值的绝对值为 $S\ge 0$，组合[[net-asset-value|净资产]]为 $V>0$。组合的股票**总敞口**（gross exposure）为
$$
G=\frac{L+S}{V}.
$$

净资产等于总资产减去总负债。现金计入资产，融资借款和按市价计量的还券义务计入负债。现金和融资借款都不计入股票持仓。
:::

::: definition [净敞口] {#def-net-exposure}
按同一时点、同一币种计量，记股票多头市值为 $L\ge 0$，股票空头市值的绝对值为 $S\ge 0$，组合净资产为 $V>0$。组合的股票**净敞口**（net exposure）为
$$
E=\frac{L-S}{V}.
$$

现金和融资借款不计入 $L$ 或 $S$。计算净资产时，现金计入资产，借款和按市价计量的还券义务计入负债。

$E>0$ 表示净做多，$E<0$ 表示净做空。$E=0$ 时，多空市值相等。
:::

## 例子

**同样的净敞口，不同的持仓.**

周初，甲只做多股票，总敞口和净敞口都是 $10\%$。乙同时持有多头和空头。以下算式的金额以 M 美元计，1 M 美元等于 100 万美元。乙的现金（含受限现金）扣除融资借款后，净额为 90 M 美元。乙的净资产和两项敞口分别为
$$
\begin{aligned}
V&=90+180-170=100,\\
G&=\frac{180+170}{100}=350\%,\\
E&=\frac{180-170}{100}=10\%.
\end{aligned}
$$

假设这一周两只基金都没有买卖股票，也没有投资者申购或赎回基金份额。乙的融资安排允许它维持原仓位。暂不计利息、股息、借券费和其他费用。

记多头股票和卖空股票这一周的涨跌幅分别为 $r_L$ 和 $r_S$，各组都按组内每只股票的周初市值加权。这里的 $r_S$ 衡量卖空的股票本身的涨跌。股价上涨时，基金要多花钱才能买回这些股票，所以空头一项取负号。用周初的 $L$、$S$ 和 $V$ 计算，组合的周收益率为
$$
R=\frac{L}{V}r_L-\frac{S}{V}r_S.
$$

若所有股票都涨 $1\%$，乙的多头赚 180 万美元，空头亏 170 万美元。相抵后赚 10 万美元，和甲一样。一般地，两组股票的收益率同为 $r$ 时，净敞口决定了股价变动对组合的影响。
$$
R=\frac{L-S}{V}r=Er.
$$

若买入的股票跌了，卖空的股票却涨了同样的幅度，两边就都亏钱。设 $r_L=-u$、$r_S=u$，其中 $u>0$。此时每 1 美元的头寸都亏 $u$ 美元，亏损占净资产的比例取决于总敞口。
$$
R=-\frac{L+S}{V}u=-Gu.
$$

两组股票的涨跌幅也可能不同。假设这一周甲乙买入的股票都跌了 $8\%$，乙卖空的股票却涨了 $12\%$。若按周末股价回补同样的股数，乙要比按周初股价多花 20.4 M 美元。乙的多头还亏了 14.4 M 美元。两只基金的周收益率分别为
$$
\begin{aligned}
R_{\text{甲}}&=0.1\times(-8\%)=-0.8\%,\\
R_{\text{乙}}&=1.8\times(-8\%)-1.7\times12\%\\
&=-34.8\%.
\end{aligned}
$$

## 性质

**从净多头到净空头.**

这一周，乙没有买卖过一股股票。到了周末，现金扣除融资借款后的净额仍为 90 M 美元，但买入的股票市值下降了，买回卖空股票的成本却上升了。以 M 美元计，乙的多头市值、空头市值和净资产在周末分别为
$$
\begin{aligned}
L_1&=180(1-0.08)=165.6,\\
S_1&=170(1+0.12)=190.4,\\
V_1&=90+165.6-190.4=65.2.
\end{aligned}
$$

![周初多头市值比空头多 1,000 万美元，周末空头市值反过来比多头多 2,480 万美元。同期净资产从 1 亿美元降至 6,520 万美元。](#fig-drift)
*图中三组横条共用同一金额刻度。空头市值取绝对值，因此空头一栏的横条越长，买回这些股票要花的钱就越多。*

周末，乙的空头市值已经超过多头市值，净敞口变为负数。按周末的净资产计算，
$$
\begin{aligned}
E_1&=\frac{165.6-190.4}{65.2}\approx-38.0\%,\\
G_1&=\frac{165.6+190.4}{65.2}\approx546.0\%.
\end{aligned}
$$

多空市值之和只从 350 M 美元增至 356 M 美元，总敞口却从 $350\%$ 升到约 $546\%$。这主要是因为多空两边同时亏损，作分母的净资产减少了三成多。实际交易中，若账户不再满足[[margin-collateral|保证金]]要求，基金可能在周末前就得补款或减仓。

**总敞口与净敞口的绝对值.** 多空相抵时，较小的一边全部抵消，较大的一边也减去同样的金额。因此
$$
G-|E|=\frac{2\min(L,S)}{V}.
$$

只做多的基金即使借钱买股，仍有 $G=E$。只做空时，$G=-E$。如果两边都有持仓，总敞口就大于净敞口的绝对值。

例如，采用 130/30 策略的基金，多头和空头市值分别为净资产的 $130\%$ 和 $30\%$。它的净敞口为 $100\%$，和只用自有资金全仓买股的基金一样。两只基金的总敞口却分别为 $160\%$ 和 $100\%$。

## 关联

**净敞口与市场敏感度.**

大盘涨 $1\%$，两组股票也都会涨 $1\%$ 吗？可以用 [[portfolio-beta|Beta 系数]]衡量股票对市场涨跌的敏感度。先用同一市场基准估计每只股票的 Beta，再按同一估值日的市值在各组内加权，得到多头股票的 $\beta_L$ 和卖空股票的 $\beta_S$。

和前面的 $r_S$ 一样，$\beta_S$ 也指卖空的股票本身。空头的方向已由下式中的减号体现。若其余资产和负债的 Beta 为零，按当日持仓估算的组合 Beta 为
$$
\beta_p=\frac{L}{V}\beta_L-\frac{S}{V}\beta_S.
$$

即使多空市值相等，只要两组股票的 Beta 不同，组合仍会受大盘涨跌的影响。要做到[[market-neutrality|市场中性]]，还得看两边对市场的敏感度能否相互抵消。

## 补充

### 期权头寸的 Delta 折算

买入[[put-option|看跌期权]]，持有的是期权多头。可是股价上涨时，看跌期权通常会贬值。若按股价小幅变动时的损益衡量，这笔头寸更像股票空头。

设期权持仓为 $n$ 张，多头取正，空头取负。每张对应 $m$ 股，标的股价为 $P$，每股期权价格对股价的 [[option-greeks|Delta]] 为 $\Delta$。如果股价小幅变动，其他定价条件不变，这笔期权头寸的损益近似等于持有 $nm\Delta$ 股股票的损益。折算成股票敞口，金额为
$$
X=nmP\Delta.
$$

例如，买入两张看跌期权，每张对应 100 股。股价为 50 美元，Delta 为 $-0.4$ 时，这笔头寸相当于卖空 80 股，折算后的敞口为 $-4{,}000$ 美元。股价若立即上涨 $1\%$，两张期权合计约亏 40 美元。

本例逐项折算，不在不同合约之间抵销。若 $X>0$，把 $X$ 加到多头市值 $L$ 上。若 $X<0$，把 $-X$ 加到空头市值 $S$ 上。用调整后的 $L$ 和 $S$ 计算总敞口和净敞口时，净资产 $V$ 中的期权仍按其本身的市值计量。股价变化后，Delta 也可能改变，需要按新值重算敞口。

# gross and net exposure

At the start of the week, two funds each have USD 100 million in net assets and report net equity exposure of $+10\%$. Fund A owns USD 10 million in stocks and holds the rest in cash. Fund B owns USD 180 million in stocks. At that point it would cost USD 170 million to buy back the shares Fund B has [[short-selling|sold short]]. That leaves Fund B net long USD 10 million, just like Fund A.

If every stock goes up $1\%$, the funds gain the same amount. But what if the stocks they own fall while the stocks Fund B sold short rise? Fund B loses money on both sides. The size of the loss depends on how much it holds on each side.

## Definition

::: definition [Gross exposure] {#def-gross-exposure}
Using the same valuation date and currency for all amounts, let $L\ge 0$ be the market value of the stocks held long, $S\ge 0$ the absolute market value of the stocks sold short and $V>0$ the portfolio’s total [[net-asset-value|net asset value]] (NAV). The portfolio’s **gross exposure** to stocks is
$$
G=\frac{L+S}{V}.
$$

Net assets equal total assets less total liabilities. Cash is an asset. Borrowings and the obligation to return borrowed shares, valued at current market prices, are liabilities. Cash and borrowings are excluded from stock positions.
:::

::: definition [Net exposure] {#def-net-exposure}
Using the same valuation date and currency for all amounts, let $L\ge 0$ be the market value of the stocks held long, $S\ge 0$ the absolute market value of the stocks sold short and $V>0$ the portfolio’s total net asset value (NAV). The portfolio’s **net exposure** to stocks is
$$
E=\frac{L-S}{V}.
$$

Neither $L$ nor $S$ includes cash or borrowings. In calculating NAV, cash counts as an asset. Borrowings and the obligation to return borrowed shares, valued at current market prices, count as liabilities.

A portfolio is net long if $E>0$ and net short if $E<0$. If $E=0$, longs and shorts have equal market values.
:::

## Examples

**Same net exposure, different positions.**

Fund A has no short positions, so both measures equal $10\%$ at the start of the week. Fund B has both long and short positions. Its cash balance, including restricted cash, exceeds its borrowings by USD 90 million. With amounts in millions of US dollars, Fund B’s NAV and exposures are
$$
\begin{aligned}
V&=90+180-170=100,\\
G&=\frac{180+170}{100}=350\%,\\
E&=\frac{180-170}{100}=10\%.
\end{aligned}
$$

Assume neither fund trades during the week and there are no subscriptions or redemptions. Fund B has enough financing to maintain its positions. Ignore interest, dividends, borrow fees and other costs.

Let $r_L$ and $r_S$ be the weekly price returns on the stocks held long and the stocks sold short, respectively. Within each group, weight the stocks by their market values at the start of the week. A positive $r_S$ means the shares would cost more to buy back, so the short position contributes a loss. Using the opening values of $L$, $S$ and $V$, the weekly portfolio return is
$$
R=\frac{L}{V}r_L-\frac{S}{V}r_S.
$$

If every stock rises $1\%$, Fund B gains USD 1.8 million on its longs and loses USD 1.7 million on its shorts. Its gain of USD 100,000 matches Fund A’s. More generally, when both groups earn the same return $r$, net exposure determines the effect on the portfolio.
$$
R=\frac{L-S}{V}r=Er.
$$

Now suppose the stocks held long fall and the stocks sold short rise by the same fraction $u>0$. With $r_L=-u$ and $r_S=u$, each dollar of exposure on either side loses $u$ dollars. The loss as a fraction of NAV now depends on gross exposure.
$$
R=-\frac{L+S}{V}u=-Gu.
$$

The moves can also differ in size. Suppose the stocks held long by both funds fall $8\%$ and the stocks sold short by Fund B rise $12\%$. Buying back the same number of shares would cost Fund B USD 20.4 million more at the end of the week than at the start. Fund B also loses USD 14.4 million on its long positions. The weekly returns are
$$
\begin{aligned}
R_A&=0.1\times(-8\%)=-0.8\%,\\
R_B&=1.8\times(-8\%)-1.7\times12\%\\
&=-34.8\%.
\end{aligned}
$$

## Properties

**From net long to net short.**

Fund B has not traded a single share. At the end of the week, cash less borrowings still comes to USD 90 million. The stocks it owns are worth less, and the shares it owes would cost more to buy back. In millions of US dollars, the new position values and NAV are
$$
\begin{aligned}
L_1&=180(1-0.08)=165.6,\\
S_1&=170(1+0.12)=190.4,\\
V_1&=90+165.6-190.4=65.2.
\end{aligned}
$$

![Fund B starts the week net long USD 10 million and ends it net short USD 24.8 million. Net assets fall from USD 100 million to USD 65.2 million.](#fig-drift)
*All three pairs of bars use the same dollar scale. Short positions are shown in absolute terms, so a longer bar for the shorts means the shares would cost more to buy back.*

The shorts now exceed the longs in market value, so net exposure has turned negative. Using the closing NAV for both measures gives
$$
\begin{aligned}
E_1&=\frac{165.6-190.4}{65.2}\approx-38.0\%,\\
G_1&=\frac{165.6+190.4}{65.2}\approx546.0\%.
\end{aligned}
$$

The combined market value of the long and short positions has increased by just USD 6 million, from USD 350 million to USD 356 million. Gross exposure has risen from $350\%$ to about $546\%$, largely because losses on both sides have reduced NAV by more than a third. In practice, a fund that falls short of [[margin-collateral|margin]] requirements may have to post more collateral or cut positions before the end of the week.

**Gross and absolute net exposure.** Netting the two sides removes the smaller position and an equal amount from the larger one. Hence
$$
G-|E|=\frac{2\min(L,S)}{V}.
$$

A long-only fund has $G=E$ even if it borrows to buy stock. A portfolio with only short positions has $G=-E$. When a fund holds both long and short positions, gross exposure exceeds the absolute value of net exposure.

For example, a 130/30 fund has long and short positions worth $130\%$ and $30\%$ of net assets, respectively. It has the same $100\%$ net exposure as a fully invested, unlevered long-only fund. Gross exposure is $160\%$ for the 130/30 fund and $100\%$ for the long-only fund.

## Connections

**Net exposure and market sensitivity.**

If the market rises $1\%$, will both groups of stocks also rise $1\%$? To estimate their sensitivity to market movements, measure each stock’s [[portfolio-beta|beta]] against the same benchmark. Within each group, weight those betas by the stocks’ market values on the same valuation date. Denote the resulting betas by $\beta_L$ for the stocks held long and $\beta_S$ for the stocks sold short.

Like $r_S$, $\beta_S$ refers to the underlying stocks. The minus sign in the formula accounts for the short position. If all other assets and liabilities have zero beta, the portfolio beta at current market values is
$$
\beta_p=\frac{L}{V}\beta_L-\frac{S}{V}\beta_S.
$$

Even when the two sides have equal market values, differences in their betas leave the portfolio sensitive to market movements. [[market-neutrality|Market neutrality]] requires the two sides’ market sensitivities to offset each other.

## Supplements

### Delta-adjusted option exposure

Buying a [[put-option|put option]] gives you a long position in the option. Yet the put usually loses value when the stock rises. For small stock price changes, its effect on profit resembles that of a short position in the stock.

Let $n$ be the number of contracts held, positive for a long position and negative for a short position. Each contract covers $m$ shares. Let $P$ be the stock price and $\Delta$ the option’s [[option-greeks|delta]] per share. For a small move in the stock price with other inputs fixed, the position has approximately the same gain or loss as a holding of $nm\Delta$ shares. Its dollar exposure is
$$
X=nmP\Delta.
$$

Suppose you buy two puts, each covering 100 shares. At a stock price of USD 50 and a delta of $-0.4$ per share, the position behaves locally like a short position in 80 shares. Its dollar exposure is USD $-4{,}000$. An immediate $1\%$ rise in the stock price would produce a loss of about USD 40 across the two contracts.

In this example, calculate each position’s exposure separately without netting across contracts. Add $X$ to $L$ if $X>0$, or add $-X$ to $S$ if $X<0$. Use the adjusted values of $L$ and $S$ to calculate gross and net exposure. NAV still reflects the market value of the options themselves. Delta can change as the stock moves, so recalculate exposure at the new price.

# 图源 / Figure sources

```tikz fig-drift zh
\begin{tikzpicture}[every node/.style={font=\normalsize,inner sep=0pt},line cap=round]
\definecolor{early}{HTML}{465C7C}
\definecolor{late}{HTML}{126354}
\node[anchor=west] at (-1.44,5.12){乙基金（M 美元）};
\fill[early] (2.5,5.01) rectangle (2.75,5.24);
\node[anchor=west] at (2.87,5.12){周初};
\fill[late] (4.22,5.01) rectangle (4.47,5.24);
\node[anchor=west] at (4.59,5.12){周末};
\foreach \y/\startval/\endval in {3.96/180/165.6,2.25/170/190.4,.54/100/65.2}{
\fill[early] (0,\y+.05) rectangle ({.03*\startval},\y+.69);
\fill[late] (0,\y-.69) rectangle ({.03*\endval},\y-.05);
\node[anchor=east,text=white,font=\large] at ({.03*\startval-.11},\y+.37){$\startval$};
\node[anchor=east,text=white,font=\large] at ({.03*\endval-.11},\y-.37){$\endval$};
}
\draw[black!40] (0,-.15) -- (0,4.65);
\node[anchor=east] at (-.2,3.96){多头};
\node[anchor=east] at (-.2,2.25){空头};
\node[anchor=east] at (-.2,.54){净资产};
\end{tikzpicture}
```

```tikz fig-drift en
\begin{tikzpicture}[every node/.style={font=\normalsize,inner sep=0pt},line cap=round]
\definecolor{early}{HTML}{465C7C}
\definecolor{late}{HTML}{126354}
\node[anchor=west] at (-1.44,5.12){Fund B (USD millions)};
\fill[early] (2.5,5.01) rectangle (2.75,5.24);
\node[anchor=west] at (2.87,5.12){Start};
\fill[late] (4.22,5.01) rectangle (4.47,5.24);
\node[anchor=west] at (4.59,5.12){End};
\foreach \y/\startval/\endval in {3.96/180/165.6,2.25/170/190.4,.54/100/65.2}{
\fill[early] (0,\y+.05) rectangle ({.03*\startval},\y+.69);
\fill[late] (0,\y-.69) rectangle ({.03*\endval},\y-.05);
\node[anchor=east,text=white,font=\large] at ({.03*\startval-.11},\y+.37){$\startval$};
\node[anchor=east,text=white,font=\large] at ({.03*\endval-.11},\y-.37){$\endval$};
}
\draw[black!40] (0,-.15) -- (0,4.65);
\node[anchor=east] at (-.2,3.96){Longs};
\node[anchor=east] at (-.2,2.25){Shorts};
\node[anchor=east] at (-.2,.54){NAV};
\end{tikzpicture}
```
