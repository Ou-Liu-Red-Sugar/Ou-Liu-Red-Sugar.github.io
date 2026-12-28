+++
order = 28
catalog_order = 560
related = ["hedging", "futures-contract", "market-neutrality", "diversification", "lp-spaces", "wacc-and-discount-rate"]
aliases = ["贝塔系数", "Beta", "β", "β 系数"]
keywords = ["市场贝塔", "组合贝塔", "市场 Beta", "样本 Beta", "历史 Beta", "组合 Beta", "sample beta", "market beta", "CAPM", "资本资产定价模型", "portfolio beta"]
passages = [
  { url = "/notes/from-beta-to-conditional-expectation/#regression-line", order = 1 },
  { url = "/zh/notebook/settlement-margin-cash/#nb-b03-beta", order = 285 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/settlement-margin-cash/"
zh = "NB-B03 · 保证金、对冲与期间现金"
en = "NB-B03 · Margin, Hedging and Interim Cash"

[[references]]
title = "Finance Theory I, Lectures 15–17: The CAPM and APT"
author = "Andrew W. Lo"
url = "https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/411d7d9df37d4d0440b18e17e8cea3a9_MIT15_401F08_lec15.pdf"
lang = "en"
locators = [
  { page = 6, locator = "CAPM and market beta" },
  { page = 8, locator = "Beta of a portfolio of stocks" },
  { page = 15, locator = "Multiple sources of systematic risk" },
  { page = 17, locator = "Linear regression with total or excess returns" },
]

[[references]]
author = "David Nathaniel Esch"
title = "Applications and Extensions of Three Statistical Models"
url = "https://hea-www.harvard.edu/astrostat/etc/esch.pdf"
lang = "en"
locators = [{ locator = "§19, p. 48, Estimating Beta for Stock Returns", page = 54 }]
+++

# Beta 系数

一只股票的 **Beta 系数**衡量它的收益率对市场涨跌有多敏感。例如，我们可以选 S&P 500 全收益指数作基准，看看这只股票每天的收益率怎样随指数变动。

先算出股票和指数每天的总收益率，两者都计入股息。再分别减去当天的无风险收益率，得到各自的超额收益率。以指数的超额收益率为横坐标、股票的超额收益率为纵坐标，每个交易日画一个点。用最小二乘法拟合一条带截距的直线，斜率就是这只股票在这段样本中的 Beta。

假设估出的 Beta 为 1.2。沿着这条直线，指数的超额收益率每提高 1 个百分点，股票超额收益率的拟合值就提高 1.2 个百分点。若 Beta 为负，拟合值就会随之下降。至于每天观测到的股票超额收益率会偏离这条直线多远，光看斜率还看不出来。

## 定义

::: definition [Beta 系数] {#def-beta}
选定市场基准和收益周期，用同一币种计算资产 $i$ 和基准的简单总收益率 $R_i$ 和 $R_m$。记同期无风险收益率为 $r_f$，两者的超额收益率分别为
$$
X_i=R_i-r_f,\qquad M=R_m-r_f.
$$

若 $X_i$ 和 $M$ 都[[lp-spaces|平方可积]]，且 $\operatorname{Var}(M)>0$，则资产 $i$ 相对于该基准的 **Beta 系数**定义为
$$
\beta_i=\frac{\operatorname{Cov}(X_i,M)}
{\operatorname{Var}(M)}.
$$
这里的资产也可以是一个投资组合。
:::

::: definition [样本 Beta] {#def-sample-beta}
按日期配对资产和市场基准的 $n$ 期简单总收益率，两列数据采用相同的币种和频率。分别减去同期无风险收益率后，记第 $t$ 期资产和基准的超额收益率为 $x_t$ 和 $m_t$，两列超额收益率的样本均值为 $\bar x$ 和 $\bar m$。若各期 $m_t$ 不全相等，则**样本 Beta** 为
$$
\widehat\beta=
\frac{\sum_{t=1}^n(m_t-\bar m)(x_t-\bar x)}
{\sum_{t=1}^n(m_t-\bar m)^2}.
$$
:::

## 例子

**相同的 Beta，不同的盈亏.**

用样本估计 Beta 时，拟合直线使各点在纵向上的偏差平方和最小。若已知收益率的联合分布，就可以直接找一条使均方误差最小的直线。两种拟合都包含截距，前一种得到的斜率是样本 Beta，后一种得到的是总体 Beta，即 $\beta_i$。

即使两只股票的拟合直线完全重合，各自的超额收益率也可能相差很大。假设市场本月的超额收益率 $M$ 以相同概率取 $-10\%$ 或 $+10\%$，两只股票本月的超额收益率分别为
$$
U=M,\qquad V=M+\varepsilon.
$$
其中 $\varepsilon$ 独立于 $M$，以相同概率取 $-20\%$ 或 $+20\%$。这项额外的波动与市场的协方差为零，因而
$$
\begin{aligned}
\operatorname{Cov}(V,M)
&=\operatorname{Var}(M)+\operatorname{Cov}(\varepsilon,M)\\
&=\operatorname{Var}(M).
\end{aligned}
$$
因此两只股票的 Beta 都是 1。市场和两只股票的期望超额收益率都为零，两条拟合直线也就都经过原点。

![横轴为市场超额收益率。市场为负 10% 时，U 为负 10%，V 为负 30% 或正 10%。市场为正 10% 时，U 为正 10%，V 为负 10% 或正 30%。](#fig-1)
*实心点表示 $U$，空心点表示 $V$。同一列的点对应同一个市场超额收益率，斜线是两只股票共同的拟合直线。*

看左边一列。市场超额收益率为 $-10\%$ 时，两只股票的拟合值都是 $-10\%$。第一只股票的超额收益率恰好等于拟合值，第二只却可能比拟合值高或低 20 个百分点。要算出股票的总收益率，还得在图中相应的超额收益率上加回当月的无风险收益率。

用[[futures-contract|股指期货]]做[[hedging|对冲]]后，两只股票各剩下多少风险？若恰好抵消市场项 $M$，且不计成本，第一只股票对冲后的超额收益率恒为零。第二只仍会留下 $\varepsilon$，月标准差为 $20\%$。

## 性质

**组合 Beta 与持仓权重.**

把图中两只股票按任何比例搭配，只要全部资金都投在这两只股票上，组合的 Beta 就是 1。要看出原因，可以先写出组合的超额收益率。

各项资产都用同一基准计算 Beta。记资产 $i$ 的期初市值占组合期初净资产的比例为 $w_i$，各项权重之和为 1。给定这组期初权重，假设期内不调仓，也不计费用。先按期初权重加总各项资产的超额收益率，再利用协方差的线性性，可得
$$
\begin{aligned}
X_p&=\sum_i w_iX_i,\\
\beta_p&=\frac{\operatorname{Cov}(X_p,M)}
{\operatorname{Var}(M)}\\
&=\sum_i w_i\beta_i.
\end{aligned}
$$

现在换两只股票，Beta 分别为 1.5 和 0.5。若把第一只股票的权重从 $60\%$ 调低到 $50\%$，把腾出的资金全部投到第二只，调整前后的组合 Beta 分别为
$$
\begin{aligned}
\beta_{\text{前}}&=0.6\times1.5+0.4\times0.5\\
&=1.1,\\
\beta_{\text{后}}&=0.5\times1.5+0.5\times0.5\\
&=1.
\end{aligned}
$$

样本 Beta 也可以这样加权，前提是各项资产使用同一基准、同一组日期和同一收益率口径，并且每期都用同一组权重合成组合收益率。

按今天的权重加总各项资产的样本 Beta，估计的是当前持仓的市场敏感度。如果过去调过仓，或股价变动使持仓权重发生了变化，用组合过去的实际收益率回归就可能得到另一个结果。

## 关联

**市场 Beta 与预期收益率.**

前面的 Beta 是根据资产和基准的超额收益率算出的。要从 Beta 推算股票的预期收益率，还需要定价模型。

在单期资本资产定价模型（CAPM）的均衡条件下，以市场组合为基准，按期初已知的信息计算期望和协方差。若同期无风险收益率 $r_f$ 在期初已知，则
$$
\mathbb E[R_i]=r_f+\beta_i(\mathbb E[R_m]-r_f).
$$
用这个模型估计[[wacc-and-discount-rate|加权平均资本成本]]中的股权成本时，取的是包含无风险收益率在内的必要收益率。实务中常用宽基股票指数近似市场组合，选用的指数不同，估计出的 Beta 也可能不同。

## 补充

### 最小二乘与回归斜率

用 $a+bM$ 拟合 $X_i$。记残差为 $e=X_i-a-bM$，则
$$
\mathbb E[e^2]
=\operatorname{Var}(X_i-bM)+(\mathbb E[e])^2.
$$
给定斜率 $b$，取 $a=\mathbb E[X_i]-b\mathbb E[M]$ 就能让第二项为零。第一项展开为
$$
\begin{aligned}
\operatorname{Var}(X_i-bM)
={}&\operatorname{Var}(X_i)\\
&-2b\operatorname{Cov}(X_i,M)\\
&+b^2\operatorname{Var}(M).
\end{aligned}
$$
由于 $\operatorname{Var}(M)>0$，这个二次函数在 $b=\beta_i$ 处取得唯一的最小值。把期望换成对 $n$ 期观测值的算术平均，同样的推导就给出样本 Beta。

### 总收益率与超额收益率

若每期的无风险收益率相同，在两列总收益率中各减去这一常数，只会平移散点，不会改变带截距回归的斜率。当无风险收益率随时间变化时，两种算法的结果就可能不同。

例如，连续三年的无风险收益率分别为 $0\%$、$1\%$ 和 $2\%$，市场总收益率分别为 $-1\%$、$1\%$ 和 $3\%$。一项投资每年都赚取当年的无风险收益率。

两列总收益率的样本均值都是 $1\%$。各减去这个均值后，以百分点为单位，市场这一列为 $(-2,0,2)$，投资这一列为 $(-1,0,1)$。带截距回归的斜率为
$$
\frac{(-2)(-1)+2\times1}{(-2)^2+2^2}
=\frac{4}{8}=0.5.
$$

若从原来的总收益率中扣除各年的无风险收益率，市场超额收益率为 $(-1,0,1)$，投资超额收益率为 $(0,0,0)$，两列的均值都是零。这时
$$
\widehat\beta=\frac{0}{(-1)^2+1^2}=\frac{0}{2}=0.
$$

### 多因子回归中的组合权重

把资产 $i$ 的超额收益率按日期排成列向量 $x_i$。在同一组日期上，把常数列和各因子取值排成矩阵 $D$，假设 $D$ 列满秩。各资产的最小二乘系数向量为
$$
\widehat b_i=(D^\top D)^{-1}D^\top x_i.
$$
每期都用同一组权重合成组合超额收益率，即 $x_p=\sum_iw_i x_i$。由于各项资产共用同一个矩阵 $D$，
$$
\begin{aligned}
\widehat b_p&=(D^\top D)^{-1}D^\top x_p\\
&=\sum_iw_i\widehat b_i.
\end{aligned}
$$
所以截距和各因子的回归系数都可以分别加权求和。

# beta coefficient

A stock’s **beta** measures how sensitive its return is to movements in the market. For example, take the S&P 500 Total Return Index as the benchmark and compare the stock’s daily returns with those of the index.

Use daily total returns, including dividends, for both the stock and the index. Subtract the day’s risk-free return from each. Plot one point per trading day, with the index’s excess return on the horizontal axis and the stock’s excess return on the vertical axis. Fit a least-squares line with an intercept. Its slope is the stock’s beta for that sample.

Suppose the estimated beta is 1.2. Along this line, a one-percentage-point rise in the index’s excess return corresponds to a 1.2-percentage-point rise in the stock’s fitted excess return. With a negative beta, the fitted value would fall instead. The slope alone cannot tell us how far the stock’s observed excess returns lie from the line.

## Definition

::: definition [Beta coefficient] {#def-beta}
Fix a market benchmark and a return interval. Let $R_i$ and $R_m$ be the simple total returns on asset $i$ and the benchmark in the same currency. With $r_f$ the risk-free return over that interval, define the excess returns
$$
X_i=R_i-r_f,\qquad M=R_m-r_f.
$$

If $X_i$ and $M$ are [[lp-spaces|square-integrable]] and $\operatorname{Var}(M)>0$, the **beta coefficient** of asset $i$ relative to the benchmark is
$$
\beta_i=\frac{\operatorname{Cov}(X_i,M)}
{\operatorname{Var}(M)}.
$$
The asset can itself be a portfolio.
:::

::: definition [Sample beta] {#def-sample-beta}
Match $n$ observations of the simple total returns on an asset and its benchmark by date, using the same currency and frequency. Subtract the corresponding risk-free return from both to obtain the excess returns $x_t$ and $m_t$ for period $t$. Let $\bar x$ and $\bar m$ be their sample means. If the $m_t$ are not all equal, **sample beta** is
$$
\widehat\beta=
\frac{\sum_{t=1}^n(m_t-\bar m)(x_t-\bar x)}
{\sum_{t=1}^n(m_t-\bar m)^2}.
$$
:::

## Examples

**The same beta, different outcomes.**

For a sample of returns, the least-squares line minimizes the sum of squared vertical distances from the points to the line. If we know the joint distribution of returns, we can fit a line by minimizing the expected squared error. With an intercept in both fits, the first slope is the sample beta and the second is the population beta $\beta_i$.

Two stocks can have the same fitted line and very different excess returns. Suppose the monthly market excess return $M$ is equally likely to be $-10\%$ or $+10\%$. The two stocks have monthly excess returns
$$
U=M,\qquad V=M+\varepsilon.
$$
The extra term $\varepsilon$ is independent of $M$ and equally likely to be $-20\%$ or $+20\%$. Its covariance with the market is zero, so
$$
\begin{aligned}
\operatorname{Cov}(V,M)
&=\operatorname{Var}(M)+\operatorname{Cov}(\varepsilon,M)\\
&=\operatorname{Var}(M).
\end{aligned}
$$
Both stocks therefore have a beta of one. The market and the two stocks all have mean excess returns of zero, so both fitted lines pass through the origin.

![When market excess return is minus 10 percent, U is minus 10 percent and V is either minus 30 or plus 10 percent. When market excess return is plus 10 percent, U is plus 10 percent and V is either minus 10 or plus 30 percent.](#fig-1)
*Solid dots show $U$ and open circles show $V$. All points in a column correspond to the same market excess return. The two stocks share the same fitted line.*

In the left column, $M=-10\%$. Both stocks have a fitted excess return of $-10\%$. The first stock’s excess return equals the fitted value. The second stock’s excess return can be 20 percentage points above or below it. To obtain total returns, add the month’s risk-free return to each excess return.

How much risk remains if we [[hedging|hedge]] with [[futures-contract|stock index futures]]? Suppose the hedge exactly offsets $M$ at no cost. The first stock’s hedged excess return is always zero. The second stock still has the residual $\varepsilon$, with a monthly standard deviation of $20\%$.

## Properties

**Portfolio beta and position weights.**

A portfolio invested entirely in the two stocks in the chart has a beta of one, whatever the split between them. To see why, start with portfolio excess return.

Measure each asset’s beta against the same benchmark. Let $w_i$ be the initial value of position $i$ as a fraction of the portfolio’s initial net assets, with all weights summing to one. Fix these starting weights, assume no trading during the period and ignore costs. We can then combine the individual excess returns and use the linearity of covariance to find portfolio beta.
$$
\begin{aligned}
X_p&=\sum_i w_iX_i,\\
\beta_p&=\frac{\operatorname{Cov}(X_p,M)}
{\operatorname{Var}(M)}\\
&=\sum_i w_i\beta_i.
\end{aligned}
$$

Now take two different stocks with betas of 1.5 and 0.5. Suppose the manager cuts the first stock’s weight from $60\%$ to $50\%$ and invests the proceeds in the second stock. The portfolio betas before and after the trade are
$$
\begin{aligned}
\beta_{\text{before}}&=0.6\times1.5+0.4\times0.5\\
&=1.1,\\
\beta_{\text{after}}&=0.5\times1.5+0.5\times0.5\\
&=1.
\end{aligned}
$$

The same weighting rule applies to sample betas if we use the same weights to form the portfolio return in every period and the same benchmark, dates and return convention for all assets.

Using today’s weights gives an estimate of the market sensitivity of current holdings. A regression on the portfolio’s actual past returns can give a different answer if trades or price movements changed those weights.

## Connections

**Market beta and expected return.**

So far, we have calculated beta from the excess returns on the asset and its benchmark. Inferring expected returns from beta requires a pricing model.

In the single-period capital asset pricing model (CAPM), the benchmark is the market portfolio. Take expectations and covariances using the information available at the start of the period, when the risk-free return $r_f$ is known. In equilibrium,
$$
\mathbb E[R_i]=r_f+\beta_i(\mathbb E[R_m]-r_f).
$$
When using the CAPM to estimate the cost of equity for the [[wacc-and-discount-rate|weighted average cost of capital]], use the full required return, including the risk-free rate. In practice, investors often use a broad stock index as a proxy for the market portfolio. Different indices can produce different beta estimates.

## Supplements

### Least squares and the regression slope

Fit the line $a+bM$ to $X_i$. The residual $e=X_i-a-bM$ satisfies
$$
\mathbb E[e^2]
=\operatorname{Var}(X_i-bM)+(\mathbb E[e])^2.
$$
For any slope $b$, choosing $a=\mathbb E[X_i]-b\mathbb E[M]$ makes the second term zero. Expanding the first gives
$$
\begin{aligned}
\operatorname{Var}(X_i-bM)
={}&\operatorname{Var}(X_i)\\
&-2b\operatorname{Cov}(X_i,M)\\
&+b^2\operatorname{Var}(M).
\end{aligned}
$$
Since $\operatorname{Var}(M)>0$, this quadratic has a unique minimum at $b=\beta_i$. Replacing expectations by averages over $n$ observations gives the sample beta.

### Total returns and excess returns

If the risk-free return is constant across periods, subtracting it from both series shifts every point by the same amount along both axes. The slope of a regression with an intercept is unchanged. When the risk-free return varies, the two slopes can differ.

Suppose the risk-free returns over three consecutive years are $0\%$, $1\%$ and $2\%$, while market total returns are $-1\%$, $1\%$ and $3\%$. An investment earns the risk-free return each year.

Both series of total returns have a sample mean of $1\%$. Subtract that mean from each observation and express the results in percentage points. The centered returns are $(-2,0,2)$ for the market and $(-1,0,1)$ for the investment. The regression slope with an intercept is
$$
\frac{(-2)(-1)+2\times1}{(-2)^2+2^2}
=\frac{4}{8}=0.5.
$$

Now subtract each year’s risk-free return from the original total returns. The resulting excess returns are $(-1,0,1)$ for the market and $(0,0,0)$ for the investment. Both series already have mean zero, so
$$
\widehat\beta=\frac{0}{(-1)^2+1^2}=\frac{0}{2}=0.
$$

### Portfolio weights in a multifactor regression

Let $x_i$ be a column vector of excess returns on asset $i$ in date order. Form a matrix $D$ with a column of ones and the factor observations for the same dates. Assume $D$ has full column rank. The least-squares coefficient vector for asset $i$ is
$$
\widehat b_i=(D^\top D)^{-1}D^\top x_i.
$$
Use the same weights in every period to form $x_p=\sum_iw_i x_i$. Since the regression uses the same matrix $D$ for every asset,
$$
\begin{aligned}
\widehat b_p&=(D^\top D)^{-1}D^\top x_p\\
&=\sum_iw_i\widehat b_i.
\end{aligned}
$$
The weighting rule applies separately to the intercept and to each factor loading.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[>=Stealth, line cap=round]
  \definecolor{linecol}{HTML}{176455}
  \definecolor{shock}{HTML}{92351D}
  \node[anchor=west] at (-1.02,5.22) {股票超额收益率};
  \fill[linecol] (4.62,5.22) circle (2.1pt);
  \node[anchor=west,text=linecol] at (4.82,5.22) {$U$};
  \draw[shock,line width=.95pt] (5.98,5.22) circle (2.3pt);
  \node[anchor=west,text=shock] at (6.18,5.22) {$V$};
  \foreach \y/\v in {0/-30,1.5/-10,3/10,4.5/30}{
   \node[left=1pt] at (.22,\y) {$\v\%$};
   \draw[black!21] (.28,\y) -- (6.98,\y);
  }
  \draw[black!40] (.28,2.25) -- (6.98,2.25);
  \node[left=1pt] at (.22,2.25) {$0$};
  \draw[densely dashed,shock!65] (1.65,0) -- (1.65,3) (5.65,1.50) -- (5.65,4.50);
  \draw[linecol,thick] (.55,1.0875) -- (6.75,3.4125);
  \foreach \x/\y in {1.65/0,1.65/3,5.65/1.5,5.65/4.5}
    \draw[shock,line width=1pt,fill=white] (\x,\y) circle (2.5pt);
  \foreach \x/\y in {1.65/1.5,5.65/3}
    \fill[linecol] (\x,\y) circle (2.4pt);
  \node at (1.65,-.50) {$-10\%$};
  \node at (5.65,-.50) {$+10\%$};
  \node at (3.65,-1.04) {市场超额收益率 $M$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[>=Stealth, line cap=round]
  \definecolor{linecol}{HTML}{176455}
  \definecolor{shock}{HTML}{92351D}
  \node[anchor=west] at (-1.02,5.22) {Stock excess return};
  \fill[linecol] (4.62,5.22) circle (2.1pt);
  \node[anchor=west,text=linecol] at (4.82,5.22) {$U$};
  \draw[shock,line width=.95pt] (5.98,5.22) circle (2.3pt);
  \node[anchor=west,text=shock] at (6.18,5.22) {$V$};
  \foreach \y/\v in {0/-30,1.5/-10,3/10,4.5/30}{
   \node[left=1pt] at (.22,\y) {$\v\%$};
   \draw[black!21] (.28,\y) -- (6.98,\y);
  }
  \draw[black!40] (.28,2.25) -- (6.98,2.25);
  \node[left=1pt] at (.22,2.25) {$0$};
  \draw[densely dashed,shock!65] (1.65,0) -- (1.65,3) (5.65,1.50) -- (5.65,4.50);
  \draw[linecol,thick] (.55,1.0875) -- (6.75,3.4125);
  \foreach \x/\y in {1.65/0,1.65/3,5.65/1.5,5.65/4.5}
    \draw[shock,line width=1pt,fill=white] (\x,\y) circle (2.5pt);
  \foreach \x/\y in {1.65/1.5,5.65/3}
    \fill[linecol] (\x,\y) circle (2.4pt);
  \node at (1.65,-.50) {$-10\%$};
  \node at (5.65,-.50) {$+10\%$};
  \node at (3.65,-1.04) {Market excess return $M$};
\end{tikzpicture}
```
