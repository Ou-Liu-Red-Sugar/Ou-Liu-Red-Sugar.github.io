+++
order = 6
catalog_order = 502
related = ["risk-reward-ratio", "discounted-cash-flow", "valuation-multiples-and-implied-expectations", "two-layer-portfolio-protection", "drawdown-and-holding-capacity", "free-cash-flow"]
keywords = ["安全边际与风险收益比", "估值折价率", "MoS"]
passages = [
  { url = "/zh/notebook/loss-volatility-holding-capacity/#nb-a03-risk-reward", order = 233 },
  { url = "/zh/notebook/price-position-risk-reward-alternatives/#nb-f05-counterparty-sketch", order = 243 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/loss-volatility-holding-capacity/"
zh = "NB-A03 · 亏损、波动与持有能力"
en = "NB-A03 · Loss, Volatility and Holding Capacity"

[[sources]]
collection = "notebook"
url = "/zh/notebook/price-position-risk-reward-alternatives/"
zh = "NB-F05 · 买入价格、持有回报与替代选择"
en = "NB-F05 · Purchase Price, Holding-Period Return and Alternatives"

[[references]]
author = "Aswath Damodaran"
title = "Valuation, Fall 2015, Session 15"
url = "https://pages.stern.nyu.edu/~adamodar/podcasts/valfall15/valsession15.pdf"
lang = "en"
locators = [{ locator = "Slide 313, Option 1: Margin of Safety", page = 24 }]

[[references]]
author = "Aswath Damodaran"
title = "A Primer on the Time Value of Money"
url = "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/PVPrimer/pvprimer.htm"
lang = "en"
locators = [{ locator = "Present Value of an End-of-the-Period Annuity" }, { locator = "Perpetuities" }]
+++

# 安全边际

我们估计一只股票每股值 100 美元，打算出价 75 美元。即使把每股估值下调 25 美元，也才刚好等于出价。按原估值计算，买价给估值误差留出了 25% 的余地。这就是这笔投资的**安全边际**。

## 定义

在股票估值中，设 $V>0$ 为买入日估计的每股内在价值，$P>0$ 为同一日、同一币种的每股买价。本文将**安全边际**（margin of safety）定义为买价相对于估值的折价率
$$
\mathrm{MoS}=\frac{V-P}{V}.
$$
当买价高于估值时，按此定义，安全边际为负。

## 例子

**买价与估值.**

如果股价从 75 美元涨到 100 美元，涨幅也是 25% 吗？同样相差 25 美元，算折价率时以估值为基准，算涨幅时则以买价为基准。
$$
\begin{aligned}
\text{折价率}&=\frac{100-75}{100}=25\%,\\
\text{涨幅}&=\frac{100-75}{75}\approx33.3\%.
\end{aligned}
$$
这个涨幅以股价日后达到 100 美元为前提。单看今天的安全边际，无法判断股价能否涨到 100 美元，也无法判断要等多久。

反过来，若要求安全边际至少为 $m$，其中 $0<m<1$，每股出价就不能超过
$$
P_{\max}=(1-m)V.
$$
若要求至少有 25% 的安全边际，估值一旦低于 100 美元，75 美元的出价就偏高了。每股 100 美元的估值又是怎么算出来的？

## 性质

**软件维护与客户续约.**

假设这是一家工业软件公司，发行在外的普通股有 1,600 万股，没有债务和其他类别的股权。按每股 75 美元计算，公司市值为 12 亿美元。基准情景下，我们估计股权价值为 16 亿美元，折合每股 100 美元。

这 16 亿美元中，有 3.5 亿美元是可立即分配的多余现金。公司为老客户提供软件维护和技术支持，这项维保业务的现金流现值为 8 亿美元。另有 4.5 亿美元来自未来的新许可销售。这是新许可预计给普通股股东带来的增量现金流的现值，已扣除相应的成本、税费和必要的再投资。

如果公司从此卖不出新许可，只靠老客户续约，加上手里的多余现金，每股还值多少？

假设扣除税费和必要的再投资后，维保业务每年末能给普通股股东带来 9,000 万美元[[free-cash-flow|自由现金流]]，第一笔在买入一年后收到。若老客户一直续约，按 11.25% 的年折现率将这些现金流[[discounted-cash-flow|折现]]到买入日，维保业务就值基准情景中的 8 亿美元。以亿美元计，股权价值为
$$
E_\infty=3.5+\frac{0.9}{0.1125}=11.5.
$$

若老客户只再续约十年，第十年末收到最后一笔现金后，维保业务没有残值。此时只计入十笔现金流。股权价值仍以亿美元计。
$$
\begin{aligned}
E_{10}&=3.5+\sum_{t=1}^{10}\frac{0.9}{1.1125^t}\\
&=3.5+8(1-1.1125^{-10})\\
&\approx8.745.
\end{aligned}
$$

![买价为每股 75 美元。基准估值为每股 100 美元。停售新许可后，若维保业务永久持续，每股估值为 71.88 美元，若只持续十年，则为 54.66 美元。三种估值均含多余现金。](#fig-1)
*三种情景的股权价值都按 1,600 万股分摊。虚线标出买价。第一行中，新许可每股贡献 28.125 美元，其中 3.125 美元使估值刚好达到买价，余下的 25 美元才是估值高出买价的部分。*

即使老客户一直续约，光靠维保和多余现金，每股估值仍低于买价。图中后两种情景都已剔除了出售新许可带来的增量现金流。若因为担心卖不出新许可而再给估值打折，就会把同一项损失算两次。把续约期限缩短到十年，考察的则是另一项风险，即公司能否长期留住老客户。

## 关联

**压力损失与持仓.**

如果公司卖不出新许可，老客户也只再续约十年，每股估值比买价低百分之几？这次我们以实际投入的 75 美元为基准。记压力情景下的每股估值为 $V_s\ge0$。本文只把估值低于买价的部分计作压力损失，损失率为
$$
L_s=\frac{\max(P-V_s,0)}{P}.
$$
只再续约十年时，每股估值约为 54.65751 美元，压力损失率约为 27.1%。若老客户一直续约，这一比例就降到约 4.2%。当估值不低于买价时，压力损失为零。这项测试既不能给出亏损的概率，也不能限定股价的实际跌幅。

在本站的[[two-layer-portfolio-protection|组合双层保护]]方法中，设这笔股票多头的损失预算占期初组合净值的比例为 $c$，期初持仓权重为 $w$。要把这笔持仓的压力损失控制在预算内，就要满足
$$
wL_s\le c.
$$
假设这笔持仓的损失预算为期初组合净值的 1%。在只再续约十年的情景下，用未舍入的压力损失率计算，这项约束给出的持仓权重上限为
$$
w_{\max}=\frac{1\%}{L_s}\approx3.68686\%.
$$
若仓位按 0.01 个百分点调整，为了不超出预算，就得向下取整到 3.68%。若某个情景下 $L_s=0$，这一约束就不限制仓位。还要另看更不利的情景，以及其他持仓可能同时遭受的损失。

**持有期的盈亏.** 前面的估值都折算到了买入日。若要比较持有两年可能亏多少、赚多少，还得另估两年后的卖价和期间分红。

假设两年累计每股分红 4 美元，股息留作现金，不计利息和税费。下行情景中，股票以每股 41 美元卖出，连同股息共收回 45 美元。上行情景中，每股卖价为 131 美元，共收回 135 美元。按本站的约定，[[risk-reward-ratio|风险收益比]]比较的是下行情景的损失额与上行情景的盈利额。
$$
\frac{75-45}{135-75}=\frac{30}{60}=0.5.
$$
改变对两年后卖价的估计，风险收益比就可能改变。只要买入日的估值和买价不变，安全边际仍是 25%。

# margin of safety

We estimate that a share is worth USD 100 and plan to bid USD 75. Our estimate could fall by USD 25 and still match our bid. That leaves room for an error of 25% of the original estimate. This is our **margin of safety**.

## Definition

Let $V>0$ be the estimated intrinsic value per share on the purchase date and $P>0$ the purchase price per share on that date, both in the same currency. We define the **margin of safety** as the discount to estimated value,
$$
\mathrm{MoS}=\frac{V-P}{V}.
$$
Under this convention the margin is negative when the price exceeds estimated value.

## Examples

**Price and estimated value.**

If the share price rises from USD 75 to USD 100, is the gain also 25%? The difference is USD 25 in either calculation. The discount is relative to estimated value, whereas the gain is relative to the purchase price.
$$
\begin{aligned}
\text{Discount}&=\frac{100-75}{100}=25\%,\\
\text{Price gain}&=\frac{100-75}{75}\approx33.3\%.
\end{aligned}
$$
The gain assumes the stock eventually trades at USD 100. Today’s margin of safety cannot tell us whether the stock will reach that price or how long it might take.

For a required margin of at least $m$, where $0<m<1$, the most we can pay per share is
$$
P_{\max}=(1-m)V.
$$
If we require a 25% margin of safety, a bid of USD 75 is too high for any valuation below USD 100. How did we arrive at that USD 100 estimate?

## Properties

**Software maintenance and customer renewals.**

Suppose the company sells industrial software and has 16 million common shares outstanding, no debt and no other classes of equity. At USD 75 per share, its market capitalization is USD 1.2 billion. Our base case values the equity at USD 1.6 billion, or USD 100 per share.

This valuation includes USD 350 million of excess cash available for immediate distribution. Cash flows from software maintenance and technical support for existing customers have a present value of USD 800 million. The remaining USD 450 million is the present value of the incremental cash flows that future license sales are expected to generate for common shareholders after costs, taxes and necessary reinvestment.

If the company never sells another license, how much is a share worth on renewals and excess cash alone?

Suppose maintenance generates USD 90 million in annual [[free-cash-flow|free cash flow]] for common shareholders after taxes and necessary reinvestment. The cash flows arrive at each year-end, starting one year after purchase. If customers renew indefinitely, [[discounted-cash-flow|discounting]] these cash flows at 11.25% a year gives the same USD 800 million for maintenance as in the base case. Total equity value, in millions of USD, is
$$
E_\infty=350+\frac{90}{0.1125}=1{,}150.
$$

Now suppose customers renew for only ten more years and the maintenance business has no residual value after the final payment. With just ten annual cash flows, equity value in millions of USD falls to
$$
\begin{aligned}
E_{10}&=350+\sum_{t=1}^{10}\frac{90}{1.1125^t}\\
&=350+800(1-1.1125^{-10})\\
&\approx874.5.
\end{aligned}
$$

![The price is USD 75 per share against a base value of USD 100. Without new license sales, perpetual renewals give a value of USD 71.88 per share and ten years of renewals give USD 54.66. Each value includes excess cash.](#fig-1)
*Each valuation uses the same 16 million shares. The dashed line marks the purchase price. Of the USD 28.125 per share from new licenses, USD 3.125 brings the valuation up to the purchase price. The remaining USD 25 accounts for the entire gap above it.*

Even if customers renew indefinitely, maintenance and cash alone are worth less than the purchase price. The last two scenarios in the figure already exclude the incremental cash flows from new licenses. Applying a further discount for the loss of those cash flows would count the same loss twice. Limiting renewals to ten years tests a different assumption about how long the company can retain its customers.

## Connections

**Stress losses and position size.**

If the company sells no new licenses and customers renew for only ten more years, by what percentage does our valuation fall short of the USD 75 purchase price? Let $V_s\ge0$ be the estimated value per share under stress. We count only the shortfall below the purchase price and express it as a fraction of the amount invested.
$$
L_s=\frac{\max(P-V_s,0)}{P}.
$$
Ten years of renewals give an estimated value of about USD 54.65751 per share and a stress loss of about 27.1%. With perpetual renewals, the loss falls to about 4.2%. If estimated value is at least the purchase price, the stress loss is zero. This test neither assigns a probability to a loss nor puts a floor under the stock price.

In this site’s [[two-layer-portfolio-protection|two-layer portfolio protection]] framework, let $c$ be the loss budget for this long position as a fraction of initial portfolio value. To stay within budget under stress, the position’s initial portfolio weight $w$ must satisfy
$$
wL_s\le c.
$$
Suppose we allow this position to lose up to 1% of initial portfolio value in the ten-year renewal scenario. Using the unrounded stress loss, we obtain the maximum weight allowed by this constraint alone.
$$
w_{\max}=\frac{1\%}{L_s}\approx3.68686\%.
$$
If weights are set in increments of one basis point (0.01 percentage point), we round down to 3.68% to stay within budget. A scenario with $L_s=0$ imposes no such limit. We still need to consider more adverse scenarios and losses that other holdings might incur at the same time.

**Holding-period gains and losses.** All the valuations above are as of the purchase date. To compare potential losses and gains over two years, we need separate estimates of the sale price and dividends.

Suppose we collect a total of USD 4 in dividends per share and hold the dividends in cash. Ignore interest, taxes and fees. In the downside case, we sell at USD 41 per share and end up with USD 45 including dividends. In the upside case, we sell at USD 131 and end up with USD 135. This site defines the [[risk-reward-ratio|risk–reward ratio]] as the potential loss in the downside case divided by the potential gain in the upside case.
$$
\frac{75-45}{135-75}=\frac{30}{60}=0.5.
$$
Changing the assumed sale prices can change this ratio. If the current valuation and purchase price stay fixed, the margin of safety remains 25%.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[every node/.style={font=\small,inner sep=1pt}, line cap=round]
  \definecolor{cash}{HTML}{526778}
  \definecolor{service}{HTML}{116859}
  \definecolor{sales}{HTML}{8D5719}
  \definecolor{bid}{HTML}{9A3026}
  \node[anchor=west] at (0,0) {每股价值（美元）};
  \node[anchor=west,text=bid] at (5.03,0) {买价 75};
  \foreach \y/\len in {-1.1/3.45,-2.59/3.45,-4.08/2.262}{
    \fill[cash] (0,\y) rectangle (1.5094,\y-.56);
    \fill[service] (1.5094,\y) rectangle (1.5094+\len,\y-.56);
    \draw[white,line width=.6pt] (1.5094,\y)--(1.5094,\y-.56);
  }
  \fill[sales] (4.9594,-1.1) rectangle (6.9,-1.66);
  \draw[white,line width=.6pt] (4.9594,-1.1)--(4.9594,-1.66);
  \node[anchor=west] at (0,-.76) {基准估值};
  \node[anchor=west] at (0,-2.25) {只做维保，永久续约};
  \node[anchor=west] at (0,-3.74) {只做维保，再续十年};
  \node[anchor=west,font=\normalsize] at (6.98,-1.38) {$100$};
  \node[anchor=west,font=\normalsize] at (5.40,-2.87) {$71.88$};
  \node[anchor=west,font=\normalsize] at (3.79,-4.36) {$54.66$};
  \draw[white,line width=1.8pt] (5.175,-1.10)--(5.175,-1.66);
  \draw[bid,line width=1.0pt,densely dashed] (5.175,-.25)--(5.175,-4.89);
  \fill[cash] (0,-5.37) rectangle (.28,-5.65);
  \node[anchor=west] at (.40,-5.51) {多余现金};
  \fill[service] (2.46,-5.37) rectangle (2.74,-5.65);
  \node[anchor=west] at (2.86,-5.51) {老客户维保};
  \fill[sales] (5.33,-5.37) rectangle (5.61,-5.65);
  \node[anchor=west] at (5.73,-5.51) {新许可};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[every node/.style={font=\small,inner sep=1pt}, line cap=round]
  \definecolor{cash}{HTML}{526778}
  \definecolor{service}{HTML}{116859}
  \definecolor{sales}{HTML}{8D5719}
  \definecolor{bid}{HTML}{9A3026}
  \node[anchor=west] at (0,0) {Value per share (USD)};
  \node[anchor=west,text=bid] at (5.03,0) {Price 75};
  \foreach \y/\len in {-1.1/3.45,-2.59/3.45,-4.08/2.262}{
    \fill[cash] (0,\y) rectangle (1.5094,\y-.56);
    \fill[service] (1.5094,\y) rectangle (1.5094+\len,\y-.56);
    \draw[white,line width=.6pt] (1.5094,\y)--(1.5094,\y-.56);
  }
  \fill[sales] (4.9594,-1.1) rectangle (6.9,-1.66);
  \draw[white,line width=.6pt] (4.9594,-1.1)--(4.9594,-1.66);
  \node[anchor=west] at (0,-.76) {Base case};
  \node[anchor=west] at (0,-2.25) {Renewals in perpetuity};
  \node[anchor=west] at (0,-3.74) {Ten years of renewals};
  \node[anchor=west,font=\normalsize] at (6.98,-1.38) {$100$};
  \node[anchor=west,font=\normalsize] at (5.40,-2.87) {$71.88$};
  \node[anchor=west,font=\normalsize] at (3.79,-4.36) {$54.66$};
  \draw[white,line width=1.8pt] (5.175,-1.10)--(5.175,-1.66);
  \draw[bid,line width=1.0pt,densely dashed] (5.175,-.25)--(5.175,-4.89);
  \fill[cash] (0,-5.37) rectangle (.28,-5.65);
  \node[anchor=west] at (.40,-5.51) {Excess cash};
  \fill[service] (2.46,-5.37) rectangle (2.74,-5.65);
  \node[anchor=west] at (2.86,-5.51) {Maintenance};
  \fill[sales] (5.33,-5.37) rectangle (5.61,-5.65);
  \node[anchor=west] at (5.73,-5.51) {New licenses};
\end{tikzpicture}
```
