+++
order = 36
catalog_order = 568
related = ["diversification", "portfolio-rebalancing", "yield-curve-and-duration", "margin-collateral", "two-layer-portfolio-protection"]
aliases = ["等风险贡献", "Equal risk contribution", "ERC"]
keywords = ["风险贡献占比", "逆波动率加权", "风险预算", "RPAR", "inverse volatility weighting", "risk budget", "risk share"]
passages = [
  { url = "/zh/notebook/risk-parity-all-weather/#nb-p04-risk-contribution", order = 273 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/risk-parity-all-weather/"
zh = "NB-P04 · 风险平价与全天候配置"
en = "NB-P04 · Risk Parity and All-Weather Portfolios"

[[references]]
author = "Sébastien Maillard, Thierry Roncalli and Jérôme Teiletche"
title = "On the Properties of Equally-Weighted Risk Contributions Portfolios (May 2009)"
url = "https://www.alternativesoft.com/Manual%20Portfolio%20Construction%20-%20Risk%20parity%20portfolio%20Roncalli%202009.pdf"
lang = "en"
locators = [{ locator = "§§ 2.1–2.2, eq. (1) and note 2", page = 4 }, { locator = "§§ 3.1–3.2, eqs. (2)–(3)", page = 5 }, { locator = "§ 3.2, unequal correlations", page = 6 }]

[[references]]
author = "Edward Qian"
title = "Risk Parity Portfolios · Efficient Portfolios Through True Diversification (2005)"
url = "https://www.panagora.com/wp-content/uploads/2011/09/PanAgora-Risk-Parity-Portfolios-Efficient-Portfolios-Through-True-Diversification.pdf"
lang = "en"
locators = [{ locator = "Eggs in one basket, note 3", page = 1 }, { locator = "Table 1, 1983–2004", page = 2 }]

[[references]]
author = "Evoke Advisors and ARIS"
title = "RPAR Risk Parity ETF and UPAR Ultra Risk Parity ETF · Q2 2022 Quarterly Review"
url = "https://rparetf.com/quarterly-reviews/Review--1658509638-RPARUPAR-Quarterly-Review-Q2-2022-revised2.pdf"
lang = "en"
locators = [{ locator = "Constructing a Risk Parity Portfolio", page = 4 }, { locator = "Target Asset Allocation, note 1", page = 7 }, { locator = "RPAR ETF Allocation & Asset Class Performance, note 1", page = 21 }, { locator = "RPAR ETF Performance Attribution", page = 22 }]
+++

# 风险平价

把六成资金投在股票上，四成买国债，股票就恰好承担了六成风险吗？如果用组合收益率的波动率衡量风险，答案取决于股债各自的波动率和两者收益率的相关性。假设股票和国债的年波动率分别为 $16\%$ 和 $4\%$，两者的收益率不相关，股票一项就贡献了组合波动率的 $97.3\%$。

**风险平价**把问题倒过来。要让股票和国债对组合波动率各贡献一半，资金该怎样分配？

## 定义

::: definition [风险平价] {#def-risk-parity}
预先选定 $n\ge2$ 类风险资产，以同一持有期内组合收益率的标准差 $\sigma_p>0$ 衡量风险，记第 $i$ 类资产对组合波动率的贡献为 $\mathrm{RC}_i$。本文所说的**风险平价**采用**等风险贡献**（equal risk contribution，ERC）的做法，即给各类资产分配相同的风险预算，选取多头权重，使各项风险贡献占比满足
$$
\frac{\mathrm{RC}_i}{\sigma_p}=\frac1n,\qquad i=1,\ldots,n.
$$
:::

::: definition [边际风险贡献] {#def-marginal-risk-contribution}
记第 $i$ 类资产的期初敞口与组合期初净资产之比为 $w_i$，这些权重组成向量 $w$。设各类资产在同一持有期内的简单收益率都有有限方差，[[diversification|协方差矩阵]]为 $\Sigma$。假设持有期内不调仓，存款和借款利率固定，且组合波动率满足
$$
\sigma_p(w)=\sqrt{w^\top\Sigma w}>0.
$$
改变 $w_i$ 时，其他风险资产的敞口保持不变。增持所需的资金来自现金或借款，减持所得则留作现金或用来还款。第 $i$ 类资产的**边际风险贡献**定义为
$$
\mathrm{MRC}_i=\frac{\partial\sigma_p}{\partial w_i}.
$$
:::

::: definition [风险贡献] {#def-risk-contribution}
以组合在给定持有期内的收益率标准差 $\sigma_p>0$ 衡量风险，记第 $i$ 类资产的期初敞口与组合期初净资产之比为 $w_i$。保持其他风险资产的敞口不变，第 $i$ 类资产的**风险贡献** $\mathrm{RC}_i$ 及其**风险贡献占比** $q_i$ 定义为
$$
\mathrm{RC}_i=w_i\frac{\partial\sigma_p}{\partial w_i},
\qquad q_i=\frac{\mathrm{RC}_i}{\sigma_p}.
$$
$\mathrm{RC}_i$ 与 $\sigma_p$ 单位相同，$q_i$ 是无量纲的比例。
:::

## 例子

**资金占比与风险贡献占比.**

开头的组合持有股票和国债，两项权重都为正。记两者的权重分别为 $w_S,w_B$，年波动率分别为 $\sigma_S,\sigma_B$。若股票收益率为 $R_S$，它对组合收益率的贡献就是 $w_SR_S$，这一项的标准差为 $w_S\sigma_S$。把两项收益贡献的标准差分别记为 $x,y$，则
$$
\begin{aligned}
x&=w_S\sigma_S=60\%\times16\%=9.6\%,\\
y&=w_B\sigma_B=40\%\times4\%=1.6\%.
\end{aligned}
$$

股票的加权波动率是国债的六倍。风险贡献也是六倍吗？由于股债收益率不相关，组合方差为 $\sigma_p^2=x^2+y^2$。对 $w_S$ 求偏导，再代入风险贡献的定义，得到
$$
\begin{aligned}
2\sigma_p\frac{\partial\sigma_p}{\partial w_S}&=2w_S\sigma_S^2,\\
\mathrm{RC}_S&=w_S\frac{w_S\sigma_S^2}{\sigma_p}
=\frac{x^2}{\sigma_p}.
\end{aligned}
$$
同理，国债的风险贡献为 $\mathrm{RC}_B=y^2/\sigma_p$。因此两项风险贡献之比是 $36:1$。组合年波动率约为 $9.73\%$，其中股票贡献约 $9.47$ 个百分点，占比为
$$
q_S=\frac{x^2}{x^2+y^2}=\frac{36}{37}\approx97.3\%.
$$

要让两项风险贡献相等，就要让 $x=y$。股票的波动率是国债的四倍，国债的权重就得是股票的四倍。若不借款，资金又全部投在这两项资产上，则
$$
w_S=\frac{\sigma_B}{\sigma_S+\sigma_B}=20\%,\qquad w_B=80\%.
$$
此时 $x=y=3.2\%$，组合年波动率为 $3.2\%\sqrt2\approx4.53\%$。两项各贡献约 $2.26$ 个百分点。

![上组为六成股票、四成国债，两者的风险贡献占比分别为 97.3% 和 2.7%。下组为两成股票、八成国债，两者的风险贡献各占一半。](#fig-1)
*股债收益率不相关，年波动率分别为 $16\%$ 和 $4\%$。每组的第一行比较资金占比，第二行比较风险贡献占比。横条的全长都代表 $100\%$，但两组的年波动率不同，上组为 $9.73\%$，下组为 $4.53\%$。*

在两成股票、八成国债的组合里，两项风险贡献相等。若股债同跌，两项造成的亏损也会相等吗？假设持有期内股票跌了 $20\%$，国债跌了 $10\%$。不计费用，组合收益率为
$$
0.2\times(-20\%)+0.8\times(-10\%)=-12\%.
$$
国债的跌幅只有股票的一半，投入的资金却是四倍，亏损额反倒是股票的两倍。

## 性质

**相关性与风险贡献.**

刚才算风险贡献时假定股债收益率不相关。如果收益率相关，组合方差中就多了协方差项。这一项该怎样分给股债两边？

先看有多类资产的情形。组合收益率 $R_p$ 中，存款或借款的利息在期初已经确定，不影响协方差。因此，第 $i$ 类资产的收益率 $R_i$ 与 $R_p$ 的协方差为
$$
\operatorname{Cov}(R_i,R_p)=\sum_j w_j\Sigma_{ij}=(\Sigma w)_i.
$$
由于 $\Sigma$ 对称，对组合方差求导得到
$$
\begin{aligned}
2\sigma_p\frac{\partial\sigma_p}{\partial w_i}&=2(\Sigma w)_i,\\
\mathrm{RC}_i&=\frac{w_i(\Sigma w)_i}{\sigma_p}.
\end{aligned}
$$
各项风险贡献之和恰好等于组合波动率。由此得到波动率的 Euler 分解
$$
\sum_i\mathrm{RC}_i=\frac{w^\top\Sigma w}{\sigma_p}=\sigma_p.
$$

回到股债组合。仍记 $x=w_S\sigma_S$、$y=w_B\sigma_B$，设股债收益率的相关系数为 $\rho$。组合方差为 $v=x^2+y^2+2\rho xy$。两项风险贡献占比分别为
$$
q_S=\frac{x^2+\rho xy}{v},\qquad q_B=\frac{y^2+\rho xy}{v}.
$$
两项各分得交叉项 $2\rho xy$ 的一半。求占比之差时，这两部分恰好抵消。
$$
q_S-q_B=\frac{x^2-y^2}{v}.
$$

只要 $x,y>0$ 且 $v>0$，两项风险贡献相等的条件仍是 $x=y$，也就是按波动率的倒数分配资金。如果 $\rho=-1$ 且 $x=y$，两项波动完全抵消，风险贡献占比就无从定义。

相关性仍会改变组合的总风险。保持两成股票、八成国债和各自的波动率不变，把 $\rho$ 从零调到 $0.5$，两项贡献仍各占一半，组合年波动率却从 $4.53\%$ 升到 $3.2\%\sqrt3\approx5.54\%$。

## 关联

**风险平价与杠杆.**

回到两成股票、八成国债的等风险组合。确定了股债仓位的比例，投资者还可以另定组合的目标波动率。假设融资利率固定，将各项风险资产的敞口同时调到原来的 $k$ 倍，$k>0$，则
$$
\sigma_p(kw)=k\sigma_p(w),\qquad
\mathrm{RC}_i(kw)=k\mathrm{RC}_i(w).
$$
因此，各项的风险贡献占比保持不变。

假设股债收益率不相关。投资者有 100 元自有资金，再借 100 元，按原比例用 40 元买股票、160 元买国债。两项敞口都翻了一倍，组合年波动率就从约 $4.53\%$ 升至约 $9.05\%$。若股债相关系数升至 $0.5$，即使不加杠杆，组合年波动率也有约 $5.54\%$。要维持 $9.05\%$ 的目标，总敞口就得从净资产的 2 倍降至约 $9.05/5.54\approx1.63$ 倍。

**基金报告中的敞口与损益.** 基金也可以通过[[futures-contract|期货合约]]或[[credit-spread-and-repo-funding|回购融资]]增加敞口。基金交易期货时，缴纳[[margin-collateral|保证金]]就能开仓，敞口则按合约名义金额计算。对同一种期货，持仓方向和合约张数给定后，盈亏取决于期货价格的变动。发生亏损时，基金还得备有现金用于结算。

RPAR Risk Parity ETF（`RPAR`）在 2022 年二季度报告第 7 页列出的长期目标敞口合计为净资产的 $120\%$。第 21 页列的是 6 月 30 日的实际敞口，合计为净资产的 $121.4\%$。其中美国国债期货的名义金额占净资产的 $37.1\%$。表中不再计入用作期货担保的现金，通胀保值国债另列。

报告第 4 页说明，基金选用久期较长的国债期货。对于现金流确定的债券，当收益率都上升 1 个基点时，[[yield-curve-and-duration|修正久期]]越长，价格跌幅通常越大。当利率上升恰逢股价下跌时，国债和股票两项持仓都可能亏损。

据第 22 页的收益归因表，按基金净值计算，`RPAR` 当季回报为 $-15.80\%$，其中全球股票和美国国债分别使回报降低了 $3.62$ 和 $2.76$ 个百分点。要估计季末的风险贡献占比，还得结合季末敞口和各类资产的波动率、相关系数。

## 补充

### 三项资产按波动率倒数加权

当资产多于两项时，按波动率倒数加权还能使各项风险贡献相等吗？记第 $i,j$ 两项资产收益率的相关系数为 $\rho_{ij}$。令各项的加权波动率 $w_i\sigma_i=c>0$，代入风险贡献公式可得
$$
q_i=\frac{c^2}{\sigma_p^2}\left(1+\sum_{j\ne i}\rho_{ij}\right).
$$
若所有资产两两之间的相关系数都相同，且组合波动率为正，各项风险贡献便相等。

现在取三项波动率相同的资产，按波动率倒数加权就是等权。假设前两项的收益率相关系数为 $0.5$，第三项与前两项的收益率都不相关。上式括号内的数依次为 $1.5,1.5,1$。三项风险贡献之比也就是 $1.5:1.5:1$，各占 $37.5\%,37.5\%,25\%$。

### 负的风险贡献

在六成股票、四成国债的例子中，$x=6y$。如果 $\rho=-0.5$，国债的风险贡献占比为
$$
q_B=\frac{1-3}{36+1-6}=-\frac{2}{31}.
$$
国债收益率与整个组合收益率的协方差为负，增持少量国债而不减持股票会降低组合波动率。股票的贡献占比因而超过 $100\%$，达到 $33/31$。

### 六四组合的历史估计

Edward Qian 在 2005 年的文章中用 Russell 1000 指数和 Lehman 综合债券指数代表美国股债市场。这个债券指数除国债外还包括其他债券。文章第 1 页注 3 说明，作者用 90 天期美国国库券的收益率作基准，全文采用超额收益率。1983 至 2004 年，股债超额收益率的年化波动率分别为 $15.1\%$ 和 $4.6\%$，相关系数为 $0.2$。代入六四组合的公式，股票的风险贡献占比约为 $92.7\%$，即文中取整后的 $93\%$。

其中有 44 个月，六四组合的月收益率落后于 90 天期美国国库券，差距超过 2 个百分点。据表 1，这 44 个月里，组合落后于国库券的部分平均有 $95.6\%$ 来自股票。前面的 $92.7\%$ 衡量的是股票对组合波动率的贡献占比，用的是整个样本期的协方差矩阵。

# risk parity

Suppose you invest 60% of your money in stocks and 40% in government bonds. Do stocks also account for 60% of the risk? If we measure risk by the volatility of portfolio returns, the answer depends on how volatile each asset is and how closely their returns move together. Suppose annual volatility is $16\%$ for stocks and $4\%$ for bonds. If their returns are uncorrelated, stocks account for $97.3\%$ of portfolio volatility.

**Risk parity** turns the question around. How should we allocate our money if we want stocks and bonds to contribute equally to portfolio volatility?

## Definition

::: definition [Risk parity] {#def-risk-parity}
For a given set of $n\ge2$ risky asset classes, measure risk by the standard deviation $\sigma_p>0$ of portfolio returns over a common holding period. Let $\mathrm{RC}_i$ be the contribution of asset class $i$ to portfolio volatility. The **equal risk contribution** (ERC) form of **risk parity** assigns each class the same risk budget. The aim is to choose long positions such that
$$
\frac{\mathrm{RC}_i}{\sigma_p}=\frac1n,\qquad i=1,\ldots,n.
$$
:::

::: definition [Marginal risk contribution] {#def-marginal-risk-contribution}
Let $w_i$ be the initial exposure to asset class $i$ as a fraction of initial net asset value, and let $w$ be the vector of these weights. Let $\Sigma$ be the [[diversification|covariance matrix]] of simple returns over a common holding period, assuming finite variances. Assume there is no rebalancing and borrowing and lending rates are fixed. We require positive portfolio volatility.
$$
\sigma_p(w)=\sqrt{w^\top\Sigma w}>0.
$$
Vary $w_i$ while holding all other risky exposures fixed. Fund purchases with cash or borrowing and use sales proceeds to replenish cash or repay debt. The **marginal risk contribution** of class $i$ is
$$
\mathrm{MRC}_i=\frac{\partial\sigma_p}{\partial w_i}.
$$
:::

::: definition [Risk contribution] {#def-risk-contribution}
Let $\sigma_p>0$ denote the standard deviation of portfolio returns over a given holding period. Let $w_i$ denote initial exposure to asset class $i$ as a fraction of initial net asset value. Holding all other risky exposures fixed, define the **risk contribution** $\mathrm{RC}_i$ and **share of risk** $q_i$ of asset class $i$ by
$$
\mathrm{RC}_i=w_i\frac{\partial\sigma_p}{\partial w_i},
\qquad q_i=\frac{\mathrm{RC}_i}{\sigma_p}.
$$
$\mathrm{RC}_i$ has the same units as $\sigma_p$, while $q_i$ is dimensionless.
:::

## Examples

**Capital weights and risk shares.**

The 60/40 portfolio holds long positions in stocks and government bonds. Write $w_S,w_B$ for their weights and $\sigma_S,\sigma_B$ for their annual volatilities. If stocks return $R_S$, their contribution to the portfolio return is $w_SR_S$, with standard deviation $w_S\sigma_S$. Denote the standard deviations of the two return contributions by $x$ and $y$. For this portfolio we get
$$
\begin{aligned}
x&=w_S\sigma_S=60\%\times16\%=9.6\%,\\
y&=w_B\sigma_B=40\%\times4\%=1.6\%.
\end{aligned}
$$

Stocks have six times the weighted volatility of bonds. Do they contribute six times as much risk? With zero correlation, portfolio variance is $\sigma_p^2=x^2+y^2$. Differentiating with respect to $w_S$ and applying the definition of risk contribution, we obtain
$$
\begin{aligned}
2\sigma_p\frac{\partial\sigma_p}{\partial w_S}&=2w_S\sigma_S^2,\\
\mathrm{RC}_S&=w_S\frac{w_S\sigma_S^2}{\sigma_p}
=\frac{x^2}{\sigma_p}.
\end{aligned}
$$
The same calculation for bonds gives $\mathrm{RC}_B=y^2/\sigma_p$. The ratio of stock to bond risk contributions is therefore $36:1$. Annual portfolio volatility is about $9.73\%$, of which stocks contribute about $9.47$ percentage points. Their share of risk is
$$
q_S=\frac{x^2}{x^2+y^2}=\frac{36}{37}\approx97.3\%.
$$

Equal contributions require $x=y$. Stocks are four times as volatile as bonds, so the portfolio needs four times as much money in bonds as in stocks. For a fully invested portfolio with no borrowing, the weights are
$$
w_S=\frac{\sigma_B}{\sigma_S+\sigma_B}=20\%,\qquad w_B=80\%.
$$
Now $x=y=3.2\%$, and annual portfolio volatility is $3.2\%\sqrt2\approx4.53\%$. Each asset contributes about $2.26$ percentage points.

![In the top pair, stocks and government bonds account for 60% and 40% of capital and 97.3% and 2.7% of risk. In the bottom pair, 20% in stocks and 80% in bonds split risk equally.](#fig-1)
*Stock and bond returns are uncorrelated, with annual volatilities of $16\%$ and $4\%$. The first bar in each pair shows capital weights and the second shows risk shares. Every bar spans $100\%$, but annual portfolio volatility is $9.73\%$ in the top panel and $4.53\%$ in the bottom panel.*

In the 20/80 portfolio the two assets contribute equally to risk. If both fall, will they also contribute equally to losses? Suppose stocks fall $20\%$ and bonds fall $10\%$ over the holding period. Before expenses, the portfolio return is
$$
0.2\times(-20\%)+0.8\times(-10\%)=-12\%.
$$
Bonds fall half as much in percentage terms, but the portfolio holds four times as much in bonds. The loss on bonds is twice the loss on stocks.

## Properties

**Correlation and risk contributions.**

So far the risk calculation has assumed zero correlation. When stock and bond returns are correlated, portfolio variance includes a covariance term. How do we split that term between stocks and bonds?

Consider a portfolio of $n$ risky asset classes. Any interest earned on cash or paid on debt is fixed at the start of the holding period and contributes nothing to covariance. The covariance between the return $R_i$ on class $i$ and the portfolio return $R_p$ is therefore
$$
\operatorname{Cov}(R_i,R_p)=\sum_j w_j\Sigma_{ij}=(\Sigma w)_i.
$$
Since $\Sigma$ is symmetric, differentiating portfolio variance gives
$$
\begin{aligned}
2\sigma_p\frac{\partial\sigma_p}{\partial w_i}&=2(\Sigma w)_i,\\
\mathrm{RC}_i&=\frac{w_i(\Sigma w)_i}{\sigma_p}.
\end{aligned}
$$
The contributions sum to portfolio volatility, giving the Euler decomposition
$$
\sum_i\mathrm{RC}_i=\frac{w^\top\Sigma w}{\sigma_p}=\sigma_p.
$$

With $x=w_S\sigma_S$, $y=w_B\sigma_B$ and stock–bond return correlation $\rho$, portfolio variance is $v=x^2+y^2+2\rho xy$. The risk shares are
$$
q_S=\frac{x^2+\rho xy}{v},\qquad q_B=\frac{y^2+\rho xy}{v}.
$$
Each numerator includes half the cross term $2\rho xy$. Subtracting one share from the other cancels this common term and leaves
$$
q_S-q_B=\frac{x^2-y^2}{v}.
$$

For $x,y>0$ and $v>0$, the contributions are equal precisely when $x=y$. This gives weights inversely proportional to volatility. If $\rho=-1$ and $x=y$, the portfolio has zero volatility and the risk shares are undefined.

Correlation still affects total risk. Keep the 20/80 weights and individual volatilities fixed but raise $\rho$ from zero to $0.5$. Each asset still accounts for half the risk, yet annual portfolio volatility rises from $4.53\%$ to $3.2\%\sqrt3\approx5.54\%$.

## Connections

**Risk parity and leverage.**

Return to the 20/80 portfolio. Risk parity fixes the ratio of the two exposures, leaving investors free to choose a separate volatility target. With a fixed funding rate, scaling all risky exposures by the same factor $k>0$ gives
$$
\sigma_p(kw)=k\sigma_p(w),\qquad
\mathrm{RC}_i(kw)=k\mathrm{RC}_i(w).
$$
The shares of risk stay the same.

Suppose stock and bond returns are uncorrelated. An investor with USD 100 borrows another USD 100 and invests USD 40 in stocks and USD 160 in bonds. Doubling both exposures raises annual volatility from about $4.53\%$ to $9.05\%$. If correlation rises to $0.5$, annual volatility before leverage rises to about $5.54\%$. To maintain the $9.05\%$ target, the investor would need to reduce total exposure from twice net asset value to about $9.05/5.54\approx1.63$ times net asset value.

**Exposure and return attribution.** Funds can also use [[futures-contract|futures contracts]] or [[credit-spread-and-repo-funding|repo funding]] to increase exposure. A fund posts [[margin-collateral|margin]] to open a futures position and measures exposure by the notional value of the contracts. For a given futures contract, the price change and the number of contracts held long or short determine the gain or loss. The fund needs cash to settle losses.

The Q2 2022 review of the RPAR Risk Parity ETF (`RPAR`) shows a long-term target exposure of $120\%$ of net asset value on page 7. Page 21 reports actual exposure of $121.4\%$ on June 30. The $37.1\%$ Treasury allocation represents the notional value of US Treasury futures. The table excludes cash pledged as collateral and lists inflation-protected Treasuries separately.

Page 4 describes the fund’s use of longer-duration Treasury futures. For bonds with fixed cash flows, a one-basis-point rise in yield generally causes a larger percentage price decline for a bond with a longer [[yield-curve-and-duration|modified duration]]. When yields rise and share prices fall, both Treasuries and equities can lose money.

The attribution table on page 22 reports a return of $-15.80\%$ for `RPAR` that quarter, based on net asset value. Global equities and Treasuries reduced the return by $3.62$ and $2.76$ percentage points, respectively. To estimate each asset class’s share of risk at quarter-end, we would need its exposure on that date along with estimates of asset volatilities and correlations.

## Supplements

### Inverse volatility weights with three assets

Does inverse volatility weighting still give equal risk contributions with more than two assets? Let $\rho_{ij}$ be the correlation between the returns on assets $i$ and $j$. Setting $w_i\sigma_i=c>0$ for every asset in the risk contribution formula gives
$$
q_i=\frac{c^2}{\sigma_p^2}\left(1+\sum_{j\ne i}\rho_{ij}\right).
$$
If all pairwise correlations are equal and portfolio volatility is positive, the contributions are equal.

Take three equally volatile assets. Inverse volatility weighting gives them equal weights. Suppose the first two returns have a correlation of $0.5$ and the third is uncorrelated with both. The expression in parentheses takes the values $1.5,1.5,1$, so the risk shares are $37.5\%,37.5\%,25\%$.

### Negative risk contributions

In the 60/40 example, $x=6y$. If $\rho=-0.5$, the bond share of risk is
$$
q_B=\frac{1-3}{36+1-6}=-\frac{2}{31}.
$$
Bond returns have negative covariance with the return on the portfolio as a whole. Adding a small amount to the bond position while keeping the stock position fixed reduces portfolio volatility. The stock share of risk therefore exceeds $100\%$, reaching $33/31$.

### A historical estimate for a 60/40 portfolio

In a 2005 paper, Edward Qian used the Russell 1000 Index and the Lehman Aggregate Bond Index to represent US stocks and bonds. The bond index included securities other than government bonds. As note 3 on page 1 explains, Qian measured returns in excess of the return on 90-day US Treasury bills. Over 1983–2004 these excess returns had annualized volatilities of $15.1\%$ for stocks and $4.6\%$ for bonds, with a correlation of $0.2$. These inputs give stocks a risk share of about $92.7\%$ in a 60/40 portfolio, which Qian rounded to $93\%$.

There were 44 months in which the 60/40 portfolio underperformed 90-day US Treasury bills by more than 2 percentage points. Table 1 reports that stocks accounted for an average of $95.6\%$ of the portfolio’s shortfall in those months. The $92.7\%$ share of volatility, by contrast, uses the covariance matrix for the entire sample.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[line cap=round,every node/.style={font=\normalsize,inner sep=1.2pt}]
\definecolor{stocks}{HTML}{006552}
\definecolor{debt}{HTML}{F3CE9D}
\definecolor{dtext}{HTML}{57321E}
\fill[stocks] (-1.44,5.68) rectangle (-1.04,6.02);
\node[anchor=west] at (-.92,5.85) {股票};
\fill[debt] (2.04,5.68) rectangle (2.44,6.02);
\node[anchor=west] at (2.56,5.85) {国债};
\node[anchor=west] at (-1.49,5.05) {原组合，年波动率 $9.73\%$};
\foreach \y/\x/\a/\b in {4.32/3.72/60/40,1.22/1.24/20/80,.38/3.1/50/50}{
  \fill[stocks] (0,{\y-.32}) rectangle (\x,{\y+.32});
  \fill[debt] (\x,{\y-.32}) rectangle (6.2,{\y+.32});
  \node[white] at ({.5*\x},\y) {$\a\%$};
  \node[dtext] at ({3.1+.5*\x},\y) {$\b\%$};
}
\fill[stocks] (0,3.16) rectangle (6.03243,3.80);
\fill[debt] (6.03243,3.16) rectangle (6.2,3.80);
\node[white] at (3.016,3.48) {$97.3\%$};
\draw[dtext,thin] (6.1162,3.42)--(6.1162,2.83)--(5.83,2.83);
\node[dtext,anchor=east] at (5.77,2.83) {$2.7\%$};
\draw[black!20] (-1.45,2.44)--(6.2,2.44);
\node[anchor=west] at (-1.49,1.96) {风险平价，年波动率 $4.53\%$};
\foreach \y in {4.32,1.22}{\node[anchor=east] at (-.12,\y) {资金};}
\foreach \y in {3.48,.38}{\node[anchor=east] at (-.12,\y) {风险};}
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[line cap=round,every node/.style={font=\normalsize,inner sep=1.2pt}]
\definecolor{stocks}{HTML}{006552}
\definecolor{debt}{HTML}{F3CE9D}
\definecolor{dtext}{HTML}{57321E}
\fill[stocks] (-1.44,5.68) rectangle (-1.04,6.02);
\node[anchor=west] at (-.92,5.85) {Stocks};
\fill[debt] (2.04,5.68) rectangle (2.44,6.02);
\node[anchor=west] at (2.56,5.85) {Govt. bonds};
\node[anchor=west] at (-1.49,5.05) {Initial volatility $9.73\%$};
\foreach \y/\x/\a/\b in {4.32/3.72/60/40,1.22/1.24/20/80,.38/3.1/50/50}{
  \fill[stocks] (0,{\y-.32}) rectangle (\x,{\y+.32});
  \fill[debt] (\x,{\y-.32}) rectangle (6.2,{\y+.32});
  \node[white] at ({.5*\x},\y) {$\a\%$};
  \node[dtext] at ({3.1+.5*\x},\y) {$\b\%$};
}
\fill[stocks] (0,3.16) rectangle (6.03243,3.80);
\fill[debt] (6.03243,3.16) rectangle (6.2,3.80);
\node[white] at (3.016,3.48) {$97.3\%$};
\draw[dtext,thin] (6.1162,3.42)--(6.1162,2.83)--(5.83,2.83);
\node[dtext,anchor=east] at (5.77,2.83) {$2.7\%$};
\draw[black!20] (-1.45,2.44)--(6.2,2.44);
\node[anchor=west] at (-1.49,1.96) {Risk parity volatility $4.53\%$};
\foreach \y in {4.32,1.22}{\node[anchor=east] at (-.12,\y) {Capital};}
\foreach \y in {3.48,.38}{\node[anchor=east] at (-.12,\y) {Risk};}
\end{tikzpicture}
```
