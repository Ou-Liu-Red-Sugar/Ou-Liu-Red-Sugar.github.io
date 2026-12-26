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

两个投资组合的单位净值起初相同，四年后也一样。其中一个组合每年都涨，另一个却在最后一年跌了四成多。如果每年都按同一个比例增长，要达到第四年末的净值，每年得增长百分之几？

## 定义

设期初值为 $V_0>0$，经过 $n>0$ 年后为 $V_n>0$。使 $V_0(1+g)^n=V_n$ 成立的年增长率 $g>-1$ 称为**复合年增长率**（CAGR），即
$$
g=\left(\frac{V_n}{V_0}\right)^{1/n}-1.
$$

## 例子

**组合净值.** 假设两个组合都不分红，单位净值从 100 起步。甲每年增长 $10\%$，乙在第三年末涨到 260，第四年又跌回甲的水平。

![甲的单位净值由 100 依次增至 110、121、133.1 和 146.41。乙由 100 依次变为 135、180、260 和 146.41，最后一年跌了约 43.69%。](#fig-1)
*图中只标出期初和各年末的净值。单凭这些点，看不出年内还发生过哪些涨跌。*

从期初一直持有到第四年末，两个组合的复合年增长率相同。
$$
g=\left(\frac{146.41}{100}\right)^{1/4}-1=10\%.
$$
若在第三年末才买入乙，持有到第四年末，这一年的收益率却是
$$
\frac{146.41}{260}-1\approx-43.69\%.
$$

**营业收入.** 图中从期初到第四年末有五个时点，相隔四年。同样，用一家软件公司连续五个财年的营业收入，只能算出四个同比增长率。假设这五年的营业收入依次为 100、135、150、165 和 207.36 M 美元，复合年增长率为
$$
g=\left(\frac{207.36}{100}\right)^{1/4}-1=20\%.
$$

## 性质

**几何平均与算术平均.** 把这家公司的四个同比增长率相加再除以四，也能得到 $20\%$ 吗？

设 $n$ 个完整年度的增长率为 $r_1,\ldots,r_n$，每年的增长因子 $1+r_t$ 都为正。如果期末值完全由逐年增长累积而来，根据[[compound-interest|复利]]公式，
$$
1+g=\left(\prod_{t=1}^n(1+r_t)\right)^{1/n}.
$$
因此，$1+g$ 是各年增长因子的几何平均数。由算术平均与几何平均不等式，
$$
g\le\bar r=\frac1n\sum_{t=1}^n r_t.
$$
只有各年增长率完全相等时才取等号。这家软件公司的收入同比增速依次约为 $35\%$、$11.11\%$、$10\%$ 和 $25.67\%$，算术平均数约为 $20.45\%$，高于复合年增长率。

**小幅波动下的近似.** 各年增长率相差不大时，可以用它们的方差估计算术平均数比复合年增长率高多少。将增长率写成小数，记这 $n$ 年增长率的方差为
$$
\sigma^2=\frac1n\sum_{t=1}^n(r_t-\bar r)^2.
$$
若各年的增长率与平均数之差 $r_t-\bar r$ 的绝对值相对于 $1+\bar r$ 都很小，就可以把 $\ln(1+r_t)$ 在 $\bar r$ 附近展开到二阶。这些差值之和为零，所以取平均时一次项恰好抵消。
$$
\begin{aligned}
\ln(1+g)&=\frac1n\sum_{t=1}^n\ln(1+r_t)\\
&\approx\ln(1+\bar r)-\frac{\sigma^2}{2(1+\bar r)^2}.
\end{aligned}
$$
取指数并保留到偏差的二次项，得到
$$
g\approx\bar r-\frac{\sigma^2}{2(1+\bar r)}.
$$
若 $|\bar r|$ 也很小，还可以进一步简化为 $g\approx\bar r-\sigma^2/2$。

回到图中的组合乙，最后一年的收益率远低于四年的算术平均数。
$$
\frac{|r_4-\bar r|}{1+\bar r}\approx52\%.
$$
用未经简化的二阶近似式，算出的复合年增长率约为 $11.91\%$，高于准确值 $10\%$。

**账户资金进出.** 前面比较的是组合的单位净值。若改看个人账户余额，余额翻倍就代表赚了一倍吗？假设年初账户里有 100 元，全年没有盈亏，年末又存入 100 元。余额增至 200 元，投资收益率仍为零。

要衡量组合本身的表现，可以按资金进出的时点分段。每笔资金进出前的余额是上一段的期末值，进出后的余额是下一段的期初值。记各段收益率为 $q_1,\ldots,q_k$，全程的时间加权收益率为
$$
R_{\mathrm{TW}}=\prod_{j=1}^k(1+q_j)-1.
$$
资金加权收益率还考虑投资者在各个时点投入了多少钱。站在投资者的角度，期初投入和追加投资是现金流出，取款和期末清算所得是现金流入。按实际日期求这组现金流的内部收益率，就得到一种常用的资金加权收益率。

上例中，期末余额扣除当天存入的 100 元，恰好等于期初的 100 元，两种收益率都是零。

**起止值.** 定义要求期初值和期末值都为正。若投资本金为正，中途没有资金进出，期末资产归零，累计收益率就是 $-100\%$。若企业从亏损转为盈利，直接比较两期的利润金额即可。

## 关联

比较组合业绩时，可以同时看 CAGR 和[[drawdown-and-holding-capacity|最大回撤]]。只看年末净值，可能漏掉年内的高点或低点。

从行业低谷算到景气高点，企业收入的复合年增长率未必能代表完整周期。要把这样的增速用于[[discounted-cash-flow|贴现现金流估值]]，可以先看看它意味着多大的市场份额。

设公司在某一市场的基期营业收入为 $S_0$。若公司在该市场未来 $n$ 年的收入复合年增长率为 $g$，第 $n$ 年同一市场的行业总收入为 $I_n>0$，则这组假设隐含的第 $n$ 年市场份额为
$$
s_n=\frac{S_0(1+g)^n}{I_n}.
$$
若 $s_n>100\%$，关于公司收入增速、行业总收入和市场范围的假设就不能同时成立。

# compound annual growth rate

Two portfolios start with the same net asset value per unit. Four years later their values per unit are again equal. One portfolio gains every year, while the other loses more than $40\%$ in the final year. What constant annual growth rate would take them from their starting value to their common ending value?

## Definition

Let $V_0>0$ be the initial value and $V_n>0$ the value after $n>0$ years. The **compound annual growth rate** (CAGR) is the rate $g>-1$ that satisfies $V_0(1+g)^n=V_n$. Thus
$$
g=\left(\frac{V_n}{V_0}\right)^{1/n}-1.
$$

## Examples

**Portfolio returns.** Both portfolios start at 100 per unit and make no distributions. Portfolio A grows by $10\%$ each year. Portfolio B reaches 260 at the end of year three, then falls back to A's level in year four.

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

**Geometric and arithmetic means.** Would the arithmetic average of the company's four year-over-year growth rates also be $20\%$?

Suppose annual rates $r_1,\ldots,r_n$ over $n$ full years account for the entire change, with $1+r_t>0$ each year. By [[compound-interest|compounding]],
$$
1+g=\left(\prod_{t=1}^n(1+r_t)\right)^{1/n}.
$$
Thus $1+g$ is the geometric mean of the annual growth factors $1+r_t$. The arithmetic–geometric mean inequality gives
$$
g\le\bar r=\frac1n\sum_{t=1}^n r_t.
$$
Equality holds only if all annual growth rates are identical. The software company's annual revenue growth rates were approximately $35\%$, $11.11\%$, $10\%$ and $25.67\%$. Their arithmetic mean was about $20.45\%$, above the CAGR.

**An approximation for small deviations.** When the annual growth rates are close together, their variance helps estimate how much the arithmetic mean exceeds the CAGR. Express the rates as decimals and define their variance over the $n$ years as
$$
\sigma^2=\frac1n\sum_{t=1}^n(r_t-\bar r)^2.
$$
When each $|r_t-\bar r|$ is small relative to $1+\bar r$, expand $\ln(1+r_t)$ to second order around $\bar r$. The deviations sum to zero, so the linear terms cancel when we take the average.
$$
\begin{aligned}
\ln(1+g)&=\frac1n\sum_{t=1}^n\ln(1+r_t)\\
&\approx\ln(1+\bar r)-\frac{\sigma^2}{2(1+\bar r)^2}.
\end{aligned}
$$
Exponentiating and retaining terms through second order gives
$$
g\approx\bar r-\frac{\sigma^2}{2(1+\bar r)}.
$$
If $|\bar r|$ is also small, this simplifies further to $g\approx\bar r-\sigma^2/2$.

Portfolio B's final-year return was well below the arithmetic mean of its four annual returns.
$$
\frac{|r_4-\bar r|}{1+\bar r}\approx52\%.
$$
Even the full second-order approximation gives a CAGR of about $11.91\%$, well above the exact rate of $10\%$.

**External cash flows.** The chart tracks the value per unit. If an investor's account balance doubles, has the investment earned a 100% return? An account starts with 100 yuan, earns nothing and receives another 100 yuan at year-end. Its balance doubles to 200 yuan while its investment return is zero.

To measure portfolio performance, divide the period at each external cash flow. The balance just before the flow closes one subperiod and the balance immediately after it opens the next. If the subperiod returns are $q_1,\ldots,q_k$, the cumulative time-weighted return is
$$
R_{\mathrm{TW}}=\prod_{j=1}^k(1+q_j)-1.
$$
A money-weighted return reflects the amounts and timing of the investor's cash flows. One method is to compute the internal rate of return on the dated cash flows from the investor's perspective. The initial investment and later contributions are outflows. Withdrawals and the ending liquidation value are inflows.

In the example, subtracting the final deposit of 100 yuan from the closing balance leaves the original 100 yuan. Both returns are zero.

**Endpoints.** The definition requires positive starting and ending values. If an investment starts with positive capital and falls to zero with no external cash flows, its cumulative return is $-100\%$. For a company that moves from a loss to a profit, compare the two earnings figures directly.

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
