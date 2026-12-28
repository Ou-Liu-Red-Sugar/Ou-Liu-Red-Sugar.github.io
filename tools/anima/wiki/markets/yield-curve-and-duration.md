+++
order = 11
catalog_order = 507
related = ["discounted-cash-flow", "wacc-and-discount-rate", "option-greeks", "drawdown-and-holding-capacity", "credit-spread-and-repo-funding"]
aliases = ["债券凸性"]
keywords = ["到期收益率", "YTM", "修正久期", "DV01", "即期利率曲线", "零息利率", "Macaulay 久期", "每基点价值", "price value of a basis point"]
passages = [
  { url = "/learning/stochastic.pdf#page=175", order = 136 },
  { url = "/zh/notebook/global-macro-cross-asset/#nb-p03-common-factor", order = 216 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/global-macro-cross-asset/"
zh = "NB-P03 · 全球宏观与跨资产配置"
en = "NB-P03 · Global Macro and Cross-Asset"

[[sources]]
collection = "notes"
url = "/learning/stochastic.pdf#page=175"
zh = "随机过程与金融市场 PDF"
en = "Stochastic Processes and Financial Markets PDF"

[[references]]
author = "Bank of England"
title = "Notes on the Bank of England UK Yield Curves"
url = "https://www.bankofengland.co.uk/-/media/boe/files/statistics/yield-curves/yield-curve-terminology-and-concepts.pdf?hash=FB7E974604FAE37155E0E649C70B2F2AF3FDD4CF&la=en"
lang = "en"
locators = [{ locator = "p. 3, nominal zero coupon yields and footnote 4", page = 3 }]

[[references]]
author = "CFA Institute"
title = "Yield-Based Bond Duration Measures and Properties"
url = "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/yield-based-bond-duration-measures-and-properties"
lang = "en"
locators = [{ locator = "Macaulay duration, modified duration and price value of a basis point" }]

[[references]]
author = "CFA Institute"
title = "Yield-Based Bond Convexity and Portfolio Properties"
url = "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/yield-based-bond-convexity-and-portfolio-properties"
lang = "en"
locators = [{ locator = "Convexity adjustment and full price" }]

[[references]]
author = "CFA Institute"
title = "Curve-Based and Empirical Fixed-Income Risk Measures"
url = "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/curve-based-and-empirical-fixed-income-risk-measures"
lang = "en"
locators = [{ locator = "Overview · Benchmark yield curve shifts and key rate duration" }]

[[references]]
author = "CFA Institute"
title = "Interest Rate Risk and Return"
url = "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/interest-rate-risk-and-return"
lang = "en"
locators = [{ locator = "Coupon reinvestment and the realized return" }]

[[references]]
author = "Andreas Fuster, David Lucca and James Vickery"
title = "Mortgage-Backed Securities, Federal Reserve Bank of New York Staff Report 1001"
url = "https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr1001.pdf"
lang = "en"
locators = [{ locator = "p. 10, Section 4.1, prepayment risk", page = 12 }]

[[references]]
author = "Board of Governors of the Federal Reserve System"
title = "Review of the Federal Reserve’s Supervision and Regulation of Silicon Valley Bank"
url = "https://www.federalreserve.gov/publications/files/svb-review-20230428.pdf"
lang = "en"
locators = [{ locator = "p. 4, March 8–9", page = 18 }, { locator = "pp. 21–22, HTM and AFS portfolios", page = 35 }, { locator = "p. 23, AFS sale and Figure 9", page = 37 }]
+++

# 收益率曲线、久期与凸性

一只债券一年后付息，两年后还本并付最后一次利息。把这两笔钱折回今天，可以分别用一年期和两年期的利率。可是这只债券的报价通常只列一个到期收益率。它和这两个利率有什么关系？

**收益率曲线**的横轴是剩余期限，纵轴是相应期限的收益率。给这只债券定价时，我们用的是即期利率曲线。按曲线上的一年期和两年期利率分别折现，两笔现值相加就得到债券的全价，即包含应计利息的价格。若两笔钱都用同一个利率折现，能算出同样全价的利率就是**到期收益率**。

如果到期收益率变了，这只债券的价格会变多少？把这只债券在不同到期收益率下的价格画成曲线，就能用曲线的斜率估算收益率小幅变动时的价格变化。这是**修正久期**的用途。变动大些，曲线的弯曲程度也会影响估算，这时还要看**凸性**。

## 定义

::: definition [收益率曲线] {#def-yield-curve}
在同一估值日，**收益率曲线**表示债券收益率与剩余期限的关系。用来绘制曲线的债券在币种、信用风险和计息口径等方面应当可比。

**即期利率曲线**给出各期限零息债券的到期收益率。按年复利计，若 $t$ 年期即期利率为 $s(t)>-1$，则 $t$ 年后收到 1 元的现值为

$$
Z(t)=[1+s(t)]^{-t}.
$$
:::

::: definition [到期收益率] {#def-ytm}
设一只债券的全价为 $B>0$，在 $t_k>0$ 年后支付 $c_k>0$，付款金额和日期均已确定。按每年复利 $m$ 次报价，使全部付款的现值之和等于全价的年化利率 $y>-m$ 称为**到期收益率**（YTM），即

$$
B(y)=\sum_k\frac{c_k}{(1+y/m)^{mt_k}}=B.
$$
:::

::: definition [Macaulay 久期] {#def-macaulay-duration}
设一只债券在 $t_k$ 年后支付 $c_k$，到期收益率 $y$ 每年复利 $m$ 次。按该收益率折现，第 $k$ 笔付款的现值为 $V_k$。**Macaulay 久期**是各笔付款时间的加权平均数，单位为年。每笔付款的权重是其现值占债券全价的比例。

$$
V_k=\frac{c_k}{(1+y/m)^{mt_k}},\qquad
D_{\mathrm{Mac}}=\frac{\sum_k t_kV_k}{\sum_k V_k}.
$$
:::

::: definition [修正久期] {#def-modified-duration}
固定估值日和各笔现金流，记债券全价为年化到期收益率 $y$ 的函数 $B(y)$。**修正久期**衡量全价对到期收益率的一阶敏感度，定义为

$$
D_{\mathrm{mod}}=-\frac{B'(y)}{B(y)}.
$$
:::

::: definition [凸性] {#def-convexity}
固定估值日和各笔现金流，记债券全价为年化到期收益率 $y$ 的函数 $B(y)$。债券的**凸性**衡量全价对到期收益率的二阶敏感度，定义为

$$
C=\frac{B''(y)}{B(y)}.
$$
:::

::: definition [每基点价值] {#def-dv01}
一个基点等于 0.01 个百分点。对持有固定现金流债券的投资者，**每基点价值**（DV01）表示到期收益率上升一个基点时，持仓市值按一阶近似会减少多少。本文按正数报告。记 $B(y)$ 为按全价计算的持仓市值，$y$ 为用小数表示的年化到期收益率，则

$$
\mathrm{DV01}=-B'(y)\times10^{-4}.
$$
:::

## 例子

**两笔付款与一个到期收益率.**

开头的债券面值 100 美元，每年付息 4 美元。假设恰好还剩两年到期，没有应计利息，未来两笔款项都能按期足额收到。按年复利计，一年期和两年期即期利率分别为 $3\%$ 和 $5\%$。以美元计，债券的全价为

$$
B=\frac4{1.03}+\frac{104}{1.05^2}\approx98.2146.
$$

两笔付款改用同一个利率折现，仍要得到这个全价。解方程

$$
\frac4{1+y}+\frac{104}{(1+y)^2}=B
$$

得到 $y\approx4.9597\%$。到期时收到的本息共 104 美元。这笔付款的现值占了全价的绝大部分，因此到期收益率更接近两年期利率。

![一年后收 4 美元，两年后收 104 美元。按各期即期利率折现得 3.88 和 94.33 美元，统一按到期收益率折现得 3.81 和 94.40 美元，两行合计均约为 98.21 美元。](#fig-payments)
*上排用两个期限的即期利率，下排统一用到期收益率。改用同一个利率后，第一笔付款的现值减少，第二笔付款的现值增加，增减的金额恰好相抵。*

投资者若持有债券到期，便可以把第一笔利息再投资一年。若再投资利率等于买入时的到期收益率，这两年的年化复合回报率就等于这个收益率。

**两种久期.** 计算 Macaulay 久期时，用图中下排按到期收益率折现的两笔现值。由于第一笔利息在到期前一年就能收到，平均收款时间略短于两年。

$$
D_{\mathrm{Mac}}\approx
\frac{1\times3.81+2\times94.40}{98.21}
\approx1.961\ \text{年}.
$$

收款时间为何会影响价格对收益率的敏感度？对每笔按到期收益率折现的现值求导，得到

$$
V_k'(y)=-\frac{t_k V_k}{1+y/m}.
$$

在现值相同的情况下，收款时间越晚，现值对收益率越敏感。由于全价是各笔现值之和，把上式代入修正久期的定义，就能看出两种久期的关系。

$$
D_{\mathrm{mod}}=\frac{D_{\mathrm{Mac}}}{1+y/m}.
$$

本例 $m=1$，修正久期约为 1.869 年。

## 性质

**三十年期零息债券的价格变动.**

一只零息债券在 30 年后一次支付 100 美元，Macaulay 久期就是 30 年。仍按年复利计，若到期收益率为 $4\%$，由 $B(y)=100(1+y)^{-30}$ 得

$$
\begin{aligned}
B(0.04)&\approx30.83\ \text{美元},\\
D_{\mathrm{mod}}&=\frac{30}{1.04}\approx28.85\ \text{年},\\
C&=\frac{30\times31}{1.04^2}\approx859.84\ \text{年}^2.
\end{aligned}
$$

按这 100 美元面值计算，$\mathrm{DV01}=B D_{\mathrm{mod}}\times10^{-4}\approx0.089$ 美元。收益率从 $4\%$ 升到 $4.01\%$，价格大约就会下降这么多。

若收益率从 $y$ 变为 $y+\Delta y$，在同一估值日把全价对 $y$ 作二阶 Taylor 展开，得到

$$
\frac{\Delta B}{B}\approx
-D_{\mathrm{mod}}\Delta y+\frac12 C(\Delta y)^2.
$$

这里 $\Delta y$ 用小数表示。第一项给出沿切线估算的价格变动率。这只债券的凸性为正，无论收益率上升还是下降，第二项都会上调估计价格。

下图把这只零息债券的剩余期限固定在 30 年，横轴改用到期收益率，纵轴是相应的全价。

![以 4% 为起点，收益率降到 2% 时，只计久期、再计凸性、直接折现的价格分别为 48.62、53.92、55.21 美元。升到 6% 时分别为 13.04、18.35、17.41 美元。](#fig-1)
*在到期收益率为 4% 处，三种算法得出的全价相同。虚线只计久期，点线加上凸性修正，实线按各个收益率重新折现。*

同样从 $4\%$ 出发，到期收益率上升 200 个基点时，加上凸性修正的估计价格为 18.35 美元，比重新折现的价格高约 0.94 美元。若下降 200 个基点，二阶估计则偏低约 1.29 美元。两次修正都使估计价格更接近实际折现值，但误差的方向不同。

## 关联

**利率、付款时间与持有期限.**

**各期限的利率.** 前面计算 DV01 时，变动的是单只债券的到期收益率。要看不同期限的利率变动各有什么影响，可以回到即期利率曲线。以开头的付息债券为例，若只有两年期即期利率上升，第一笔利息的现值不变，只有第二笔付款的现值减少。

假设整条即期利率曲线平行上移一个基点，两笔头寸的预计盈亏恰好抵消。若只有两年期即期利率上升，这两笔头寸的盈亏就未必能抵消。

**提前还款.** 有时利率还会影响收款时间。以按揭贷款支持证券（MBS）为例，假设基础资产是允许借款人提前还款的固定利率房贷。市场利率下降时，借款人可能借入利率更低的新贷款，提前还清旧贷款。投资者提早收回本金，按原来较高利率收息的时间也就缩短了，证券价格的涨幅可能因此受限。把提前还款的影响计入预期现金流后，证券在某些利率区间可能出现负凸性。

**提前卖出.** 即使债券按期付息还本，能否等到最后一笔本息，还要看投资者自身的[[drawdown-and-holding-capacity|持有能力]]。若要提前卖出，卖出时的市价就会影响实际回报。

2023 年 3 月 8 日，SVB Financial Group（当时的股票代码为 `SIVB`）宣布已出售约 210 亿美元的可供出售证券（AFS），税后损失约 18 亿美元。次日，旗下 Silicon Valley Bank 出现大额存款外流。美联储的复盘还列出了集团持有至到期证券（HTM）的未实现亏损。这部分亏损来自另一个证券组合，未计入上述出售损失。

# yield curve, duration and convexity

A bond pays a coupon in one year and returns the principal along with a final coupon in two years. We could discount these payments at the one-year and two-year rates, respectively. Yet a quote for the bond typically shows a single yield to maturity. How does that yield relate to the two rates?

A **yield curve** plots yield against time to maturity. To price this bond, we use a spot curve and discount each payment at the spot rate for its maturity. The two present values add up to the bond’s full price, which includes accrued interest. The **yield to maturity** is the single rate that gives the same full price when applied to both payments.

How much would the bond’s price change if its yield to maturity changed? **Modified duration** uses the slope of the bond’s price–yield curve to estimate the effect of a small move. For larger moves, the curvature matters too. **Convexity** measures that curvature relative to price.

## Definition

::: definition [Yield curve] {#def-yield-curve}
A **yield curve** relates yield to remaining maturity on a given date for instruments comparable in currency, credit risk and quoting conventions.

A **spot curve** gives the yields on zero-coupon bonds of different maturities. Under annual compounding, if $s(t)>-1$ is the spot rate for $t$ years, the present value of one unit of currency payable in $t$ years is

$$
Z(t)=[1+s(t)]^{-t}.
$$
:::

::: definition [Yield to maturity] {#def-ytm}
A bond has a full price $B>0$ and fixed payments $c_k>0$ due in $t_k>0$ years. Its **yield to maturity** (YTM) is the annualized rate $y>-m$, compounded $m$ times a year, that discounts those payments to the full price.

$$
B(y)=\sum_k\frac{c_k}{(1+y/m)^{mt_k}}=B.
$$
:::

::: definition [Macaulay duration] {#def-macaulay-duration}
Let $V_k$ be the present value of a payment $c_k$ due in $t_k$ years, discounted at the bond’s yield to maturity $y$, compounded $m$ times a year. **Macaulay duration** is the weighted average time to payment in years. Each weight is the present value of that payment divided by the bond’s full price.

$$
V_k=\frac{c_k}{(1+y/m)^{mt_k}},\qquad
D_{\mathrm{Mac}}=\frac{\sum_k t_kV_k}{\sum_k V_k}.
$$
:::

::: definition [Modified duration] {#def-modified-duration}
Hold the valuation date and cash flows fixed. Let $B(y)$ be the full price as a function of annualized yield to maturity $y$. **Modified duration** measures the first-order sensitivity of the full price to yield.

$$
D_{\mathrm{mod}}=-\frac{B'(y)}{B(y)}.
$$
:::

::: definition [Convexity] {#def-convexity}
Hold the valuation date and cash flows fixed. Let $B(y)$ be the full price as a function of annualized yield to maturity $y$. The bond’s **convexity** measures the second-order sensitivity of the full price to yield.

$$
C=\frac{B''(y)}{B(y)}.
$$
:::

::: definition [Value of a basis point] {#def-dv01}
One basis point is 0.01 percentage point. For a long position in a bond with fixed payments, **DV01** is the estimated decrease in value for a one-basis-point rise in yield, quoted here as a positive amount. Let $B(y)$ be the value of the position at the full price and $y$ the annualized yield to maturity in decimal form. We use the first-order measure

$$
\mathrm{DV01}=-B'(y)\times10^{-4}.
$$
:::

## Examples

**Two payments and one yield.**

The bond pays USD 4 annually on a face value of USD 100. It has exactly two years left to maturity, with no accrued interest. Assume full and timely payment. The one-year and two-year spot rates are $3\%$ and $5\%$, compounded annually. In dollars, the full price implied by the curve is

$$
B=\frac4{1.03}+\frac{104}{1.05^2}\approx98.2146.
$$

What single rate gives the same full price? Solving

$$
\frac4{1+y}+\frac{104}{(1+y)^2}=B
$$

gives $y\approx4.9597\%$. The yield is closer to the two-year spot rate because the present value of the final USD 104 payment accounts for most of the full price.

![The USD 4 and USD 104 payments have present values of USD 3.88 and 94.33 at their respective spot rates, or USD 3.81 and 94.40 at the yield to maturity. Both pairs total about USD 98.21.](#fig-payments)
*The top row uses the two spot rates. Switching to a single yield in the bottom row lowers the present value of the first payment and raises that of the second by exactly the same amount.*

An investor who holds the bond to maturity has a year to reinvest the first coupon. If the reinvestment rate equals the yield to maturity at purchase, the investor earns that yield as an annual compound return over the two years.

**Two measures of duration.** Macaulay duration uses the present values in the bottom row, both calculated at the yield to maturity. The first coupon arrives a year before maturity, so the weighted average time to payment is just under two years.

$$
D_{\mathrm{Mac}}\approx
\frac{1\times3.81+2\times94.40}{98.21}
\approx1.961\ \mathrm{years}.
$$

Why does the timing of the payments matter for price sensitivity? Differentiating each discounted payment with respect to yield gives

$$
V_k'(y)=-\frac{t_k V_k}{1+y/m}.
$$

For a given present value, a later payment is more sensitive to yield. Since the full price is the sum of the present values, substituting these derivatives into the definition of modified duration gives

$$
D_{\mathrm{mod}}=\frac{D_{\mathrm{Mac}}}{1+y/m}.
$$

Here $m=1$, so modified duration is about 1.869 years.

## Properties

**Repricing a 30-year zero-coupon bond.**

A zero-coupon bond pays USD 100 in 30 years. Its Macaulay duration is 30 years. Under annual compounding, $B(y)=100(1+y)^{-30}$. At a yield of $4\%$,

$$
\begin{aligned}
B(0.04)&\approx\mathrm{USD}\ 30.83,\\
D_{\mathrm{mod}}&=\frac{30}{1.04}\approx28.85\ \mathrm{years},\\
C&=\frac{30\times31}{1.04^2}\approx859.84\ \mathrm{years}^2.
\end{aligned}
$$

DV01 for this USD 100 face amount is $B D_{\mathrm{mod}}\times10^{-4}\approx\mathrm{USD}\ 0.089$. A move from $4\%$ to $4.01\%$ would lower the price by roughly that amount.

For a yield change of $\Delta y$, a second-order Taylor expansion of the full price at the original yield, holding the valuation date fixed, gives

$$
\frac{\Delta B}{B}\approx
-D_{\mathrm{mod}}\Delta y+\frac12 C(\Delta y)^2.
$$

Here $\Delta y$ is in decimal form. The first term estimates the relative price change along the tangent. This bond has positive convexity, so the second term raises the estimated price for a yield move in either direction.

The graph below holds the bond’s remaining maturity fixed at 30 years. The horizontal axis now shows its yield to maturity, and the vertical axis shows its full price.

![If the yield falls from 4% to 2%, the estimates using duration alone and duration with convexity are USD 48.62 and 53.92, against a full price of USD 55.21. If the yield rises from 4% to 6%, the estimates are USD 13.04 and 18.35, against USD 17.41.](#fig-1)
*All three curves pass through the bond’s price at a yield of 4%. The dashed line uses duration alone, the dotted curve adds the convexity adjustment and the solid curve shows the price calculated by discounting at each yield.*

For a 200-basis-point rise from $4\%$, the estimate with convexity is USD 18.35, about USD 0.94 too high. For a 200-basis-point fall from the same starting yield, it is about USD 1.29 too low. The adjustment brings both estimates closer to the discounted value, but the errors have opposite signs.

## Connections

**Market rates, payment dates and the holding period.**

**Changes by maturity.** The DV01 above measures the effect of a change in a single bond’s yield to maturity. To see how changes at different maturities affect the price, return to the spot curve. If only the two-year spot rate rises, the first coupon on our two-year bond retains its present value. Only the present value of the final payment falls.

Two positions might have estimated gains and losses that offset each other exactly when every spot rate rises by one basis point. The same positions may fail to offset each other when only the two-year spot rate rises.

**Prepayment.** Changes in rates can also affect the timing of payments. Consider a pool of fixed-rate mortgages that borrowers can prepay. Investors in mortgage-backed securities (MBS) issued against this pool face prepayment risk. When market rates fall, borrowers may refinance at lower rates and repay the original loans early. Investors get principal back sooner and collect fewer interest payments at the higher rate. This can limit price appreciation. Accounting for prepayments in projected cash flows can produce negative convexity over some ranges of interest rates.

**Selling before maturity.** Even when the issuer pays on schedule, an investor may lack the [[drawdown-and-holding-capacity|holding capacity]] to wait for the final payment. An early sale makes the realized return depend in part on the market price at the time of sale.

On March 8, 2023, SVB Financial Group (then trading under `SIVB`) announced that it had sold about USD 21 billion of available-for-sale (AFS) securities at an after-tax loss of about USD 1.8 billion. Large deposit outflows at Silicon Valley Bank followed the next day. The Federal Reserve’s review also documents unrealized losses on the group’s held-to-maturity (HTM) securities. These arose in a separate portfolio and were not part of the loss on the AFS sale.

# 图源 / Figure sources

```tikz fig-payments zh
\begin{tikzpicture}[>=Stealth,every node/.style={font=\footnotesize},line width=.6pt]
\definecolor{sea}{HTML}{176455}
\definecolor{plum}{HTML}{753319}
\node at (4,4.82) {未来现金流（美元）};
\node[fill=black!6,rounded corners=2pt,minimum width=3.2cm,minimum height=.66cm] (a) at (2.07,4.08) {一年后\quad $4$};
\node[fill=black!6,rounded corners=2pt,minimum width=3.2cm,minimum height=.66cm] (b) at (5.93,4.08) {两年后\quad $104$};
\draw[->,sea] (a.south)--(2.07,2.85);
\draw[->,sea] (b.south)--(5.93,2.85);
\node[text=sea,anchor=west] at (2.11,3.32) {$3\%$};
\node[text=sea,anchor=west] at (5.97,3.32) {$5\%$};
\draw[->,plum,rounded corners=3pt] (a.west)--(0.16,4.08)--(0.16,1.40)--(1.04,1.40);
\draw[->,plum,rounded corners=3pt] (b.east)--(7.84,4.08)--(7.84,1.40)--(6.96,1.40);
\node[fill=sea!9,text=sea,rounded corners=2pt,minimum width=1.92cm,minimum height=.65cm] at (2.07,2.45) {$3.88$};
\node[fill=sea!9,text=sea,rounded corners=2pt,minimum width=1.92cm,minimum height=.65cm] at (5.93,2.45) {$94.33$};
\node at (4,2.45) {$+$};
\node[fill=plum!9,text=plum,rounded corners=2pt,minimum width=1.92cm,minimum height=.65cm] at (2.07,1.40) {$3.81$};
\node[fill=plum!9,text=plum,rounded corners=2pt,minimum width=1.92cm,minimum height=.65cm] at (5.93,1.40) {$94.40$};
\node at (4,1.40) {$+$};
\node[text=plum,anchor=south west] at (0.19,1.45) {$y$};
\node[text=plum,anchor=south east] at (7.81,1.45) {$y$};
\node at (4,0.67) {$y\approx4.9597\%$};
\node at (4,0.11) {两行现值各合计 98.21 美元};
\end{tikzpicture}
```

```tikz fig-payments en
\begin{tikzpicture}[>=Stealth,every node/.style={font=\footnotesize},line width=.6pt]
\definecolor{sea}{HTML}{176455}
\definecolor{plum}{HTML}{753319}
\node at (4,4.82) {Future payments (USD)};
\node[fill=black!6,rounded corners=2pt,minimum width=3.2cm,minimum height=.66cm] (a) at (2.07,4.08) {Year 1\quad $4$};
\node[fill=black!6,rounded corners=2pt,minimum width=3.2cm,minimum height=.66cm] (b) at (5.93,4.08) {Year 2\quad $104$};
\draw[->,sea] (a.south)--(2.07,2.85);
\draw[->,sea] (b.south)--(5.93,2.85);
\node[text=sea,anchor=west] at (2.11,3.32) {$3\%$};
\node[text=sea,anchor=west] at (5.97,3.32) {$5\%$};
\draw[->,plum,rounded corners=3pt] (a.west)--(0.16,4.08)--(0.16,1.40)--(1.04,1.40);
\draw[->,plum,rounded corners=3pt] (b.east)--(7.84,4.08)--(7.84,1.40)--(6.96,1.40);
\node[fill=sea!9,text=sea,rounded corners=2pt,minimum width=1.92cm,minimum height=.65cm] at (2.07,2.45) {$3.88$};
\node[fill=sea!9,text=sea,rounded corners=2pt,minimum width=1.92cm,minimum height=.65cm] at (5.93,2.45) {$94.33$};
\node at (4,2.45) {$+$};
\node[fill=plum!9,text=plum,rounded corners=2pt,minimum width=1.92cm,minimum height=.65cm] at (2.07,1.40) {$3.81$};
\node[fill=plum!9,text=plum,rounded corners=2pt,minimum width=1.92cm,minimum height=.65cm] at (5.93,1.40) {$94.40$};
\node at (4,1.40) {$+$};
\node[text=plum,anchor=south west] at (0.19,1.45) {$y$};
\node[text=plum,anchor=south east] at (7.81,1.45) {$y$};
\node at (4,0.67) {$y\approx4.9597\%$};
\node at (4,0.11) {Both rows total USD 98.21};
\end{tikzpicture}
```

```tikz fig-1 zh
\begin{tikzpicture}[>=Stealth,every node/.style={font=\footnotesize},line cap=round]
\definecolor{sea}{HTML}{10634D}
\definecolor{rust}{HTML}{B25830}
\definecolor{slate}{HTML}{3A4D78}
\draw[->,black!70] (-0.53,0)--(7.46,0);
\draw[->,black!70] (-0.53,0)--(-0.53,5.44);
\node[anchor=west] at (-0.52,5.51) {全价（美元）};
\foreach \a in {10,20,30,40,50}{
 \draw[densely dotted,black!20] (-0.53,0.088*\a) node[left,text=black!85] {$\a$}--(6.4,0.088*\a);
}
\foreach \a/\b in {0/2,1.6/3,3.2/4,4.8/5,6.4/6}{\draw[black!70] (\a,.06)--(\a,-.06) node[below] {$\b\%$};}
\node[anchor=east] at (7.44,-.77) {到期收益率};
\draw[slate,line width=.96pt,dashed] plot coordinates {(0.00,4.27851) (3.20,2.71320) (6.40,1.14789)};
\draw[rust,line width=1.18pt,densely dotted] plot coordinates {(0.00,4.74510) (0.08,4.68293) (0.16,4.62134) (0.24,4.56034) (0.32,4.49992) (0.40,4.44008) (0.48,4.38082) (0.56,4.32215) (0.64,4.26407) (0.72,4.20656) (0.80,4.14964) (0.88,4.09330) (0.96,4.03755) (1.04,3.98238) (1.12,3.92779) (1.20,3.87378) (1.28,3.82036) (1.36,3.76752) (1.44,3.71527) (1.52,3.66359) (1.60,3.61251) (1.68,3.56200) (1.76,3.51208) (1.84,3.46274) (1.92,3.41398) (2.00,3.36581) (2.08,3.31822) (2.16,3.27121) (2.24,3.22479) (2.32,3.17895) (2.40,3.13369) (2.48,3.08902) (2.56,3.04493) (2.64,3.00142) (2.72,2.95850) (2.80,2.91616) (2.88,2.87440) (2.96,2.83323) (3.04,2.79264) (3.12,2.75263) (3.20,2.71320) (3.28,2.67436) (3.36,2.63611) (3.44,2.59843) (3.52,2.56134) (3.60,2.52483) (3.68,2.48891) (3.76,2.45356) (3.84,2.41881) (3.92,2.38463) (4.00,2.35104) (4.08,2.31803) (4.16,2.28560) (4.24,2.25376) (4.32,2.22250) (4.40,2.19183) (4.48,2.16173) (4.56,2.13222) (4.64,2.10330) (4.72,2.07495) (4.80,2.04719) (4.88,2.02002) (4.96,1.99342) (5.04,1.96741) (5.12,1.94199) (5.20,1.91714) (5.28,1.89288) (5.36,1.86921) (5.44,1.84611) (5.52,1.82360) (5.60,1.80167) (5.68,1.78033) (5.76,1.75957) (5.84,1.73939) (5.92,1.71980) (6.00,1.70079) (6.08,1.68236) (6.16,1.66451) (6.24,1.64725) (6.32,1.63057) (6.40,1.61448)};
\draw[sea,line width=.96pt] plot coordinates {(0.00,4.85822) (0.08,4.78732) (0.16,4.71748) (0.24,4.64870) (0.32,4.58095) (0.40,4.51422) (0.48,4.44850) (0.56,4.38376) (0.64,4.32000) (0.72,4.25720) (0.80,4.19534) (0.88,4.13440) (0.96,4.07438) (1.04,4.01526) (1.12,3.95703) (1.20,3.89967) (1.28,3.84317) (1.36,3.78751) (1.44,3.73269) (1.52,3.67868) (1.60,3.62548) (1.68,3.57308) (1.76,3.52146) (1.84,3.47061) (1.92,3.42052) (2.00,3.37117) (2.08,3.32256) (2.16,3.27468) (2.24,3.22750) (2.32,3.18103) (2.40,3.13525) (2.48,3.09015) (2.56,3.04572) (2.64,3.00195) (2.72,2.95883) (2.80,2.91635) (2.88,2.87450) (2.96,2.83327) (3.04,2.79265) (3.12,2.75263) (3.20,2.71320) (3.28,2.67436) (3.36,2.63609) (3.44,2.59839) (3.52,2.56124) (3.60,2.52465) (3.68,2.48859) (3.76,2.45307) (3.84,2.41806) (3.92,2.38358) (4.00,2.34960) (4.08,2.31612) (4.16,2.28314) (4.24,2.25064) (4.32,2.21862) (4.40,2.18707) (4.48,2.15598) (4.56,2.12535) (4.64,2.09516) (4.72,2.06542) (4.80,2.03612) (4.88,2.00725) (4.96,1.97880) (5.04,1.95076) (5.12,1.92314) (5.20,1.89592) (5.28,1.86910) (5.36,1.84267) (5.44,1.81662) (5.52,1.79096) (5.60,1.76567) (5.68,1.74075) (5.76,1.71619) (5.84,1.69199) (5.92,1.66814) (6.00,1.64464) (6.08,1.62148) (6.16,1.59866) (6.24,1.57617) (6.32,1.55401) (6.40,1.53217)};
\draw[black!45,dotted] (3.2,0)--(3.2,2.71320);
\fill[sea] (3.2,2.71320) circle (1.6pt);
\fill[sea] (0,4.85822) circle (1.3pt);
\fill[sea] (6.4,1.53217) circle (1.3pt);
\node[anchor=west,text=sea] at (.06,4.97) {$55.21$};
\node[anchor=south west,text=sea] at (3.19,2.73) {$30.83$};
\node[anchor=west,text=sea] at (6.39,1.48) {$17.41$};
\draw[sea,line width=1pt] (3.25,5.15)--(4.08,5.15) node[right] {按新收益率折现};
\draw[slate,line width=1pt,dashed] (3.25,4.65)--(4.08,4.65) node[right] {只计久期};
\draw[rust,line width=1.2pt,densely dotted] (3.25,4.15)--(4.08,4.15) node[right] {久期与凸性};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[>=Stealth,every node/.style={font=\footnotesize},line cap=round]
\definecolor{sea}{HTML}{10634D}
\definecolor{rust}{HTML}{B25830}
\definecolor{slate}{HTML}{3A4D78}
\draw[->,black!70] (-0.53,0)--(7.46,0);
\draw[->,black!70] (-0.53,0)--(-0.53,5.44);
\node[anchor=west] at (-0.52,5.51) {Full price (USD)};
\foreach \a in {10,20,30,40,50}{
 \draw[densely dotted,black!20] (-0.53,0.088*\a) node[left,text=black!85] {$\a$}--(6.4,0.088*\a);
}
\foreach \a/\b in {0/2,1.6/3,3.2/4,4.8/5,6.4/6}{\draw[black!70] (\a,.06)--(\a,-.06) node[below] {$\b\%$};}
\node[anchor=east] at (7.44,-.77) {Yield to maturity};
\draw[slate,line width=.96pt,dashed] plot coordinates {(0.00,4.27851) (3.20,2.71320) (6.40,1.14789)};
\draw[rust,line width=1.18pt,densely dotted] plot coordinates {(0.00,4.74510) (0.08,4.68293) (0.16,4.62134) (0.24,4.56034) (0.32,4.49992) (0.40,4.44008) (0.48,4.38082) (0.56,4.32215) (0.64,4.26407) (0.72,4.20656) (0.80,4.14964) (0.88,4.09330) (0.96,4.03755) (1.04,3.98238) (1.12,3.92779) (1.20,3.87378) (1.28,3.82036) (1.36,3.76752) (1.44,3.71527) (1.52,3.66359) (1.60,3.61251) (1.68,3.56200) (1.76,3.51208) (1.84,3.46274) (1.92,3.41398) (2.00,3.36581) (2.08,3.31822) (2.16,3.27121) (2.24,3.22479) (2.32,3.17895) (2.40,3.13369) (2.48,3.08902) (2.56,3.04493) (2.64,3.00142) (2.72,2.95850) (2.80,2.91616) (2.88,2.87440) (2.96,2.83323) (3.04,2.79264) (3.12,2.75263) (3.20,2.71320) (3.28,2.67436) (3.36,2.63611) (3.44,2.59843) (3.52,2.56134) (3.60,2.52483) (3.68,2.48891) (3.76,2.45356) (3.84,2.41881) (3.92,2.38463) (4.00,2.35104) (4.08,2.31803) (4.16,2.28560) (4.24,2.25376) (4.32,2.22250) (4.40,2.19183) (4.48,2.16173) (4.56,2.13222) (4.64,2.10330) (4.72,2.07495) (4.80,2.04719) (4.88,2.02002) (4.96,1.99342) (5.04,1.96741) (5.12,1.94199) (5.20,1.91714) (5.28,1.89288) (5.36,1.86921) (5.44,1.84611) (5.52,1.82360) (5.60,1.80167) (5.68,1.78033) (5.76,1.75957) (5.84,1.73939) (5.92,1.71980) (6.00,1.70079) (6.08,1.68236) (6.16,1.66451) (6.24,1.64725) (6.32,1.63057) (6.40,1.61448)};
\draw[sea,line width=.96pt] plot coordinates {(0.00,4.85822) (0.08,4.78732) (0.16,4.71748) (0.24,4.64870) (0.32,4.58095) (0.40,4.51422) (0.48,4.44850) (0.56,4.38376) (0.64,4.32000) (0.72,4.25720) (0.80,4.19534) (0.88,4.13440) (0.96,4.07438) (1.04,4.01526) (1.12,3.95703) (1.20,3.89967) (1.28,3.84317) (1.36,3.78751) (1.44,3.73269) (1.52,3.67868) (1.60,3.62548) (1.68,3.57308) (1.76,3.52146) (1.84,3.47061) (1.92,3.42052) (2.00,3.37117) (2.08,3.32256) (2.16,3.27468) (2.24,3.22750) (2.32,3.18103) (2.40,3.13525) (2.48,3.09015) (2.56,3.04572) (2.64,3.00195) (2.72,2.95883) (2.80,2.91635) (2.88,2.87450) (2.96,2.83327) (3.04,2.79265) (3.12,2.75263) (3.20,2.71320) (3.28,2.67436) (3.36,2.63609) (3.44,2.59839) (3.52,2.56124) (3.60,2.52465) (3.68,2.48859) (3.76,2.45307) (3.84,2.41806) (3.92,2.38358) (4.00,2.34960) (4.08,2.31612) (4.16,2.28314) (4.24,2.25064) (4.32,2.21862) (4.40,2.18707) (4.48,2.15598) (4.56,2.12535) (4.64,2.09516) (4.72,2.06542) (4.80,2.03612) (4.88,2.00725) (4.96,1.97880) (5.04,1.95076) (5.12,1.92314) (5.20,1.89592) (5.28,1.86910) (5.36,1.84267) (5.44,1.81662) (5.52,1.79096) (5.60,1.76567) (5.68,1.74075) (5.76,1.71619) (5.84,1.69199) (5.92,1.66814) (6.00,1.64464) (6.08,1.62148) (6.16,1.59866) (6.24,1.57617) (6.32,1.55401) (6.40,1.53217)};
\draw[black!45,dotted] (3.2,0)--(3.2,2.71320);
\fill[sea] (3.2,2.71320) circle (1.6pt);
\fill[sea] (0,4.85822) circle (1.3pt);
\fill[sea] (6.4,1.53217) circle (1.3pt);
\node[anchor=west,text=sea] at (.06,4.97) {$55.21$};
\node[anchor=south west,text=sea] at (3.19,2.73) {$30.83$};
\node[anchor=west,text=sea] at (6.39,1.48) {$17.41$};
\draw[sea,line width=1pt] (3.25,5.15)--(4.08,5.15) node[right] {Repriced bond};
\draw[slate,line width=1pt,dashed] (3.25,4.65)--(4.08,4.65) node[right] {Duration only};
\draw[rust,line width=1.2pt,densely dotted] (3.25,4.15)--(4.08,4.15) node[right] {With convexity};
\end{tikzpicture}
```
