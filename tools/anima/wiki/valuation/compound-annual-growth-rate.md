+++
order = 15
catalog_order = 529
related = ["compound-interest", "total-shareholder-return", "drawdown-and-holding-capacity", "real-return"]
aliases = ["复合年化增长率", "CAGR", "年均复合增长率", "年复合增长率"]
passages = [
  { url = "/zh/notebook/compounding-inflation-opportunity-cost/#nb-a04-compounding", order = 169 },
  { url = "/zh/notebook/price-position-risk-reward-alternatives/#nb-f05-annualized-rr", order = 241 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/compounding-inflation-opportunity-cost/"
zh = "NB-A04 · 复利、通胀与机会成本"
en = "NB-A04 · Compounding and Opportunity Cost"

[[sources]]
collection = "notebook"
url = "/zh/notebook/price-position-risk-reward-alternatives/"
zh = "NB-F05 · 买入价格、持有回报与替代选择"
en = "NB-F05 · Purchase Price, Holding-Period Return and Alternatives"

[[references]]
author = "CFA Institute"
title = "GIPS Standards Handbook for Firms"
url = "https://www.gipsstandards.org/standards/gips-standards-for-firms/gips-standards-handbook-for-firms/"
lang = "en"
locators = [
  { locator = "Provision 4.B.2, Annualized returns" },
  { locator = "Provisions 2.A.28–29, Time-weighted and money-weighted returns" },
]
+++

# 复合年增长率

两个投资组合的单位净值起初都是 100，四年后都涨到了 146.41。甲每年都涨，乙却在最后一年跌了四成多。如果每年的涨幅都一样，每年要涨百分之几，才能在第四年末达到同样的净值？这个固定的年增长率就是**复合年增长率**（CAGR）。

## 定义

设期初值为 $V_0>0$，$n>0$ 年后的期末值为 $V_n>0$。满足 $V_0(1+g)^n=V_n$ 的年增长率 $g>-1$ 称为**复合年增长率**（CAGR）。解得
$$
g=\left(\frac{V_n}{V_0}\right)^{1/n}-1.
$$

## 例子

**组合净值.** 假设两个组合都不分红。甲的单位净值每年增长 $10\%$，乙到第三年末已涨至 260，第四年又跌回甲的水平。

![甲的单位净值由 100 依次增至 110、121、133.1 和 146.41。乙由 100 依次变为 135、180、260 和 146.41，最后一年跌了约 43.69%。](#fig-1)
*图中只标出期初和各年末的净值。单凭这些点，看不出年内还发生过哪些涨跌。*

如果从期初一直持有到第四年末，两个组合的复合年增长率都是
$$
g=\left(\frac{146.41}{100}\right)^{1/4}-1=10\%.
$$
若在第三年末才买入乙，持有到第四年末，这一年的收益率却是
$$
\frac{146.41}{260}-1\approx-43.69\%.
$$

**营业收入.** 图上有五个观察时点，相邻两点各隔一年，共有四段。看一家公司的营业收入也是一样，连续五个财年的数据只能算出四个同比增长率。假设一家软件公司这五年的营业收入依次为 100、135、150、165 和 207.36 M 美元，收入的复合年增长率为
$$
g=\left(\frac{207.36}{100}\right)^{1/4}-1=20\%.
$$

## 性质

**几何平均与算术平均.** 这家软件公司四个同比增长率的算术平均数也是 $20\%$ 吗？四年的增速依次约为 $35\%$、$11.11\%$、$10\%$ 和 $25.67\%$。它们的算术平均数约为 $20.45\%$，比复合年增长率高了约 0.45 个百分点。

为什么会有这个差别？以第二个财年为例，收入增长 $35\%$ 后达到 135 M 美元。下一个财年的增速就要以这 135 M 美元为基数。由于每年都在上一年的基础上增长，各年的增长因子要相乘。

设 $n$ 个完整年度的增长率为 $r_1,\ldots,r_n$，且各年的增长因子 $1+r_t$ 都为正。如果期初值到期末值的变化全部来自逐年增长，根据[[compound-interest|复利]]公式就有
$$
(1+g)^n=\frac{V_n}{V_0}=\prod_{t=1}^n(1+r_t).
$$
两边开 $n$ 次方，得到
$$
1+g=\left(\prod_{t=1}^n(1+r_t)\right)^{1/n}.
$$
因此，$1+g$ 是各年增长因子的几何平均数。记各年增长率的算术平均数为 $\bar r$，则增长因子的算术平均数为 $1+\bar r$。由算术平均与几何平均不等式，$1+g\le 1+\bar r$，所以
$$
g\le\bar r=\frac1n\sum_{t=1}^n r_t.
$$
等号成立当且仅当每年的增长率都相等。图中的甲就满足这一条件。

**小幅波动下的近似.** 各年增长率比较接近时，算术平均数比复合年增长率高多少，可以用方差来估计。以下将增长率写成小数，记这 $n$ 年增长率的方差为
$$
\sigma^2=\frac1n\sum_{t=1}^n(r_t-\bar r)^2.
$$
各年增速是否足够接近，要看每年的增长因子偏离平均增长因子 $1+\bar r$ 的幅度。记第 $t$ 年的相对偏差为
$$
\begin{aligned}
d_t&=\frac{(1+r_t)-(1+\bar r)}{1+\bar r}\\
&=\frac{r_t-\bar r}{1+\bar r}.
\end{aligned}
$$
对前面的几何平均数取对数，就能把连乘化为求和。再利用 $1+r_t=(1+\bar r)(1+d_t)$，可得
$$
\begin{aligned}
\ln(1+g)&=\frac1n\sum_{t=1}^n\ln(1+r_t)\\
&=\ln(1+\bar r)\\
&\quad+\frac1n\sum_{t=1}^n\ln(1+d_t).
\end{aligned}
$$
若每个 $|d_t|$ 都很小，对数展开到二次项就给出近似式
$$
\ln(1+d_t)\approx d_t-\frac{d_t^2}{2}.
$$
各年相对偏差的平均数为零，所以取平均时一次项恰好抵销。将各年相对偏差先平方再取平均，结果为 $\sigma^2/(1+\bar r)^2$，代入二次项后得到
$$
\begin{aligned}
\ln(1+g)&\approx\ln(1+\bar r)\\
&\quad-\frac{\sigma^2}{2(1+\bar r)^2}.
\end{aligned}
$$
两边取指数，同样只保留到相对偏差的二次项，得到
$$
g\approx\bar r-\frac{\sigma^2}{2(1+\bar r)}.
$$
若 $|\bar r|$ 也很小，还可以进一步简化为 $g\approx\bar r-\sigma^2/2$。

用二阶近似式估算组合乙的复合年增长率，误差有多大？由图中的五个净值可以算出四个年度收益率。它们的算术平均数为 $\bar r\approx0.17272$，方差为 $\sigma^2\approx0.12567$。乙在最后一年下跌约 $43.69\%$，相对偏差的绝对值为
$$
|d_4|=\frac{|r_4-\bar r|}{1+\bar r}\approx52\%.
$$
最后一年的偏差已经很大，不满足二阶近似的条件。即使用未简化的近似式，算出的复合年增长率也约为 $11.91\%$，比准确值 $10\%$ 高出约 1.91 个百分点。

**账户资金进出.** 乙最后一年的跌幅可以从单位净值看出来。若手头只有账户余额，余额翻倍是否就意味着赚了一倍？假设投资者年初存入 100 元，全年没有盈亏。年末估值当天，投资者又存入 100 元。按存款刚到账时的余额估值，期末账户价值为 200 元。

要衡量组合本身的表现，可以按外部资金进出的时点分段。每笔资金进出前的余额是上一段的期末值，进出后的余额是下一段的期初值。记各段收益率为 $q_1,\ldots,q_k$，全程的时间加权收益率为
$$
R_{\mathrm{TW}}=\prod_{j=1}^k(1+q_j)-1.
$$
如果要衡量投资者的资金回报率，还要考虑每笔钱投入和取出的时点及金额。站在投资者的角度，期初投入和追加投资是现金流出，取款是现金流入，期末账户余额也视同当日全部取回。按实际日期求这组现金流的内部收益率，就得到一种常用的资金加权收益率。

上例的持有期在第二笔存款到账时结束。入账前的余额仍是年初的 100 元，所以全年的时间加权收益率为零。计算资金加权收益率时，年初投入 100 元，年末追加的 100 元与同日的期末余额 200 元相抵。记年化内部收益率为 $r$，则
$$
\frac{200-100}{1+r}=100,\qquad r=0.
$$
能这样相抵，是因为追加存款和期末估值在同一天。若在年中追加，就要按实际存款日期计算。

本例的持有期恰好是一年。若持有期为 $n$ 年，要和年化内部收益率比较，还需把累计时间加权收益率换算为年化收益率
$$
g_{\mathrm{TW}}=(1+R_{\mathrm{TW}})^{1/n}-1.
$$

**起止值.** 这里的复合年增长率要求期初值和期末值都为正。若投资本金为正，中途没有资金进出，期末资产归零，累计收益率就是 $-100\%$。若企业从亏损转为盈利，基期利润为负，也不符合这里的定义，可以直接比较两期的利润金额。

## 关联

比较组合业绩时，可以同时看 CAGR 和[[drawdown-and-holding-capacity|最大回撤]]。只看年末净值，可能漏掉年内的高点或低点。

从行业低谷算到景气高点，企业收入的复合年增长率未必能代表完整周期。要把这样的增速用于[[discounted-cash-flow|贴现现金流估值]]，可以先看看它意味着多大的市场份额。

设公司在某一市场的基期营业收入为 $S_0$。若公司在该市场未来 $n$ 年的收入复合年增长率为 $g$，第 $n$ 年同一市场的行业总收入为 $I_n>0$，则这组假设隐含的第 $n$ 年市场份额为
$$
s_n=\frac{S_0(1+g)^n}{I_n}.
$$
若 $s_n>100\%$，关于公司收入增速、行业总收入和市场范围的假设就不能同时成立。

# compound annual growth rate

Two portfolios start at a net asset value of 100 per unit and reach 146.41 four years later. Portfolio A gains every year, while B loses more than $40\%$ in the final year. What constant annual rate would take 100 to 146.41 in four years? That rate is the **compound annual growth rate** (CAGR).

## Definition

Let $V_0>0$ be the initial value and $V_n>0$ the value after $n>0$ years. The **compound annual growth rate** (CAGR) is the rate $g>-1$ that satisfies $V_0(1+g)^n=V_n$. Thus
$$
g=\left(\frac{V_n}{V_0}\right)^{1/n}-1.
$$

## Examples

**Portfolio returns.** Suppose neither portfolio makes distributions. Portfolio A grows by $10\%$ each year. Portfolio B reaches 260 at the end of year three, then falls back to A's level in year four.

![A grows from 100 to 110, 121, 133.1 and 146.41. B goes from 100 to 135, 180, 260 and 146.41, losing about 43.69% in the final year.](#fig-1)
*The lines connect the initial and year-end values. The chart does not show how either portfolio fluctuated within each year.*

Over the full four years, both portfolios have the same CAGR.
$$
g=\left(\frac{146.41}{100}\right)^{1/4}-1=10\%.
$$
An investor who bought B at the end of year three and held it for one year had a return of
$$
\frac{146.41}{260}-1\approx-43.69\%.
$$

**Revenue growth.** The five observations in the chart span four years. Similarly, five consecutive fiscal years of revenue give us four year-over-year growth rates. Suppose a software company's annual revenue, in millions of US dollars, was 100, 135, 150, 165 and 207.36. Its CAGR was
$$
g=\left(\frac{207.36}{100}\right)^{1/4}-1=20\%.
$$

## Properties

**Geometric and arithmetic means.** Is the arithmetic mean of the software company’s four annual growth rates also $20\%$? The rates were approximately $35\%$, $11.11\%$, $10\%$ and $25.67\%$. Their arithmetic mean was about $20.45\%$, or 0.45 percentage points above the CAGR.

Why the difference? In the second fiscal year, revenue rose by $35\%$ to USD 135 million. That USD 135 million became the base for the next year’s growth. Since each year’s growth applies to the previous year’s revenue, the growth factors multiply.

Suppose the annual rates $r_1,\ldots,r_n$ over $n$ full years account for the entire change, with $1+r_t>0$ each year. By [[compound-interest|compounding]] we get
$$
(1+g)^n=\frac{V_n}{V_0}=\prod_{t=1}^n(1+r_t).
$$
Taking the $n$th root gives
$$
1+g=\left(\prod_{t=1}^n(1+r_t)\right)^{1/n}.
$$
Thus $1+g$ is the geometric mean of the annual growth factors. If $\bar r$ is the arithmetic mean of the growth rates, then $1+\bar r$ is the arithmetic mean of the growth factors. The arithmetic–geometric mean inequality gives $1+g\le 1+\bar r$, so
$$
g\le\bar r=\frac1n\sum_{t=1}^n r_t.
$$
Equality holds if and only if the growth rate is the same every year, as it is for portfolio A.

**An approximation for small deviations.** When the annual growth rates are close together, their variance helps estimate how much the arithmetic mean exceeds the CAGR. Express the rates as decimals and define their variance over the $n$ years as
$$
\sigma^2=\frac1n\sum_{t=1}^n(r_t-\bar r)^2.
$$
What matters is how far each growth factor lies from the average growth factor $1+\bar r$, relative to that average. Define the relative deviation in year $t$ as
$$
\begin{aligned}
d_t&=\frac{(1+r_t)-(1+\bar r)}{1+\bar r}\\
&=\frac{r_t-\bar r}{1+\bar r}.
\end{aligned}
$$
Taking logs of the geometric mean turns the product into a sum. Using $1+r_t=(1+\bar r)(1+d_t)$ gives
$$
\begin{aligned}
\ln(1+g)&=\frac1n\sum_{t=1}^n\ln(1+r_t)\\
&=\ln(1+\bar r)\\
&\quad+\frac1n\sum_{t=1}^n\ln(1+d_t).
\end{aligned}
$$
When every $|d_t|$ is small, the second-order approximation to the logarithm is
$$
\ln(1+d_t)\approx d_t-\frac{d_t^2}{2}.
$$
The relative deviations average to zero, so the linear terms cancel. The mean of the squared deviations is $\sigma^2/(1+\bar r)^2$. Substituting this into the quadratic term gives
$$
\begin{aligned}
\ln(1+g)&\approx\ln(1+\bar r)\\
&\quad-\frac{\sigma^2}{2(1+\bar r)^2}.
\end{aligned}
$$
Exponentiating and retaining terms through second order gives
$$
g\approx\bar r-\frac{\sigma^2}{2(1+\bar r)}.
$$
If $|\bar r|$ is also small, this simplifies further to $g\approx\bar r-\sigma^2/2$.

How well does the second-order approximation work for portfolio B? The four annual returns calculated from the chart have an arithmetic mean of $\bar r\approx0.17272$ and a variance of $\sigma^2\approx0.12567$. B lost about $43.69\%$ in the final year. Its growth factor that year differed from the mean by
$$
|d_4|=\frac{|r_4-\bar r|}{1+\bar r}\approx52\%.
$$
The final year alone violates the small-deviation assumption. Even the full second-order approximation gives a CAGR of about $11.91\%$, roughly 1.91 percentage points above the exact rate of $10\%$.

**External cash flows.** We measured B’s final-year loss using net asset value per unit. What can an account balance tell us? If it doubles, has the investor earned a $100\%$ return? Suppose the investor deposits 100 yuan at the start of the year and the portfolio records no gain or loss. At year-end the investor deposits another 100 yuan. The account is valued immediately afterward at 200 yuan.

To measure portfolio performance, divide the period at each external cash flow. The balance just before the flow closes one subperiod and the balance immediately after it opens the next. If the subperiod returns are $q_1,\ldots,q_k$, the cumulative time-weighted return is
$$
R_{\mathrm{TW}}=\prod_{j=1}^k(1+q_j)-1.
$$
A money-weighted return reflects both the size and timing of the investor’s cash flows. From the investor’s perspective, the initial investment and later contributions are outflows. Withdrawals are inflows, and we treat the ending balance as if the investor withdrew it on the valuation date. One common measure of the money-weighted return is the internal rate of return on these dated cash flows.

In our example the account still holds 100 yuan just before the year-end deposit. Since the holding period ends when the investor makes that deposit, the time-weighted return for the year is zero. For the money-weighted return, the initial outflow is 100 yuan. At year-end we offset the 100 yuan deposit against the ending balance of 200 yuan. The annual internal rate of return $r$ satisfies
$$
\frac{200-100}{1+r}=100,\qquad r=0.
$$
We can net the deposit against the ending balance because the deposit and the closing valuation fall on the same date. A midyear deposit would have to enter the calculation on its own date.

The holding period here is exactly one year. To compare a cumulative time-weighted return over $n$ years with an annual internal rate of return, first annualize it using
$$
g_{\mathrm{TW}}=(1+R_{\mathrm{TW}})^{1/n}-1.
$$

**Endpoints.** The definition requires positive starting and ending values. If an investment starts with positive capital and falls to zero with no external cash flows, its cumulative return is $-100\%$. When a company moves from a loss to a profit, the starting value is negative. Compare earnings for the two periods directly.

## Connections

When comparing portfolios, look at [[drawdown-and-holding-capacity|maximum drawdown]] alongside CAGR. Year-end observations alone may miss peaks or troughs within a year.

A revenue CAGR measured from a cyclical trough to a peak may not represent a full cycle. Before using that rate in a [[discounted-cash-flow|discounted cash flow valuation]], consider the market share it implies.

Let $S_0$ be the company's base-year revenue in a given market. Suppose its revenue in that market grows at a CAGR of $g$ over the next $n$ years and total industry revenue in the same market reaches $I_n>0$ in year $n$. The company's implied market share in year $n$ is
$$
s_n=\frac{S_0(1+g)^n}{I_n}.
$$
If $s_n>100\%$, the assumptions about the company's revenue growth, industry revenue and the scope of the market cannot all hold.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=1.45cm,y=.022cm,>=Stealth,every node/.style={font=\small}]
  \draw[->,black!70] (0,60)--(4.55,60) node[below right] {年};
  \draw[->,black!70] (0,60)--(0,285) node[above right] {单位净值};
  \foreach \t in {0,1,2,3,4} \draw (\t,60)--(\t,57) node[below] {$\t$};
  \draw[teal!65!black,line width=1pt] (0,100)--(1,110)--(2,121)--(3,133.1)--(4,146.41);
  \draw[red!65!black,line width=.9pt,dashed] (0,100)--(1,135)--(2,180)--(3,260)--(4,146.41);
  \foreach \t/\v in {1/110,2/121,3/133.1} \fill[teal!65!black] (\t,\v) circle (1.6pt);
  \foreach \t/\v in {1/135,2/180,3/260} \fill[red!65!black] (\t,\v) circle (1.6pt) node[above left] {$\v$};
  \node[teal!65!black,below] at (2,121) {甲};
  \node[red!65!black,right] at (2.18,173) {乙};
  \node[red!65!black,right] at (3.54,210) {$-43.69\%$};
  \fill (0,100) circle (1.8pt) node[left] {$100$};
  \fill (4,146.41) circle (1.8pt) node[right] {$146.41$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=1.45cm,y=.022cm,>=Stealth,every node/.style={font=\small}]
  \draw[->,black!70] (0,60)--(4.55,60) node[below right] {Year};
  \draw[->,black!70] (0,60)--(0,285) node[above right] {Net asset value per unit};
  \foreach \t in {0,1,2,3,4} \draw (\t,60)--(\t,57) node[below] {$\t$};
  \draw[teal!65!black,line width=1pt] (0,100)--(1,110)--(2,121)--(3,133.1)--(4,146.41);
  \draw[red!65!black,line width=.9pt,dashed] (0,100)--(1,135)--(2,180)--(3,260)--(4,146.41);
  \foreach \t/\v in {1/110,2/121,3/133.1} \fill[teal!65!black] (\t,\v) circle (1.6pt);
  \foreach \t/\v in {1/135,2/180,3/260} \fill[red!65!black] (\t,\v) circle (1.6pt) node[above left] {$\v$};
  \node[teal!65!black,below] at (2,121) {A};
  \node[red!65!black,right] at (2.18,173) {B};
  \node[red!65!black,right] at (3.54,210) {$-43.69\%$};
  \fill (0,100) circle (1.8pt) node[left] {$100$};
  \fill (4,146.41) circle (1.8pt) node[right] {$146.41$};
\end{tikzpicture}
```
