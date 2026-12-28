+++
order = 3
catalog_order = 499
related = ["black-scholes-formula", "put-call-parity", "option-greeks", "risk-neutral-measure", "levy-process"]
aliases = ["IV", "隐含波动率", "implied volatility", "波动率微笑", "volatility smile", "implied volatility and smile"]
keywords = ["波动率曲面", "波动率偏斜", "Volatility Skew", "VIX", "方差风险溢价", "variance risk premium"]
passages = [
  { url = "/notes/from-binomial-trees-to-black-scholes/#volatility-smile", order = 14 },
  { url = "/zh/notebook/credit-tail-risk-hedging/#nb-p05-tail-puts", order = 184 },
]

[[sources]]
collection = "notes"
url = "/zh/notes/from-binomial-trees-to-black-scholes/#volatility-smile"
url_en = "/en/notes/from-binomial-trees-to-black-scholes/#volatility-smile"
zh = "从二叉树到 Black–Scholes 与波动率微笑"
en = "From Binomial Trees to Black–Scholes and the Volatility Smile"

[[references]]
author = "Martin Haugh"
title = "The Black-Scholes Model"
url = "https://www.columbia.edu/~mh2078/FoundationsFE/BlackScholes.pdf"
lang = "en"
locators = [{ locator = "Equation (14) and the volatility surface", page = 3 }, { locator = "pp. 5–6 · Butterfly spreads and the risk-neutral density, equation (18)", page = 5 }, { locator = "The Greeks · Vega", page = 9 }]

[[references]]
author = "Jim Gatheral and Antoine Jacquier"
title = "Arbitrage-free SVI volatility surfaces"
url = "https://arxiv.org/pdf/1204.0646"
lang = "en"
locators = [{ locator = "§2.1 · Lemma 2.1", page = 3 }, { locator = "§2.2 · Butterfly arbitrage", page = 4 }]

[[references]]
author = "Scott Phillips"
title = "The VIX Index and Muted Volatility in 2022"
url = "https://www.cboe.com/insights/posts/the-vix-index-and-muted-volatility-in-2022/"
lang = "en"
locators = [{ locator = "Option Skew" }]

[[references]]
author = "Cboe Global Indices"
title = "Cboe Volatility Index Methodology"
url = "https://cdn.cboe.com/resources/indices/governance/Volatility_Index_Methodology_Cboe_Volatility_Index.pdf"
lang = "en"
locators = [{ locator = "§§2–3 · SPX and SPXW options", page = 4 }, { locator = "Appendix 3 · Calculation of the VIX Index", page = 14 }]

[[references]]
author = "Cboe Global Indices"
title = "Cboe Volatility Index Mathematics Methodology"
url = "https://cdn.cboe.com/resources/indices/governance/Cboe_Volatility_Index_Mathematics_Methodology.pdf"
lang = "en"
locators = [{ locator = "§4(a) · Single term", page = 5 }, { locator = "§4(b) · Constant maturity term", page = 8 }]

[[references]]
author = "Juan M. Londono"
title = "The Variance Risk Premium Around the World"
url = "https://www.federalreserve.gov/pubs/ifdp/2011/1035/ifdp1035.htm"
lang = "en"
locators = [{ locator = "International Finance Discussion Papers 1035 · Introduction" }]
+++

# 隐含波动率与波动率微笑

用 [[black-scholes-formula|Black–Scholes 公式]]给期权定价，要先给定波动率。若已知期权的市场报价，就可以把公式倒过来用。固定其余输入，试着找出能让模型价格等于报价的波动率。这样求出的就是这份期权的**隐含波动率**。

同一只股票的期权，即使同日到期，行权价不同，反推出的波动率也可能不同。有时隐含波动率在平值附近较低，往两侧逐渐升高。把这些点画出来，就能看到**波动率微笑**。

## 定义

::: definition [隐含波动率] {#def-iv}
**隐含波动率**（IV）是使指定模型的期权价格等于市场报价的年化波动率。以欧式[[call-option|看涨期权]]为例，固定标的现价 $S_0>0$、行权价 $K>0$ 和以年计的剩余期限 $T>0$。无风险利率 $r$ 和股息率 $q$ 均为按连续复利计的固定年率。记每股市场报价为 $C_{\mathrm{mkt}}$。本文将 Black–Scholes 隐含波动率 $\sigma_{\mathrm{imp}}$ 定义为下式的正解
$$
C_{\mathrm{BS}}(\sigma_{\mathrm{imp}})=C_{\mathrm{mkt}}.
$$
:::

::: definition [波动率微笑] {#def-smile}
固定估值时点、标的资产、到期日和定价模型，以行权价为横轴、隐含波动率为纵轴。行权价接近标的现价时，期权接近平值。本文把平值附近较低、两侧较高的曲线称为**波动率微笑**。两侧可以不对称。

隐含波动率曲线随行权价变化的倾斜程度称为**波动率偏斜**。把不同到期日的曲线沿期限方向排列，就得到**波动率曲面**。
:::

## 例子

**从期权报价到微笑曲线.**

假设股价为 100 美元，利率和股息率均为零。三份欧式看涨期权都在三个月后到期，取 $T=0.25$。行权价分别为 90、100 和 110 美元，每股报价依次为 11.32、3.99 和 1.53 美元。

先看行权价为 100 美元的期权。用 19% 的波动率试算，模型价格约为 3.79 美元，低于报价。由于看涨期权价格随波动率上升，我们把波动率调高到 21%。这时模型价格约为 4.19 美元，又高于报价。逐步缩小试算区间，得到约 20% 的隐含波动率。对另外两份期权作同样的计算，得到图中两侧的点。

![行权价 90、100、110 美元对应的隐含波动率约为 25%、20%、24%。另画一条低行权价处较高的偏斜曲线和一条 20% 的水平线作比较。](#fig-smile)
*圆点由三份报价反推得出，实线只示意微笑的形状。虚线画的是另一种情形，行权价越低，隐含波动率越高。水平点线表示所有行权价共用一个波动率。*

图中虚线所示的偏斜在 S&P 500 指数期权中很常见。允许指数向下跳跃的模型可以产生这样的偏斜，单凭曲线的形状还无法断定成因。

**财报公布前后.** 前面比较的是同一天里不同行权价的期权。现在换一份欧式看涨期权，看看同一份合约在财报公布前后两个交易日的价格怎样变化。仍取行权价 100 美元，利率和股息率均为零，按一年 252 个交易日折算期限。

财报公布前，股价为 100 美元，距离到期还有 5 个交易日。若隐含波动率为 60%，期权约值 3.37 美元。

下一个交易日，财报已经公布，股价涨到 102 美元。用新股价和剩余 4 个交易日的期限重估，暂时沿用 60% 的波动率，期权约值 4.15 美元。若隐含波动率降到 25%，期权就只值 2.51 美元。

股价涨了，看涨期权反而跌了。按这个次序重估，股价和期限的变化合计让期权升值了约 0.78 美元，波动率回落又让它贬值了约 1.64 美元。[[option-greeks|Vega]] 适合估计波动率小幅变动的影响，这里的变动很大，所以直接用定价公式重算。

## 性质

**反解条件与无套利约束.**

**正解的存在与唯一性.** 试算时之所以能逐步缩小区间，是因为在上述条件下，欧式看涨期权的 Black–Scholes 价格随波动率连续且严格递增。波动率趋于零时，价格趋于下界。波动率趋于无穷大时，价格趋于上界。只有报价严格介于这两个极限之间，才能解出有限的正波动率。此时解是唯一的。
$$
\bigl(S_0e^{-qT}-Ke^{-rT}\bigr)^+
<C_{\mathrm{mkt}}<S_0e^{-qT}.
$$
若报价恰好等于下界，对应的波动率为零。

**同一到期日.** 即使每份期权都能单独解出隐含波动率，这些报价放在一起也未必符合无套利要求。固定标的和到期日，记行权价为 $K$ 的欧式看涨期权价格为 $C(K)$。提高行权价不会增加买方的到期所得。因此在无摩擦、无套利的市场中，$C(K)$ 不会随 $K$ 增大而上升。

再看三个等间距的行权价。记中间行权价为 $K$，间距为 $h>0$。两侧的看涨期权各买一份，中间的卖两份，构成蝶式价差。记到期股价为 $S_T$，这个组合的到期支付为 $(h-|S_T-K|)^+$。由于到期支付始终非负，组合今天的价格也不能为负。
$$
C(K-h)-2C(K)+C(K+h)\ge 0.
$$
用前面的三份报价计算，组合成本为 $11.32-2\times3.99+1.53=4.87$ 美元。对任意三档等间距的行权价都有这个限制，因此看涨期权价格曲线必须是凸的。

如果知道整条无套利价格曲线，我们还能从中推断到期股价的风险中性分布。若把行权价稍微抬高，原本不会行权的买方不受影响。对仍会行权的买方，到期所得减少的金额恰好等于行权价的增幅。

设到期股价在[[risk-neutral-measure|风险中性测度]] $Q$ 下有连续密度 $f_T$。期权价格是 $Q$ 下到期支付的折现期望。当行权价的增幅趋于零时，到期股价落在新旧行权价之间的概率也趋于零。因此，价格曲线的斜率反映了看涨期权到期时有正支付的概率。再求一次导数，就得到 Breeden–Litzenberger 公式。
$$
\begin{aligned}
C'(K)&=-e^{-rT}Q(S_T>K),\\
f_T(K)&=e^{rT}C''(K).
\end{aligned}
$$
这里要对整条价格曲线求导，保留隐含波动率随行权价的变化。只凭前面的三份报价，无法唯一确定到期股价的风险中性密度。

**不同到期日.** 在利率和股息率都不变的假设下，远期价格 $F_T=S_0\mathrm e^{(r-q)T}$ 仍可能随期限而变。为了使行权价相对远期价格的位置相同，比较时固定 $k=\ln(K/F_T)$。记这一档期权的总隐含方差为
$$
w(k,T)=T\sigma_{\mathrm{imp}}^2(k,T).
$$
无套利要求 $w(k,T)$ 随 $T$ 增大而不减。年化隐含波动率本身却可以下降。

## 关联

**VIX 与方差风险溢价.**

前面的 $w(k,T)$ 来自一个行权价。Cboe 的 VIX 综合多档 S&P 500 指数期权的报价，衡量未来 30 个日历日的年化隐含波动率。计算时，把符合条件的 SPX 和 SPXW 期权按到期日分成两组，分别算出近、远两个期限的总方差 $W(T)$，再插值到 30 天。

对其中一个期限 $T$，记 $F_T$ 为由期权报价推得的远期指数水平，$K_0$ 为不超过 $F_T$ 的最高挂牌行权价。每个入选行权价 $K_i$ 对应一个价格 $M_i$。低于 $K_0$ 时取看跌期权的买卖报价中点，高于 $K_0$ 时取看涨期权的买卖报价中点，在 $K_0$ 处取两个中点的平均值。

用该期限按连续复利计的无风险年利率 $r$ 计算总方差
$$
\begin{aligned}
W(T)={}&2\mathrm e^{rT}\sum_i\frac{\Delta K_i}{K_i^2}M_i\\
&-\left(\frac{F_T}{K_0}-1\right)^2.
\end{aligned}
$$
对内部各档，$\Delta K_i=(K_{i+1}-K_{i-1})/2$，两端则取与相邻一档的距离。

两个期限 $T_1,T_2$ 均按剩余分钟数折算成年，一年取 525,600 分钟。记 $\tau=30/365$，其中 $T_1\le\tau\le T_2$。先对两组总方差作线性插值，再将结果年化，就得到
$$
\begin{aligned}
\lambda&=\frac{T_2-\tau}{T_2-T_1},\\
W_{30}&=\lambda W(T_1)+(1-\lambda)W(T_2),\\
\mathrm{VIX}&=100\sqrt{W_{30}/\tau}.
\end{aligned}
$$
VIX 报 20，表示年化波动率为 20%。要比较方差，可以用 $(\mathrm{VIX}/100)^2$ 近似衡量这 30 天在风险中性测度下的预期年化方差。

这 30 天的年化实现方差 $R$ 要到期末才能观察到。在估值日，我们可以分别在风险中性测度 $Q$ 和现实概率测度 $P$ 下求它的期望。按一种常用约定，**方差风险溢价**为
$$
\mathrm{VRP}=\mathbb E_Q[R]-\mathbb E_P[R].
$$
两个期望都以估值日已知的信息为准。若用事后观察到的 $R$ 替换第二项，算出的差额还会包含预测误差 $\mathbb E_P[R]-R$。

# implied volatility and the volatility smile

The [[black-scholes-formula|Black–Scholes formula]] takes volatility as an input. Given an option quote, we can work backward. Holding the other inputs fixed, we look for the volatility that makes the model price match the quote. This is the option’s **implied volatility** (IV).

Even options on the same stock with the same expiry can imply different volatilities at different strikes. Sometimes IV is lowest near the money and rises on both sides. Plotting it against strike reveals a **volatility smile**.

## Definition

::: definition [Implied volatility] {#def-iv}
**Implied volatility** (IV) is the annualized volatility that makes a specified model reproduce an option quote. For a European [[call-option|call]], fix the spot price $S_0>0$, strike $K>0$ and time to expiry $T>0$ in years. Take the risk-free rate $r$ and dividend yield $q$ to be constant, continuously compounded annual rates. Given a quote $C_{\mathrm{mkt}}$ per share, we define the Black–Scholes implied volatility $\sigma_{\mathrm{imp}}$ as the positive solution of
$$
C_{\mathrm{BS}}(\sigma_{\mathrm{imp}})=C_{\mathrm{mkt}}.
$$
:::

::: definition [Volatility smile] {#def-smile}
Fix the valuation time, underlying, expiry and pricing model. Plot implied volatility against strike. Here we use **volatility smile** for a curve that is lower near the money and higher in both wings. The wings need not be symmetric.

The slope across strikes is the **volatility skew**. Combining the curves for different expiries gives a **volatility surface**.
:::

## Examples

**From option quotes to a smile.**

Suppose the stock trades at USD 100, with zero interest rates and no dividends. Three European calls expire in three months, so $T=0.25$. At strikes of USD 90, 100 and 110, the quotes per share are USD 11.32, 3.99 and 1.53, respectively.

Start with the USD 100 strike. At 19% volatility, the model gives about USD 3.79, below the quote. A higher volatility raises the call price. Trying 21% gives USD 4.19, above the quote. Narrowing the interval puts IV at about 20%. Repeating the calculation for the other two calls gives the outer points in the figure.

![At strikes of USD 90, 100 and 110, the respective implied volatilities are about 25%, 20% and 24%. A downward skew and a flat 20% line are shown for comparison.](#fig-smile)
*The dots show implied volatilities computed from the three quotes. The solid line illustrates the shape of the smile. The dashed curve shows a different pattern, with higher IV at lower strikes. The dotted line assumes constant volatility.*

The skew illustrated by the dashed curve is common in S&P 500 index options. A model with downward jumps can produce such a skew, but the shape alone does not identify its cause.

**An earnings announcement.** Instead of comparing strikes on the same day, consider a different European call and follow its price over two trading days. The strike is USD 100, interest rates and dividend yields are zero, and we use 252 trading days per year.

Just before the earnings announcement, the stock trades at USD 100. With five trading days left and IV at 60%, the call is worth about USD 3.37.

By the next trading day, the company has reported earnings and the stock has risen to USD 102. With four trading days left, the call would be worth USD 4.15 at the old 60% volatility. If IV falls to 25%, the call is worth only USD 2.51.

The stock has risen but the call has fallen in value. In this calculation, the stock move and the passage of time together add about USD 0.78 to the call price. The drop in IV then reduces it by about USD 1.64. [[option-greeks|Vega]] approximates the effect of a small change in volatility. For a move this large, we reprice the call directly.

## Properties

**Inverting the formula and checking for arbitrage.**

**Existence and uniqueness.** We could narrow the interval in the example because the Black–Scholes price of a European call is continuous and strictly increasing in volatility. Under the assumptions in the definition, the price approaches its lower bound as volatility tends to zero and its upper bound as volatility tends to infinity. A unique finite positive solution exists if and only if
$$
\bigl(S_0e^{-qT}-Ke^{-rT}\bigr)^+
<C_{\mathrm{mkt}}<S_0e^{-qT}.
$$
The lower bound corresponds to zero volatility.

**Across strikes.** Each quote may admit an implied volatility even when the quotes together allow arbitrage. Fix the underlying and expiry, and let $C(K)$ be the price of a European call with strike $K$. A higher strike can never increase the payoff. In a frictionless market without arbitrage, $C(K)$ must therefore be nonincreasing.

For three equally spaced strikes, buy one call at each outer strike and sell two at the middle strike. This butterfly spread pays $(h-|S_T-K|)^+$ at expiry, where $K$ is the middle strike and $h>0$ the spacing. Its payoff is nonnegative, so its price today must satisfy
$$
C(K-h)-2C(K)+C(K+h)\ge 0.
$$
At the three strikes in our example, the spread costs $11.32-2\times3.99+1.53=4.87$ dollars. The inequality applies to every equally spaced triple of strikes, so the call price curve must be convex.

The full arbitrage-free call price curve tells us more. Consider a small increase in the strike. A buyer who would not have exercised the call is unaffected. A buyer who still exercises receives less by exactly the increase in the strike.

Suppose the stock price at expiry has a continuous density $f_T$ under the [[risk-neutral-measure|risk-neutral measure]] $Q$. The call price is the discounted expected payoff under $Q$. As the strike increment shrinks to zero, so does the probability that the stock finishes between the two strikes. The slope of the price curve thus reflects the probability that the call pays off. Differentiating again gives the Breeden–Litzenberger identity.
$$
\begin{aligned}
C'(K)&=-e^{-rT}Q(S_T>K),\\
f_T(K)&=e^{rT}C''(K).
\end{aligned}
$$
Both derivatives are taken along the entire price curve, allowing implied volatility to vary with strike. The three quotes in the example alone cannot uniquely determine the risk-neutral density at expiry.

**Across maturities.** Even with constant interest rates and dividend yields, the forward price $F_T=S_0\mathrm e^{(r-q)T}$ can vary with maturity. To compare strikes at the same position relative to the forward, fix $k=\ln(K/F_T)$. Total implied variance at that strike is
$$
w(k,T)=T\sigma_{\mathrm{imp}}^2(k,T).
$$
Absence of arbitrage requires $w(k,T)$ to be nondecreasing in $T$, even though annualized IV may fall.

## Connections

**VIX and the variance risk premium.**

The quantity $w(k,T)$ comes from a single strike. Cboe’s VIX combines S&P 500 index option quotes across strikes to measure annualized implied volatility over the next 30 calendar days. Eligible SPX and SPXW options are grouped by expiry. The calculation uses total variance $W(T)$ for each of two expiries and interpolates between them to obtain a 30-day figure.

For one expiry $T$, let $F_T$ be the forward index level implied by option quotes and $K_0$ the highest listed strike at or below $F_T$. For each selected strike $K_i$, use the put bid–ask midpoint below $K_0$, the call bid–ask midpoint above $K_0$ and the average of the two midpoints at $K_0$. Denote the resulting price by $M_i$.

With $r$ the continuously compounded annual risk-free rate for this maturity, total variance is
$$
\begin{aligned}
W(T)={}&2\mathrm e^{rT}\sum_i\frac{\Delta K_i}{K_i^2}M_i\\
&-\left(\frac{F_T}{K_0}-1\right)^2.
\end{aligned}
$$
For interior strikes, $\Delta K_i=(K_{i+1}-K_{i-1})/2$. At each end, use the distance to the adjacent strike.

Express the two times to expiry $T_1,T_2$ in years by dividing the minutes to expiry by 525,600. Let $\tau=30/365$, with $T_1\le\tau\le T_2$. Linear interpolation of total variance followed by annualization gives
$$
\begin{aligned}
\lambda&=\frac{T_2-\tau}{T_2-T_1},\\
W_{30}&=\lambda W(T_1)+(1-\lambda)W(T_2),\\
\mathrm{VIX}&=100\sqrt{W_{30}/\tau}.
\end{aligned}
$$
A VIX reading of 20 represents 20% annualized volatility. The quantity $(\mathrm{VIX}/100)^2$ approximates the risk-neutral expectation of annualized variance over those 30 days.

We can observe the annualized realized variance $R$ for that period only after it ends. On the valuation date, we can form expectations of $R$ under the risk-neutral measure $Q$ and the physical measure $P$. One convention defines the **variance risk premium** as
$$
\mathrm{VRP}=\mathbb E_Q[R]-\mathbb E_P[R].
$$
Both expectations use information available on the valuation date. Substituting the eventual value of $R$ for the second expectation adds the forecast error $\mathbb E_P[R]-R$ to the difference.

# 图源 / Figure sources

```tikz fig-smile zh
\begin{tikzpicture}[>=Stealth,x=1cm,y=1cm,every node/.style={font=\large,inner sep=2pt}]
\definecolor{leaf}{HTML}{106856}
\definecolor{ink}{HTML}{4A5769}
\definecolor{rust}{HTML}{A34522}
\draw[ink,->] (0,0)--(8.05,0) node[right] {$K$};
\draw[ink,->] (0,0)--(0,4.92) node[above] {IV};
\foreach \x/\v in {.85/90,3.8/100,6.75/110}{
 \draw[ink] (\x,0)--(\x,-.13) node[below] {$\v$};
}
\foreach \y/\val in {1.0/20,3.5/25}{
 \draw[ink] (0,\y)--(-.11,\y) node[left] {$\val\%$};
}
\draw[ink,densely dotted,thick] (0,1)--(7.65,1);
\draw[leaf,very thick] (.85,3.5) .. controls (2.1,1.32) and (2.85,1) .. (3.8,1) .. controls (4.7,1) and (5.65,1.32) .. (6.75,3);
\draw[rust,thick,dashed] (.85,4.42) .. controls (2,3.3) and (4,2.47) .. (6.75,2.02);
\node[text=rust,anchor=west] at (2.74,3.82) {偏斜示意};
\foreach \x/\y in {.85/3.5,3.8/1,6.75/3}{\fill[leaf] (\x,\y) circle (3.2pt);}
\node[text=leaf,anchor=south] at (6.75,3.08) {$24\%$};
\node[text=leaf] at (3.8,.48) {$20\%$};
\end{tikzpicture}
```

```tikz fig-smile en
\begin{tikzpicture}[>=Stealth,x=1cm,y=1cm,every node/.style={font=\large,inner sep=2pt}]
\definecolor{leaf}{HTML}{106856}
\definecolor{ink}{HTML}{4A5769}
\definecolor{rust}{HTML}{A34522}
\draw[ink,->] (0,0)--(8.05,0) node[right] {$K$};
\draw[ink,->] (0,0)--(0,4.92) node[above] {IV};
\foreach \x/\v in {.85/90,3.8/100,6.75/110}{
 \draw[ink] (\x,0)--(\x,-.13) node[below] {$\v$};
}
\foreach \y/\val in {1.0/20,3.5/25}{
 \draw[ink] (0,\y)--(-.11,\y) node[left] {$\val\%$};
}
\draw[ink,densely dotted,thick] (0,1)--(7.65,1);
\draw[leaf,very thick] (.85,3.5) .. controls (2.1,1.32) and (2.85,1) .. (3.8,1) .. controls (4.7,1) and (5.65,1.32) .. (6.75,3);
\draw[rust,thick,dashed] (.85,4.42) .. controls (2,3.3) and (4,2.47) .. (6.75,2.02);
\node[text=rust,anchor=west] at (2.74,3.82) {Illustrative skew};
\foreach \x/\y in {.85/3.5,3.8/1,6.75/3}{\fill[leaf] (\x,\y) circle (3.2pt);}
\node[text=leaf,anchor=south] at (6.75,3.08) {$24\%$};
\node[text=leaf] at (3.8,.48) {$20\%$};
\end{tikzpicture}
```
