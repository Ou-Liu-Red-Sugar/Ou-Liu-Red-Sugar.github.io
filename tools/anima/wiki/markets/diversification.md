+++
order = 35
catalog_order = 567
related = ["two-layer-portfolio-protection", "risk-parity", "portfolio-rebalancing", "portfolio-beta"]
aliases = ["分散化", "组合分散", "投资分散化", "portfolio diversification"]
keywords = ["协方差矩阵", "组合波动率", "平均相关系数", "covariance matrix", "portfolio volatility", "average correlation", "分散效果"]
passages = [
  { url = "/zh/notebook/portfolio-diversification-hedging/#nb-p01-overlap", order = 235 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/portfolio-diversification-hedging/"
zh = "NB-P01 · 投资组合：分散、多资产与风险制衡"
en = "NB-P01 · Diversification, Asset Allocation and Risk"

[[references]]
author = "Financial Industry Regulatory Authority"
title = "Asset Allocation and Diversification"
url = "https://www.finra.org/investors/investing/investing-basics/asset-allocation-diversification"
lang = "en"
locators = [{ locator = "Defining Diversification" }]

[[references]]
author = "Harry Markowitz"
title = "Portfolio Selection (1952)"
url = "https://traders.studentorg.berkeley.edu/papers/Markowitz.pdf"
lang = "en"
locators = [{ locator = "The Journal of Finance 7(1), p. 89 and note 12", page = 14 }]

[[references]]
author = "Andrew W. Lo"
title = "Risk Analytics and Portfolio Theory · MIT 15.401"
url = "https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/dd628e151309a7f23962b1a31b9356e5_MIT15_401F08_lec13.pdf"
lang = "en"
locators = [{ locator = "Two assets", page = 16 }, { locator = "Return and risk of two assets", page = 25 }, { locator = "The covariance matrix", page = 26 }, { locator = "An equally weighted portfolio", page = 28 }]

[[references]]
author = "Financial Stability Board"
title = "Holistic Review of the March Market Turmoil · November 17, 2020"
url = "https://www.fsb.org/uploads/P171120-2.pdf"
lang = "en"
locators = [{ locator = "Margin calls, p. 25", page = 29 }, { locator = "Open-ended funds, p. 27", page = 31 }]
+++

# 分散投资

假设你把钱分成 25 等份，每份买一家公司的股票。其中一家公司召回产品，股价跌了 $20\%$。如果其余股价不变，组合的跌幅只有 $20\%/25=0.8\%$。

如果这 25 家公司都依赖同一批云计算厂商呢？客户一旦推迟扩建数据中心，光模块厂和燃气轮机制造商都可能少接订单，机房业主也可能更晚才能收到租金。买入 25 家公司的股票，能减轻其中一家召回产品对组合的影响，却未必能分散客户削减预算的风险。

开头的 $0.8\%$ 只是一次跌幅。要判断组合收益率的波动有多大，既要看每只股票的收益率如何波动，也要看它们怎样一起变动。

## 定义

::: definition [分散投资] {#def-diversification}
**分散投资**是把资金分配到不同证券、行业或资产类别的做法。各项投资对同一事件的反应可能不同，投资者借此减轻单一风险对整个组合的影响。

本文用收益率的标准差衡量波动，比较基准是各项资产波动率的加权平均。假设资金全部投入，不卖空，持有期内不调仓。记第 $i$ 项资产的期初权重为 $w_i$，同期波动率为 $\sigma_i$，组合波动率为 $\sigma_p$。组合在波动率上有分散效果，是指
$$
\sigma_p<\sum_i w_i\sigma_i.
$$
:::

::: definition [协方差矩阵] {#def-covariance-matrix}
记第 $i$ 项资产的简单收益率为 $R_i$。各项收益率都对应同一持有期，方差有限，均值记为 $\mu_i=\mathbb E[R_i]$。收益率的**协方差矩阵** $\Sigma$ 的第 $i$ 行、第 $j$ 列元素是 $R_i$ 和 $R_j$ 的协方差
$$
\Sigma_{ij}=\mathbb E[(R_i-\mu_i)(R_j-\mu_j)].
$$
对角元 $\Sigma_{ii}=\sigma_i^2$ 是第 $i$ 项资产的收益率方差，$\sigma_i$ 是其标准差。若 $\sigma_i,\sigma_j>0$，两项收益率的相关系数为
$$
\rho_{ij}=\frac{\Sigma_{ij}}{\sigma_i\sigma_j}.
$$
:::

::: definition [组合波动率] {#def-portfolio-volatility}
设组合期初把资金全部投在 $n$ 项资产上，权重 $w_i\geq0$，$\sum_i w_i=1$。期间不调仓，各项资产同期的简单收益率 $R_i$ 都有有限方差。**组合波动率**是组合收益率 $R_p$ 的标准差，即
$$
R_p=\sum_{i=1}^n w_iR_i,\qquad
\sigma_p=\sqrt{\operatorname{Var}(R_p)}.
$$
:::

## 例子

**两项资产的分散效果.**

假设两项资产各占一半，年波动率均为 $20\%$。如果两项资产每年的收益率都一样，对半投资和只持有其中一项的波动率就相同。现在保持两项资产的波动率不变，把收益率的相关系数从 $1$ 降到 $0.5$，组合波动率会怎样变化？

组合收益率为 $(R_1+R_2)/2$。展开它的方差，相关系数只出现在协方差项里。代入 $\sigma_1=\sigma_2=20\%$，可得
$$
\begin{aligned}
\sigma_p^2&=\frac{\sigma_1^2+\sigma_2^2+2\rho_{12}\sigma_1\sigma_2}{4},\\
\sigma_p&=20\%\sqrt{\frac{1+\rho_{12}}{2}}.
\end{aligned}
$$
相关系数从 $1$ 降到 $0.5$，组合波动率就从 $20\%$ 降到约 $17.3\%$。两项收益率仍然正相关。可见，分散投资要降低波动，并不要求两项收益率相互独立，也不要求它们一涨一跌。

如果两项资产的波动率不同呢？把第一项的年波动率改成 $10\%$，第二项仍为 $20\%$，相关系数仍为 $0.5$。等权组合的年波动率为
$$
\sigma_p=\frac{\sqrt{0.10^2+0.20^2+0.10\times0.20}}{2}
\approx13.2\%.
$$
两项资产的平均波动率是 $15\%$。组合波动率低于这个基准，说明分散投资起了作用。如果你原来只持有第一项资产，改成等权组合后，年波动率反而从 $10\%$ 升到了约 $13.2\%$。

## 性质

**持仓数与平均相关系数.**

在两项资产的例子中，协方差在矩阵里出现了两次，分别是 $\Sigma_{12}$ 和 $\Sigma_{21}$。这就是展开方差时系数 $2$ 的来由。推广到 $n$ 项资产，每一对不同资产也都出现两次。按期初权重计算，组合方差为
$$
\sigma_p^2=\sum_i w_i^2\sigma_i^2
+2\sum_{i<j}w_iw_j\Sigma_{ij}.
$$

这也解释了为什么用各项波动率的加权平均作比较。假设各项资产的波动率都大于零。若每一对收益率的相关系数都是 $1$，则 $\Sigma_{ij}=\sigma_i\sigma_j$，上式恰好等于 $\left(\sum_i w_i\sigma_i\right)^2$。

只要有两项资产的权重都为正，而两者收益率的相关系数小于 $1$，这一对的协方差项就比完全正相关时小。其他项又都不会超过完全正相关时的值，所以组合波动率低于各项波动率的加权平均。

假设 $n\geq2$，每项资产各占 $1/n$，波动率都为 $\sigma>0$。不同资产共有 $n(n-1)/2$ 对。记各对收益率的平均相关系数为
$$
\bar\rho=\frac{2}{n(n-1)}\sum_{i<j}\rho_{ij}.
$$
等权使每一对的权重乘积都等于 $1/n^2$。波动率相同又使每对收益率的协方差都能写成 $\sigma^2\rho_{ij}$。把方差项和协方差项分别相加，得到
$$
\begin{aligned}
\sigma_p^2
&=\frac{\sigma^2}{n}+\frac{n-1}{n}\sigma^2\bar\rho\\
&=\sigma^2\left(\bar\rho+\frac{1-\bar\rho}{n}\right).
\end{aligned}
$$

现在比较两组假想的等权持仓。组合 A 买了 25 家云软件公司的股票，平均相关系数为 $0.76$。组合 B 持有 10 项资产，包括不同行业的股票、国债和黄金，平均相关系数为 $0.15$。为了单独看持仓数和相关性的作用，假设每项资产的年波动率都是 $30\%$。图中标出的两点分别对应
$$
\begin{aligned}
\sigma_A&=30\%\sqrt{0.76+0.24/25}\approx26.3\%,\\
\sigma_B&=30\%\sqrt{0.15+0.85/10}\approx14.5\%.
\end{aligned}
$$

![每项资产的年波动率均为 30%。平均相关系数为 0.76 时，持有 25 项的组合 A 年波动率约为 26.3%。平均相关系数为 0.15 时，持有 10 项的组合 B 年波动率约为 14.5%。](#fig-1)
*单独持有任何一项资产，波动率都是 30%。从第二项起，实线和虚线分别表示平均相关系数固定在 0.76 和 0.15 时的等权组合。*

为什么 B 持有的资产更少，波动率反而低这么多？B 的平均相关系数更低。假设增加持仓时，各项资产的波动率 $\sigma$ 和非负的平均相关系数 $\bar\rho$ 都保持不变。组合方差中的 $\sigma^2(1-\bar\rho)/n$ 趋于零，另一项 $\sigma^2\bar\rho$ 不随持仓数改变。因此
$$
\lim_{n\to\infty}\sigma_p=\sigma\sqrt{\bar\rho}.
$$
沿着图中的实线再增加持仓，波动率的极限仍有 $26.2\%$ 左右，高于 B 只持有 10 项资产时的 $14.5\%$。沿虚线增加持仓，极限则只有约 $11.6\%$。

## 关联

**持仓重叠与共同风险.**

图中每条曲线都假设平均相关系数不变。现实中，原本走势不同的资产也可能在同一批投资者急需现金时一起下跌。例如，多只基金在同一天收到[[margin-collateral|追加保证金通知]]，就可能为筹措现金而同时卖出股票和债券。

金融稳定理事会（FSB）在回顾 2020 年 3 月的市场动荡时记载，当时开放式基金为应付赎回、补交保证金和储备现金，卖出了部分资产。

只看过去的相关系数，可能看不出哪些持仓会一起受损。比如，你直接买入的股票，手里的基金会不会也持有？假设你用 $20\%$ 的资金直接买入某只股票，另用 $40\%$ 买入一只基金，而这只股票占基金净资产的 $7.5\%$。把两笔持仓合起来，这只股票占整个组合的比例为
$$
20\%+40\%\times7.5\%=23\%.
$$

即使持股没有重叠，不同公司也可能依赖同一批客户。开头的光模块厂和燃气轮机制造商就可能因为同一家客户削减预算而一起丢掉订单。按本站笔记的[[two-layer-portfolio-protection|组合双层保护]]方法，第一层先估算这种情形下受损持仓合计会亏多少，据此限制仓位。第二层再考虑是否用期权等合约对冲剩余风险。

## 补充

### 方差和波动率的降幅

等权持有 20 项波动率同为 $\sigma>0$ 的资产。如果各项收益率两两不相关，组合方差只有单项资产方差的 $1/20$。波动率是方差的平方根，组合波动率与单项资产波动率之比为
$$
\frac{\sigma_p}{\sigma}=\frac{1}{\sqrt{20}}\approx22.4\%.
$$
如果平均相关系数提高到 $0.5$，组合与单项资产的波动率之比就变为
$$
\frac{\sigma_p}{\sigma}=\sqrt{0.5+\frac{0.5}{20}}\approx72.5\%.
$$

### 波动与复利

前面比较的是同一持有期内不同资产的收益率。现在看一笔投资在不同年份的实际回报。设两年的收益率分别为 $m+d$ 和 $m-d$，算术平均收益率为 $m$。一元本金两年后的价值为
$$
(1+m+d)(1+m-d)=(1+m)^2-d^2.
$$
固定 $m$，两年的收益率越接近，按[[compound-interest|复利]]计算的期末价值越高。

到了三年，即使算术平均收益率相同，波动率更低的投资也未必剩下更多钱。设两笔投资的年收益率依次为
$$
\begin{aligned}
&-80\%,\quad40\%,\quad40\%,\\
&-50\%,\quad-50\%,\quad100\%.
\end{aligned}
$$
两组收益率的算术平均数都为零。每年各占 $1/3$ 的权重，算出的标准差分别为 $\sqrt{0.32}\approx56.6\%$ 和 $\sqrt{0.50}\approx70.7\%$。一元本金三年后分别值
$$
0.2\times1.4^2=0.392,\qquad
0.5^2\times2=0.50.
$$
第一笔投资的波动率较低，三年后剩下的钱也较少。若把第一组收益率逐年变号，改成 $80\%$、$-40\%$、$-40\%$，算术平均数和标准差都不变，一元本金的期末价值却变为
$$
1.8\times0.6^2=0.648.
$$
可见，即使知道算术平均数和标准差，也不能据此确定三年的复利结果。实际调整持仓时，换入相关性较低的资产还可能改变预期收益率。

# diversification

Suppose you invest equal amounts in 25 stocks. One company recalls a product and its share price falls by $20\%$. If the other prices stay put, the portfolio loses just $20\%/25=0.8\%$.

What if all 25 companies depend on orders from the same few cloud providers? If those customers postpone a data center expansion, makers of optical transceivers and gas turbines could lose orders, and landlords might have to wait longer for rent. Splitting the money 25 ways limits the damage from one product recall. It may do little to protect against a cut in the customers’ budgets.

The $0.8\%$ loss describes a single event. To assess portfolio volatility, we need to know both how much each stock’s return varies and how the returns move together.

## Definition

::: definition [Diversification] {#def-diversification}
**Diversification** is the practice of allocating capital across securities, industries or asset classes that respond differently to risks, with the aim of limiting the impact of any one risk on the portfolio.

Here we measure volatility by the standard deviation of returns and compare portfolio volatility with the weighted average of the individual volatilities. Consider a fully invested, long-only portfolio with no rebalancing over the holding period. Let $w_i$ be the initial weight of asset $i$, $\sigma_i$ its volatility and $\sigma_p$ the portfolio’s volatility over the same period. We say that diversification reduces volatility relative to this benchmark when
$$
\sigma_p<\sum_i w_i\sigma_i.
$$
:::

::: definition [Covariance matrix] {#def-covariance-matrix}
Let $R_i$ be the simple return on asset $i$ over a common holding period. Assume finite variances and write $\mu_i=\mathbb E[R_i]$. The entry in row $i$ and column $j$ of the **covariance matrix** $\Sigma$ of returns is
$$
\Sigma_{ij}=\mathbb E[(R_i-\mu_i)(R_j-\mu_j)].
$$
The diagonal entry $\Sigma_{ii}=\sigma_i^2$ is the variance of the return on asset $i$, and $\sigma_i$ is its standard deviation. For $\sigma_i,\sigma_j>0$, the correlation between the two returns is
$$
\rho_{ij}=\frac{\Sigma_{ij}}{\sigma_i\sigma_j}.
$$
:::

::: definition [Portfolio volatility] {#def-portfolio-volatility}
Consider a portfolio invested in $n$ assets with initial weights $w_i\geq0$ and $\sum_iw_i=1$. Assume no rebalancing during the holding period and let $R_i$ be the simple return on asset $i$ over that period, with finite variance. **Portfolio volatility** is the standard deviation of the portfolio return $R_p$,
$$
R_p=\sum_{i=1}^n w_iR_i,\qquad
\sigma_p=\sqrt{\operatorname{Var}(R_p)}.
$$
:::

## Examples

**Diversification with two assets.**

Suppose you split your money equally between two assets, each with annual volatility of $20\%$. If they earn identical returns every year, the portfolio is exactly as volatile as either asset. What happens if the correlation falls from $1$ to $0.5$?

The portfolio return is $(R_1+R_2)/2$. With both volatilities fixed at $20\%$, only the covariance term changes as correlation falls. Expanding the variance and substituting the two volatilities gives
$$
\begin{aligned}
\sigma_p^2&=\frac{\sigma_1^2+\sigma_2^2+2\rho_{12}\sigma_1\sigma_2}{4},\\
\sigma_p&=20\%\sqrt{\frac{1+\rho_{12}}{2}}.
\end{aligned}
$$
Portfolio volatility falls from $20\%$ to about $17.3\%$. The returns are still positively correlated. They need not be independent or move in opposite directions for diversification to help.

What if the two assets have different volatilities? Set the first asset’s volatility to $10\%$, leaving the second at $20\%$ and the correlation at $0.5$. With half the money in each, portfolio volatility is
$$
\sigma_p=\frac{\sqrt{0.10^2+0.20^2+0.10\times0.20}}{2}
\approx13.2\%.
$$
That is below the $15\%$ average of the individual volatilities, so there is a diversification benefit by our measure. But if you started with the first asset alone, moving to the equal-weight portfolio would raise annual volatility from $10\%$ to about $13.2\%$.

## Properties

**Number of holdings and average correlation.**

In the two-asset example, the same covariance appears twice in the matrix, as $\Sigma_{12}$ and $\Sigma_{21}$. That accounts for the factor of $2$ in the variance formula. In a portfolio of $n$ assets, every distinct pair likewise contributes two terms. Applying the initial weights gives
$$
\sigma_p^2=\sum_i w_i^2\sigma_i^2
+2\sum_{i<j}w_iw_j\Sigma_{ij}.
$$

This explains the choice of the weighted average as a benchmark. Suppose each asset has positive volatility. If all correlations equal $1$, then $\Sigma_{ij}=\sigma_i\sigma_j$ and the expression equals $\left(\sum_iw_i\sigma_i\right)^2$.

If two assets with positive weights have a correlation below $1$, their covariance term is smaller than it would be under perfect positive correlation. No other term can exceed its value under perfect positive correlation. Portfolio volatility is therefore below the weighted average of the individual volatilities.

Now assume $n\geq2$ assets, each with weight $1/n$ and volatility $\sigma>0$. There are $n(n-1)/2$ distinct pairs. The average correlation across these pairs is
$$
\bar\rho=\frac{2}{n(n-1)}\sum_{i<j}\rho_{ij}.
$$
With equal weights, $w_iw_j=1/n^2$ for every pair. Equal volatilities let us write each covariance as $\sigma^2\rho_{ij}$. Collecting the variance and covariance terms separately gives
$$
\begin{aligned}
\sigma_p^2
&=\frac{\sigma^2}{n}+\frac{n-1}{n}\sigma^2\bar\rho\\
&=\sigma^2\left(\bar\rho+\frac{1-\bar\rho}{n}\right).
\end{aligned}
$$

Consider two hypothetical portfolios with equal weights on each holding. A holds 25 cloud software stocks with an average correlation of $0.76$. B holds 10 assets drawn from stocks in several industries, government bonds and gold. Its average correlation is $0.15$. To isolate the effects of the number of holdings and their correlations, assume annual volatility of $30\%$ for every asset. The two points marked on the chart correspond to
$$
\begin{aligned}
\sigma_A&=30\%\sqrt{0.76+0.24/25}\approx26.3\%,\\
\sigma_B&=30\%\sqrt{0.15+0.85/10}\approx14.5\%.
\end{aligned}
$$

![Each asset has annual volatility of 30%. Portfolio A has 25 holdings, average correlation of 0.76 and annual volatility of 26.3%. B has 10 holdings, average correlation of 0.15 and annual volatility of 14.5%.](#fig-1)
*Both lines start at the volatility of a single asset. From the second holding onward, average correlation is fixed at 0.76 on the solid line and 0.15 on the dashed line.*

Why is B so much less volatile despite having fewer holdings? Its average correlation is lower. As the number of holdings grows, suppose individual volatility $\sigma$ and nonnegative average correlation $\bar\rho$ stay fixed. The term $\sigma^2(1-\bar\rho)/n$ tends to zero, leaving $\sigma^2\bar\rho$ in the variance. It follows that
$$
\lim_{n\to\infty}\sigma_p=\sigma\sqrt{\bar\rho}.
$$
Even the limiting volatility on the solid line, about $26.2\%$, exceeds B’s $14.5\%$ with just ten holdings. The limit on the dashed line is about $11.6\%$.

## Connections

**Overlapping holdings and common risks.**

Each curve in the chart assumes a constant average correlation. In practice, assets that usually move differently can fall together when the same investors need cash. Several funds facing a [[margin-collateral|margin call]] at the same time, for instance, might sell both stocks and bonds.

In its review of the March 2020 market turmoil, the Financial Stability Board reported that open-end funds sold assets to meet redemptions and margin calls and to build cash reserves.

Historical correlations alone may not tell you which positions could suffer losses together. First check whether your funds own stocks you also hold directly. Suppose you invest $20\%$ of your money in one stock and $40\%$ in a fund that invests $7.5\%$ of its net assets in the same stock. Combining the two holdings gives the stock a total portfolio weight of
$$
20\%+40\%\times7.5\%=23\%.
$$

Even without overlapping holdings, different companies can depend on the same customers. In the opening example, both the optical transceiver maker and the gas turbine manufacturer could lose orders if one customer cut its budget. The [[two-layer-portfolio-protection|two-layer portfolio protection]] approach in these notes starts by estimating the combined loss on positions hurt by that cut and limiting their size accordingly. The second layer addresses whether to hedge the remaining risk with instruments such as options.

## Supplements

### Variance and volatility

Suppose you invest equal amounts in 20 assets, each with volatility $\sigma>0$. If their returns are pairwise uncorrelated, portfolio variance is $1/20$ of the variance of one asset. Volatility is the square root of variance, so the ratio of portfolio volatility to individual volatility is
$$
\frac{\sigma_p}{\sigma}=\frac{1}{\sqrt{20}}\approx22.4\%.
$$
If the average correlation rises to $0.5$, the same 20 holdings give
$$
\frac{\sigma_p}{\sigma}=\sqrt{0.5+\frac{0.5}{20}}\approx72.5\%.
$$

### Volatility and compounding

So far we have compared the returns of different assets over the same holding period. Now consider one investment’s realized returns in successive years. Let the two annual returns be $m+d$ and $m-d$, with arithmetic mean $m$. The value of one dollar after two years is
$$
(1+m+d)(1+m-d)=(1+m)^2-d^2.
$$
At a fixed mean, the closer the two returns are to each other, the greater the [[compound-interest|compounded]] value.

Over three years, lower volatility need not mean greater ending wealth even when the arithmetic means are equal. Consider these two sequences of annual returns.
$$
\begin{aligned}
&-80\%,\quad40\%,\quad40\%,\\
&-50\%,\quad-50\%,\quad100\%.
\end{aligned}
$$
Both sequences have an arithmetic mean of zero. With weight $1/3$ on each year, their standard deviations are $\sqrt{0.32}\approx56.6\%$ and $\sqrt{0.50}\approx70.7\%$, respectively. Starting from one dollar, the two investments end with
$$
0.2\times1.4^2=0.392,\qquad
0.5^2\times2=0.50.
$$
The less volatile investment finishes with less money. Now reverse all three signs in the first sequence to get $80\%$, $-40\%$ and $-40\%$. The mean and standard deviation are unchanged, yet the ending value of one dollar is now
$$
1.8\times0.6^2=0.648.
$$
Even knowing both the arithmetic mean and the standard deviation does not determine the compounded return over three years. In practice, switching to less correlated assets can also change the expected return.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[every node/.style={font=\normalsize,inner sep=1.2pt},line cap=round,line join=round]
\definecolor{copper}{HTML}{9B431D}
\definecolor{pine}{HTML}{00624F}
\draw[copper,line width=1.5pt] (-.8,5.55)--(-.08,5.55);
\node[anchor=west] at (.05,5.55) {$\bar\rho=0.76$};
\draw[pine,line width=1.5pt,densely dashed] (3.12,5.55)--(3.84,5.55);
\node[anchor=west] at (3.96,5.55) {$\bar\rho=0.15$};
\node[anchor=west] at (-.91,4.91) {组合年波动率};
\foreach \s in {10,15,20,25,30}{
  \node[anchor=east] at (-.13,{.215*(\s-10)}) {$\s\%$};
  \draw[black!25] (0,{.215*(\s-10)})--(6.65,{.215*(\s-10)});
}
\draw[black!60] (0,0)--(6.65,0);
\foreach \n in {1,5,10,15,20,25}{
  \draw[black!55] ({.272*(\n-1)},0)--({.272*(\n-1)},-.11);
  \node at ({.272*(\n-1)},-.42) {$\n$};
}
\node at (3.26,-1.04) {持有的资产项数 $n$};
\draw[copper,line width=1.35pt] plot[domain=1:25,samples=25] ({.272*(\x-1)},{.215*(30*sqrt(.76+.24/\x)-10)});
\draw[pine,line width=1.35pt,densely dashed] plot[domain=1:25,samples=25] ({.272*(\x-1)},{.215*(30*sqrt(.15+.85/\x)-10)});
\fill[black!80] (0,4.30) circle(1.65pt);
\fill[copper] (6.528,3.5084) circle(2.15pt);
\fill[pine] (2.448,.97675) circle(2.15pt);
\node[anchor=east,text=copper] at (6.69,3.915) {A $\; 26.3\%$};
\node[anchor=west,text=pine] at (2.40,1.49) {B $\; 14.5\%$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[every node/.style={font=\normalsize,inner sep=1.2pt},line cap=round,line join=round]
\definecolor{copper}{HTML}{9B431D}
\definecolor{pine}{HTML}{00624F}
\draw[copper,line width=1.5pt] (-.8,5.55)--(-.08,5.55);
\node[anchor=west] at (.05,5.55) {$\bar\rho=0.76$};
\draw[pine,line width=1.5pt,densely dashed] (3.12,5.55)--(3.84,5.55);
\node[anchor=west] at (3.96,5.55) {$\bar\rho=0.15$};
\node[anchor=west] at (-.91,4.91) {Annual portfolio volatility};
\foreach \s in {10,15,20,25,30}{
  \node[anchor=east] at (-.13,{.215*(\s-10)}) {$\s\%$};
  \draw[black!25] (0,{.215*(\s-10)})--(6.65,{.215*(\s-10)});
}
\draw[black!60] (0,0)--(6.65,0);
\foreach \n in {1,5,10,15,20,25}{
  \draw[black!55] ({.272*(\n-1)},0)--({.272*(\n-1)},-.11);
  \node at ({.272*(\n-1)},-.42) {$\n$};
}
\node at (3.26,-1.04) {Number of holdings $n$};
\draw[copper,line width=1.35pt] plot[domain=1:25,samples=25] ({.272*(\x-1)},{.215*(30*sqrt(.76+.24/\x)-10)});
\draw[pine,line width=1.35pt,densely dashed] plot[domain=1:25,samples=25] ({.272*(\x-1)},{.215*(30*sqrt(.15+.85/\x)-10)});
\fill[black!80] (0,4.30) circle(1.65pt);
\fill[copper] (6.528,3.5084) circle(2.15pt);
\fill[pine] (2.448,.97675) circle(2.15pt);
\node[anchor=east,text=copper] at (6.69,3.915) {A $\; 26.3\%$};
\node[anchor=west,text=pine] at (2.40,1.49) {B $\; 14.5\%$};
\end{tikzpicture}
```
