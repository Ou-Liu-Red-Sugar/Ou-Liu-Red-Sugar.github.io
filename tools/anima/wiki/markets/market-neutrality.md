+++
order = 27
catalog_order = 559
related = ["portfolio-beta", "gross-net-exposure", "hedging", "short-selling", "diversification"]
aliases = ["市场中性策略", "Market neutral", "美元中性", "Dollar neutrality", "Beta 中性", "Beta neutrality"]
keywords = ["金额中性", "市值中性", "贝塔中性", "股票市场中性", "多空中性", "equity market neutral", "dollar-neutral", "beta-neutral", "market-neutral strategy"]
passages = [
  { url = "/zh/notebook/long-short-market-neutral/#nb-p02-neutrality", order = 231 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/long-short-market-neutral/"
zh = "NB-P02 · 股票多空与市场中性"
en = "NB-P02 · Long–Short Equity and Market Neutrality"

[[references]]
author = "AIMA Canada"
title = "Equity Market-Neutral Strategy"
url = "https://aima.org/static/bf985c5a-7bc5-471c-bc2549c71ec504ae/AIMA-Canada-Strategy-Paper-Equity-Market-Neutral-2006.pdf"
lang = "en"
locators = [{ locator = "What is Equity Market-Neutral?", page = 1 }, { locator = "Unintended Beta Mismatch and Unintended Factor Mismatch", page = 6 }]

[[references]]
author = "David Nathaniel Esch"
title = "Applications and Extensions of Three Statistical Models"
url = "https://hea-www.harvard.edu/astrostat/etc/esch.pdf"
lang = "en"
locators = [{ locator = "§19, p. 48, Estimating Beta for Stock Returns", page = 54 }]

[[references]]
author = "Aswath Damodaran"
title = "Picking the Right Projects: Investment Analysis"
url = "https://pages.stern.nyu.edu/~adamodar/pdfiles/cfovhds/inv.pdf"
lang = "en"
locators = [{ locator = "p. 73, Betas are weighted averages", page = 73 }]

[[references]]
author = "CME Group"
title = "Understanding Stock Index Futures"
url = "https://www.cmegroup.com/education/files/understanding-stock-index-futures.pdf"
lang = "en"
locators = [{ locator = "Beta Adjustment Strategies, hedge ratio and contract notional", page = 11 }]

[[references]]
author = "Interactive Brokers"
title = "What is the difference between USD Debit Interest and USD Net Short Stock Interest?"
url = "https://www.interactivebrokers.com/support/faq/content/difference-between-usd-debit-interest-41559475"
lang = "en"
locators = [{ locator = "Short Sale Collateral and Net Short Stock Interest" }]

[[references]]
author = "Amir E. Khandani and Andrew W. Lo"
title = "What Happened to the Quants in August 2007? Evidence from Factors and Transactions Data (October 23, 2008)"
url = "https://web.mit.edu/~alo/www/Papers/august07b_2.pdf"
lang = "en"
locators = [{ locator = "p. 1, August 6–9", page = 3 }, { locator = "p. 32, intraday simulation of a market-making strategy", page = 34 }, { locator = "p. 41, the reversal and possible withdrawal of liquidity", page = 43 }, { locator = "p. 45, Conclusions", page = 47 }]
+++

# 市场中性

一只基金买入 1 亿美元的股票，同时[[short-selling|卖空]]等值的另一批股票。多空两边的市值恰好相抵。大盘涨跌时，两边的盈亏也能相抵吗？

如果买入的股票对大盘更敏感，大盘下跌时，空头赚的钱就可能补不上多头的亏损。市场中性策略力求把组合对大盘涨跌的敏感度降到接近零，让盈亏主要取决于选了哪些股票。

## 定义

::: definition [市场中性] {#def-market-neutrality}
在股票多空策略中，**市场中性**（market neutrality）指组合收益对选定市场基准的涨跌不敏感。本文以给定收益周期内的线性敏感度为准，策略的目标是让组合相对于该基准的 [[portfolio-beta|Beta 系数]]接近零。
:::

::: definition [美元中性] {#def-dollar-neutral}
在同一时点，用美元计量股票多头市值 $L$ 和股票空头市值的绝对值 $S$。若
$$
L-S=0,
$$
就称这组股票持仓满足**美元中性**（dollar neutrality）。这里比较的是股票市值，不涉及汇率对冲。
:::

::: definition [Beta 中性] {#def-beta-neutral}
选定市场基准 $m$ 和收益周期。记组合与基准的简单总收益率分别为 $R_p$ 和 $R_m$，同期无风险收益率为 $r_f$。组合与基准的超额收益率分别为
$$
X_p=R_p-r_f,\qquad X_m=R_m-r_f.
$$

设 $X_p$ 和 $X_m$ 的二阶矩有限，且 $\operatorname{Var}(X_m)>0$。在带截距的线性回归中，若 $X_p$ 对 $X_m$ 的回归斜率满足
$$
\beta_{p,m}=\frac{\operatorname{Cov}(X_p,X_m)}
{\operatorname{Var}(X_m)}=0,
$$
则称组合相对于基准 $m$ 满足 **Beta 中性**（beta neutrality）。
:::

## 例子

**保留或回补股票空头.**

假设开头那只基金的净资产也是 1 亿美元。以 S&P 500 全收益指数为基准，用过去一年的日超额收益率估计，买入和卖空的两组股票的 Beta 分别为 1.5 和 0.6。这里的 0.6 衡量卖空的股票本身对大盘的敏感度，空头的方向由持仓权重的负号表示。

假设现金按无风险利率计息，暂不计费用。多空两边的市值都等于期初净资产，持仓权重分别是 $+1$ 和 $-1$。这只基金的股票[[gross-net-exposure|净敞口]]为零，组合的估计 Beta 却为
$$
\widehat\beta=1\times1.5-1\times0.6=0.9.
$$
若某天市场超额收益率为 $-10\%$，模型中市场这一项对组合当日收益率的贡献就是负 9 个百分点。

为[[hedging|对冲]]这部分风险，基金经理可以卖出 S&P 500 [[futures-contract|股指期货]]。原有的股票空头可以保留，也可以先回补。两种情况下，各需要多大规模的期货空头？

记基金净资产为 $V$，期货空头名义金额的绝对值为 $H>0$。把期货多头的每日损益折算到每 1 美元名义金额上，假设这一损益相对于市场超额收益率的 Beta 为 1。卖出名义金额为 $H$ 的期货，就能把组合的估计 Beta 降低 $H/V$。暂不考虑合约张数取整和保证金限制。

![股票多头贡献的 Beta 为正 1.5。保留股票空头时，股票和期货分别抵消 0.6 和 0.9。回补后，期货独自抵消 1.5。](#fig-offsets)
*横条长度表示各项对组合 Beta 贡献的绝对值。两种方案都能把估计 Beta 调到零。*

若保留股票空头，期货只需抵消剩下的 0.9。若按现价回补全部股票空头，现金和还券义务等额减少，基金净资产不变。这时期货要独自对冲股票多头的市场风险。两种方案所需的期货空头名义金额分别为
$$
\begin{aligned}
H_1&=0.9V=9{,}000\ \text{万美元},\\
H_2&=1.5V=1.5\ \text{亿美元}.
\end{aligned}
$$
这两笔金额表示合约规模。开仓时实际要交多少[[margin-collateral|保证金]]，还要看合约和经纪商的要求。

## 性质

**对冲后的风险.**

基金经理用过去一年的数据把估计 Beta 调到了零。此后，股价变动会改变各项持仓的权重，股票对大盘的敏感度也可能改变。用接下来一年的实际收益率重新估计，组合的 Beta 便可能偏离零。

即使大盘当天持平，两种方案的盈亏也可能相差很大。假设基金原先做多软件股，卖空银行股。若软件股下跌、银行股上涨，保留股票空头的基金在这两组股票上都会亏钱。先回补的基金仍会因软件股下跌而亏损，但不再直接承受银行股空头的损失。银行股上涨仍可能影响股指期货的价格。

两种方案的持仓成本也不同。保留股票空头时，基金还要考虑借券费。

## 关联

**2007 年 8 月的股票多空组合.**

多家基金持有相似的头寸时，一家基金减仓，可能使其他基金在多空两边同时遭受损失。卖出多头股票可能压低其他基金所持股票的价格，买回卖空的股票又可能抬高其他基金的回补成本。在同样的价格变动下，即使组合的市场 Beta 接近零，按原比例扩大多空头寸、提高[[gross-net-exposure|总敞口]]也会放大这两笔亏损。

2007 年 8 月 6 日至 9 日，多家量化股票多空基金遭受重创。Khandani 和 Lo 模拟了按不同因子选股的多空组合，又用逐笔交易数据模拟日内均值回归策略，把这种策略的收益当作做市收益的近似值。作者据此推测，一些基金集中减仓时，做市商可能也减少了用来承接这些交易的资金。模拟结果为这种解释提供了间接证据。

## 补充

### 单期收益与融资成本

回到卖出期货前的股票组合。只看一个交易日，假设日内不调仓，也没有外部资金进出。记股票 $i$ 的期初市值占期初净资产的比例为 $w_i$，多头取正，空头取负。现金（含受限现金）扣除融资借款后的净额占期初净资产的比例为
$$
w_c=1-\sum_i w_i.
$$

若这笔净额按当日无风险收益率 $r_f$ 计息，利息对组合收益率的贡献就是 $w_cr_f$。实际收到的利息扣除融资利息后，占期初净资产的比例记为 $j$。当天的借券费和交易费用合计占期初净资产的比例记为 $f$。与按无风险收益率计息的情形相比，净成本占期初净资产的比例为
$$
c=f+w_cr_f-j.
$$
有些券商在对账单上合并列示卖空担保金利息和借券费。如果计算 $j$ 时已采用这一净额，就从 $f$ 中剔除同一笔借券费。其余现金利息和融资利息仍计入 $j$。

记股票 $i$ 当天的简单总收益率为 $R_i$，超额收益率为 $X_i=R_i-r_f$。卖空者须补付相应股息，所以空头同样用股票的总收益率计算。股息和股息补偿已在持仓收益中体现，不再计入利息。组合当日的收益率和超额收益率分别为
$$
\begin{aligned}
R_p&=\sum_i w_iR_i+w_cr_f-c,\\
X_p&=\sum_i w_i X_i-c.
\end{aligned}
$$

用同一基准的日超额收益率 $X_m$ 作解释变量，对每只股票的日超额收益率作带截距的最小二乘回归。记截距为 $\alpha_i$，斜率为 $\beta_i$，残差为 $\varepsilon_i$，则
$$
X_i=\alpha_i+\beta_iX_m+\varepsilon_i.
$$
代入组合的超额收益率公式，得到
$$
\begin{aligned}
X_p={}&\Big(\sum_iw_i\beta_i\Big)X_m\\
 &+\sum_iw_i(\alpha_i+\varepsilon_i)-c.
\end{aligned}
$$
固定期初权重时，扣除净成本前的组合 Beta 为 $\sum_iw_i\beta_i$。各股的回归残差与 $X_m$ 的协方差为零。若净成本 $c$ 的二阶矩也有限，且 $\operatorname{Var}(X_m)>0$，分别求上式两边与 $X_m$ 的协方差，再除以 $X_m$ 的方差，就得到扣除净成本后的组合 Beta
$$
\begin{aligned}
\beta_{\mathrm{net}}
&=\sum_i w_i\beta_i\\
&\quad-\frac{\operatorname{Cov}(c,X_m)}
{\operatorname{Var}(X_m)}.
\end{aligned}
$$
例如，每天按期初净资产的固定比例收取一笔费用，扣费会降低收益率，但不改变 Beta。一般地，只要 $c$ 与 $X_m$ 的协方差为零，扣费前后的 Beta 就相同。若这项协方差不为零，即使扣费前的 Beta 为零，扣费后也会偏离零。

# market neutrality

A fund buys USD 100 million worth of stocks and [[short-selling|sells short]] an equal amount of other stocks. The market values match. Will the gains on one side offset the losses on the other when the market moves?

If the stocks the fund owns are more sensitive to the market than the stocks it has sold short, a market decline may produce larger losses on the longs than gains on the shorts. A market-neutral strategy aims to reduce the portfolio’s sensitivity to market movements to nearly zero so that stock selection drives most of the fund’s return.

## Definition

::: definition [Market neutrality] {#def-market-neutrality}
In long–short equity investing, **market neutrality** is the goal of minimizing the portfolio’s directional exposure to a chosen market benchmark. Here we measure that exposure by the linear sensitivity of portfolio returns to the benchmark over a specified return interval. The strategy targets a [[portfolio-beta|portfolio beta]] close to zero.
:::

::: definition [Dollar neutrality] {#def-dollar-neutral}
Let $L$ and $S$ be the market values of the long and short stock positions, both measured as nonnegative amounts in dollars at the same time. The stock positions are **dollar neutral** if
$$
L-S=0.
$$
Dollar neutrality concerns the market value of the stock positions. It does not imply that the fund has hedged its currency risk.
:::

::: definition [Beta neutrality] {#def-beta-neutral}
Fix a market benchmark $m$ and a return interval. Let $R_p$ and $R_m$ denote the simple total returns on the portfolio and the benchmark, and let $r_f$ be the risk-free return over the same interval. Define the excess returns
$$
X_p=R_p-r_f,\qquad X_m=R_m-r_f.
$$

Assume both excess returns have finite second moments and $\operatorname{Var}(X_m)>0$. In a linear regression of $X_p$ on $X_m$ with an intercept, the portfolio is **beta neutral** with respect to $m$ if the slope satisfies
$$
\beta_{p,m}=\frac{\operatorname{Cov}(X_p,X_m)}
{\operatorname{Var}(X_m)}=0.
$$
:::

## Examples

**Keeping or covering the short stock positions.**

Suppose the fund in the opening example has USD 100 million in net assets. Using daily excess returns over the past year and the S&P 500 Total Return Index as the benchmark, the manager estimates betas of 1.5 for the stocks held long and 0.6 for the stocks sold short. The 0.6 measures the sensitivity of the stocks themselves. The negative portfolio weight accounts for the short position.

Assume cash earns the risk-free rate and ignore costs for now. Each side has a market value equal to the fund’s initial net assets, so the portfolio weights are $+1$ and $-1$. The stock positions give the fund zero [[gross-net-exposure|net exposure]], yet its estimated beta is
$$
\widehat\beta=1\times1.5-1\times0.6=0.9.
$$
If the market’s excess return on a given day is $-10\%$, the market component of the fund’s return that day is minus nine percentage points.

The manager can [[hedging|hedge]] this exposure with [[futures-contract|stock index futures]] on the S&P 500. How large a short futures position would the fund need if it kept its stock shorts? What if it covered them first?

Let $V$ be the fund’s net assets and $H>0$ the absolute notional value of the short futures position. Assume that the daily gain or loss on a long futures position, expressed per dollar of notional, has a beta of one against the market’s excess return. Selling futures with notional value $H$ then reduces the fund’s estimated beta by $H/V$. For now, ignore margin constraints and the need to trade whole contracts.

![Long stocks contribute positive 1.5 to beta. With the stock shorts in place, stocks and futures offset 0.6 and 0.9 respectively. After the fund covers the stock shorts, futures offset the entire 1.5.](#fig-offsets)
*Bar lengths show the absolute contributions to portfolio beta. Both hedges reduce estimated beta to zero.*

With the stock shorts in place, the futures need to offset only the remaining 0.9. Covering all the stock shorts at current prices reduces cash and the liability to return the shares by equal amounts, leaving net assets unchanged. The futures must then hedge the full market exposure of the long stocks. In millions of US dollars, the required short futures notionals for the two hedges are
$$
\begin{aligned}
H_1&=0.9\times100=90,\\
H_2&=1.5\times100=150.
\end{aligned}
$$
These amounts measure the size of each futures position. The [[margin-collateral|margin]] required to open it depends on the contract and the broker’s requirements.

## Properties

**Risk after hedging.**

The manager has set estimated beta to zero using the past year’s returns. Over the next year, price movements can change the portfolio weights, and the stocks themselves may become more or less sensitive to the market. An estimate based on that year’s returns can therefore differ from zero.

Even on a day when the market is flat, the two hedges can produce very different results. Suppose the fund initially owns software stocks and has sold bank stocks short. If software stocks then fall and bank stocks rise, keeping the shorts means losing on both groups of stocks. Covering them first leaves the fund with a loss on the software stocks but no direct loss on the bank-stock shorts. A rally in bank stocks can still affect the price of the index futures.

The two hedges also differ in cost. Keeping the stock shorts means the fund must allow for stock borrow fees.

## Connections

**Long–short equity portfolios in August 2007.**

When several funds hold similar positions, one fund’s decision to unwind can hurt the others on both sides. Selling stocks it owns can push down the value of other funds’ long positions. Buying back stocks it sold short can make it more expensive for the others to cover. For the same price moves, increasing [[gross-net-exposure|gross exposure]] by scaling up both sides proportionally magnifies both losses, even if market beta remains low.

Several quantitative long–short equity funds suffered sharp losses from August 6 to 9, 2007. Khandani and Lo simulated long–short portfolios based on different stock selection factors. They used transaction data to simulate an intraday mean-reversion strategy and took its returns as a proxy for market-making profits. Their results provide indirect evidence that some funds were unwinding similar positions just as market makers may have reduced the capital they committed to absorbing those trades.

## Supplements

### One-period returns and financing costs

Consider the stock portfolio before the manager adds futures. Focus on a single trading day with no rebalancing or external cash flows. Let $w_i$ be the market value of the position in stock $i$ at the start of the day divided by initial net assets, positive for a long and negative for a short. The weight of cash, including restricted cash, net of borrowings is
$$
w_c=1-\sum_i w_i.
$$

If the net cash balance earned the daily risk-free rate $r_f$, it would contribute $w_cr_f$ to the portfolio return. Let $j$ denote interest received less interest paid on borrowings and $f$ the sum of stock borrow fees and trading costs for the day. Express both as fractions of initial net assets. The net cost relative to funding at the risk-free rate is
$$
c=f+w_cr_f-j.
$$
Some brokers report interest on short sale collateral net of stock borrow fees. If $j$ includes that net amount, exclude the same fees from $f$. Include any remaining interest on cash and borrowing in $j$.

Let $R_i$ be the simple total return on stock $i$ for the day and $X_i=R_i-r_f$ its excess return. Total returns also apply to stocks sold short because the short seller owes the lender the equivalent of any dividends. Neither dividends nor payments in lieu of dividends enter $j$. The daily portfolio return and excess return are
$$
\begin{aligned}
R_p&=\sum_i w_iR_i+w_cr_f-c,\\
X_p&=\sum_i w_i X_i-c.
\end{aligned}
$$

Regress each stock’s daily excess return on the same benchmark’s daily excess return $X_m$ by least squares, including an intercept. Let $\alpha_i$ denote the intercept, $\beta_i$ the slope and $\varepsilon_i$ the residual. Then
$$
X_i=\alpha_i+\beta_iX_m+\varepsilon_i.
$$
Substituting into the equation for portfolio excess return gives
$$
\begin{aligned}
X_p={}&\Big(\sum_iw_i\beta_i\Big)X_m\\
 &+\sum_iw_i(\alpha_i+\varepsilon_i)-c.
\end{aligned}
$$
For fixed initial weights, $\sum_iw_i\beta_i$ is the portfolio beta before net costs. Each regression residual has zero covariance with $X_m$. Assume that $c$ also has a finite second moment and that $\operatorname{Var}(X_m)>0$. Taking the covariance of both sides with $X_m$ and dividing by its variance gives the portfolio beta after net costs,
$$
\begin{aligned}
\beta_{\mathrm{net}}
&=\sum_i w_i\beta_i\\
&\quad-\frac{\operatorname{Cov}(c,X_m)}
{\operatorname{Var}(X_m)}.
\end{aligned}
$$
A fixed charge stated as a fraction of initial net assets reduces the return without affecting beta. More generally, beta is unchanged if $c$ and $X_m$ have zero covariance. If that covariance is nonzero, a portfolio with zero beta before costs has nonzero beta after costs.

# 图源 / Figure sources

```tikz fig-offsets zh
\begin{tikzpicture}[every node/.style={font=\normalsize,inner sep=0pt},line cap=round]
\definecolor{longpos}{HTML}{1E655F}
\definecolor{shares}{HTML}{485D7D}
\definecolor{futs}{HTML}{92451B}
\node[anchor=west] at (0,4.59){两种方案的股票多头};
\node[anchor=east] at (7.5,4.59){Beta 贡献};
\fill[longpos](0,3.51) rectangle (7.5,4.25);
\node[text=white] at (3.75,3.88){股票多头 $+1.50$};
\node[anchor=west] at (0,2.90){保留股票空头};
\fill[shares](0,1.82) rectangle (3,2.56);
\fill[futs](3,1.82) rectangle (7.5,2.56);
\node[text=white] at (1.5,2.19){股票 $-0.60$};
\node[text=white] at (5.25,2.19){期货 $-0.90$};
\node[anchor=west] at (0,1.20){回补股票空头};
\fill[futs](0,.12) rectangle (7.5,.86);
\node[text=white] at (3.75,.49){期货 $-1.50$};
\end{tikzpicture}
```

```tikz fig-offsets en
\begin{tikzpicture}[every node/.style={font=\normalsize,inner sep=0pt},line cap=round]
\definecolor{longpos}{HTML}{1E655F}
\definecolor{shares}{HTML}{485D7D}
\definecolor{futs}{HTML}{92451B}
\node[anchor=west] at (0,4.59){Long stocks in both hedges};
\node[anchor=east] at (7.5,4.59){Beta contribution};
\fill[longpos](0,3.51) rectangle (7.5,4.25);
\node[text=white] at (3.75,3.88){Long stocks $+1.50$};
\node[anchor=west] at (0,2.90){Keep the stock shorts};
\fill[shares](0,1.82) rectangle (3,2.56);
\fill[futs](3,1.82) rectangle (7.5,2.56);
\node[text=white] at (1.5,2.19){Stocks $-0.60$};
\node[text=white] at (5.25,2.19){Futures $-0.90$};
\node[anchor=west] at (0,1.20){Cover the stock shorts};
\fill[futs](0,.12) rectangle (7.5,.86);
\node[text=white] at (3.75,.49){Futures $-1.50$};
\end{tikzpicture}
```
