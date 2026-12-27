+++
order = 16
catalog_order = 530
related = ["compound-interest", "hurdle-rate", "yield-curve-and-duration", "pricing-power"]
aliases = ["实际回报率", "通胀调整后收益率", "inflation-adjusted return", "real rate of return"]
passages = [
  { url = "/zh/notebook/compounding-inflation-opportunity-cost/#nb-a04-purchasing-power", order = 171 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/compounding-inflation-opportunity-cost/"
zh = "NB-A04 · 复利、通胀与机会成本"
en = "NB-A04 · Compounding and Opportunity Cost"

[[references]]
author = "Federal Reserve Bank of St. Louis"
title = "Constructing “ex ante” real interest rates on FRED"
url = "https://fred.stlouisfed.org/blog/2022/05/constructing-ex-ante-real-interest-rates-on-fred/"
lang = "en"
locators = [
  { locator = "Real interest rates and realized inflation" },
]

[[references]]
author = "U.S. Bureau of Labor Statistics"
title = "The Consumer Price Index—Why the Published Averages Don’t Always Match an Individual’s Inflation Experience"
url = "https://www.bls.gov/cpi/factsheets/averages-and-individual-experiences-differ.htm"
lang = "en"
locators = [
  { locator = "Expenditure patterns and relative importance" },
]

[[references]]
author = "Don Kim, Cait Walsh, and Min Wei"
title = "Tips from TIPS: Update and Discussions"
url = "https://www.federalreserve.gov/econres/notes/feds-notes/tips-from-tips-update-and-discussions-20190521.html"
lang = "en"
locators = [
  { locator = "Introduction and equation (4)" },
]
+++

# 实际收益率

年初有一笔钱，正好够买一篮子商品。要是把这笔钱存进银行，一年后连本带息能买几篮同样的商品？这笔钱的购买力相对年初的变化率，就是这笔存款的**实际收益率**。

## 定义

设一笔投资在持有期内的名义总收益率为 $r$，期间收到的利息、股息等都用于再投资，没有额外存取款。记所选价格指数在同一时期内的变动率为 $\pi>-1$。

假设价格指数跟踪的是一篮商品的价格，篮子里商品的种类和数量不变。期末买这一篮商品要花的钱是期初的 $1+\pi$ 倍，同期投资的价值变为期初的 $1+r$ 倍。原来能买一篮的钱，现在就能买 $(1+r)/(1+\pi)$ 篮。用这个指数衡量，持有期的**实际收益率**为
$$
r_{\mathrm{real}}=\frac{1+r}{1+\pi}-1
=\frac{r-\pi}{1+\pi}.
$$

## 例子

假设年初买一篮商品要花 100 美元，年末要花 105 美元。按这篮商品的价格算，全年通胀率为 $5\%$。

把年初的 100 美元按 $3\%$ 的年利率存上一年，到期的税前本息合计 103 美元，只够买 $103/105$ 篮。税前实际收益率为
$$
\frac{103}{105}-1\approx-1.90\%.
$$

仍看同一年，把存款年利率改为 $6\%$。到期的税前本息为 106 美元，买一整篮商品还能剩 1 美元。假设到期时只对利息征税，税率为 $25\%$。从 6 美元利息中拿出 1.50 美元缴税，税后本息就剩 104.50 美元。税前和税后的实际收益率分别为
$$
\begin{aligned}
r_{\mathrm{pre}}&=\frac{106}{105}-1\approx 0.95\%,\\
r_{\mathrm{net}}&=\frac{104.50}{105}-1\approx-0.48\%.
\end{aligned}
$$
缴税后，要买回原来那一篮商品，还差 0.50 美元。

## 性质

**减法近似.** 第一笔存款的利率比通胀率低 2 个百分点，为什么这笔钱的购买力只下降了约 $1.90\%$？

到期买一篮商品还差 2 美元。直接用利率减去通胀率，是把这 2 美元和年初一篮商品的价格相比。到期时少买了多少，取决于这 2 美元占年末一篮商品价格的多大比例。
$$
\begin{aligned}
r-\pi&=\frac{-2}{100}=-2\%,\\
r_{\mathrm{real}}&=\frac{-2}{105}\approx-1.90\%.
\end{aligned}
$$
当通胀率和名义收益率都较低时，用 $r-\pi$ 就能粗估实际收益率。

**多年收益.** 把第一笔存款的本息按原利率再存一年。利息也能生息，按[[compound-interest|复利]]算，第二年末的税前本息为 106.09 美元。若物价再涨 $5\%$，一篮商品就要 110.25 美元。两年累计的税前实际收益率为
$$
\begin{aligned}
R_{\mathrm{real}}&=\frac{106.09}{110.25}-1\\
&=\left(\frac{103}{105}\right)^2-1\\
&\approx-3.77\%.
\end{aligned}
$$

这两年，每年年末这笔存款的购买力都是当年年初的 $103/105$。即使每年的收益率和通胀率不同，各年的购买力变化也可以这样累积。记第 $t$ 年的名义收益率和通胀率为 $r_t$ 和 $\pi_t$，则 $n$ 年累计实际收益率为
$$
R_{\mathrm{real}}=\prod_{t=1}^n\frac{1+r_t}{1+\pi_t}-1.
$$

**价格指数的选择.** 假设你为孩子存了一笔钱，按存入时的学费标准，刚好够交四个学期的学费。存款到期时，按那时每学期的学费算，税后本息还够交几个学期？

居民消费价格指数（CPI）衡量多种商品和服务的价格变化，各项权重反映了所覆盖人群的消费支出结构。学费只是其中一项。如果存款的税后收益率恰好赶上 CPI 的涨幅，学费却涨得更快，存款到期时就不够交四个学期的学费了。

要让这笔钱到期时仍够交四个学期的学费，存款的税后累计名义收益率至少要赶上同期每学期学费的累计涨幅。存款前可以用预计的学费涨幅设定税后[[hurdle-rate|最低要求回报率]]，到期后再按学费的实际涨幅核算。

## 关联

存款到期后，可以按存款期间物价的变化算出实际收益率。做[[discounted-cash-flow|贴现现金流估值]]时，钱还没有收到，要先对未来的物价作个假设。

假设一年后能收到 105 美元，未来一年物价上涨 $5\%$。到时用这笔钱能买到的商品，今天用 100 美元就能买到。换算成今天的价格后，这笔钱仍要等一年才能收到。

要知道这笔钱今天值多少，还得折现。按上面的通胀假设，若实际年折现率为 $2\%$，对应的名义年折现率为
$$
1.02\times1.05-1=7.1\%.
$$
按一年后的价格计量这笔收款，就用名义折现率。若先换算成今天的购买力，就用实际折现率。

![一年后收到 105 美元。直接除以 1.071，或先除以 1.05 换成按今天价格计的 100 美元，再除以 1.02，结果都约为 98.04 美元。](#fig-1)
*上排两个金额表示同一笔一年后才能收到的钱。横向换算只改变计价所用的物价水平。两种算法得到的现值相同。*

上例假定未来一年物价上涨 $5\%$。能从债券市场上直接读出投资者预期的通胀率吗？在美国市场，常把普通国债和同期限通胀保值国债（TIPS）的[[yield-curve-and-duration|到期收益率]]放在一起比较。分别记两者的收益率为 $y_{\mathrm{nom}}$ 和 $y_{\mathrm{TIPS}}$，则盈亏平衡通胀率为
$$
\pi_{\mathrm{BE}}=y_{\mathrm{nom}}-y_{\mathrm{TIPS}}.
$$
这个利差还受通胀风险溢价和两种债券流动性差异的影响。因此，即使投资者的通胀预期不变，盈亏平衡通胀率也可能变化。

一般物价上涨时，要预测一家企业能留下多少现金，还得看它能否凭借[[pricing-power|定价权]]提高售价，以及原材料、人工和设备更新各要多花多少钱。

# real return

Suppose you have just enough money to buy a basket of goods. If you deposit the money in a bank for a year, how many such baskets can you buy with the principal and interest at maturity? The **real return** is the percentage change in the purchasing power of your money.

## Definition

Let $r$ be the nominal total return on an investment over a holding period. Assume all distributions are reinvested and there are no additional deposits or withdrawals. Let $\pi>-1$ be the rate of change in a chosen price index over the same period.

Suppose the index tracks the cost of buying the same quantities of the same goods. The basket now costs $1+\pi$ times as much, while the investment is worth $1+r$ times its initial value. If we could buy one basket at the start, we can buy $(1+r)/(1+\pi)$ baskets at the end. The **real return** measured against this index is
$$
r_{\mathrm{real}}=\frac{1+r}{1+\pi}-1
=\frac{r-\pi}{1+\pi}.
$$

## Examples

Suppose the basket costs USD 100 at the start of the year and USD 105 at year-end. Inflation measured by the cost of this basket is $5\%$.

A one-year deposit of USD 100 paying $3\%$ grows to USD 103 before tax. At year-end prices, that buys only $103/105$ of the basket. The real return before tax is
$$
\frac{103}{105}-1\approx-1.90\%.
$$

For comparison, suppose the same one-year deposit earns $6\%$. The pretax balance of USD 106 pays for the basket with USD 1 to spare. Suppose a $25\%$ tax applies only to the interest and is due at maturity. Paying USD 1.50 in tax leaves USD 104.50. The real returns before and after tax are
$$
\begin{aligned}
r_{\mathrm{pre}}&=\frac{106}{105}-1\approx 0.95\%,\\
r_{\mathrm{net}}&=\frac{104.50}{105}-1\approx-0.48\%.
\end{aligned}
$$
After tax, the balance falls 50 cents short of the cost of a full basket.

## Properties

**Approximation.** The interest rate on the first deposit was 2 percentage points below inflation. Why did the deposit lose only about $1.90\%$ of its purchasing power?

The balance at maturity fell USD 2 short of the year-end price of a basket. Subtracting inflation from the nominal rate measures the shortfall against the initial price. To find the fraction of a basket we could no longer afford, we need to compare that same USD 2 with the year-end price.
$$
\begin{aligned}
r-\pi&=\frac{-2}{100}=-2\%,\\
r_{\mathrm{real}}&=\frac{-2}{105}\approx-1.90\%.
\end{aligned}
$$
At low rates of return and inflation, $r-\pi$ is a useful approximation to the real return.

**Several years.** Suppose we roll over the first deposit, including interest, at the same rate for a second year. With annual [[compound-interest|compounding]], the pretax balance reaches USD 106.09. If prices rise by another $5\%$, the basket costs USD 110.25. The cumulative pretax real return over the two years is
$$
\begin{aligned}
R_{\mathrm{real}}&=\frac{106.09}{110.25}-1\\
&=\left(\frac{103}{105}\right)^2-1\\
&\approx-3.77\%.
\end{aligned}
$$

In each year, the deposit buys $103/105$ as much at year-end as it did at the start of that year. We can also compound the changes in purchasing power when returns and inflation vary. With nominal return $r_t$ and inflation $\pi_t$ in year $t$, the cumulative real return over $n$ years is
$$
R_{\mathrm{real}}=\prod_{t=1}^n\frac{1+r_t}{1+\pi_t}-1.
$$

**Choice of index.** Suppose you deposit just enough money to cover four semesters of tuition at today’s rate. When the deposit matures, how many semesters will the after-tax balance cover at the tuition rate in effect then?

A consumer price index (CPI) tracks price changes across many goods and services. Its weights reflect the spending patterns of the population it covers. Tuition is only one item. If your after-tax return just matches the increase in the CPI and tuition rises faster, the balance at maturity will fall short of four semesters’ tuition.

To cover all four semesters at the rate in effect at maturity, the cumulative after-tax nominal return must at least match the percentage increase in tuition per semester over the same period. You can set an after-tax [[hurdle-rate|hurdle rate]] using the expected increase in tuition, then check the result against the actual increase at maturity.

## Connections

Once a deposit matures, we can use the observed change in prices over the term to calculate the real return. In [[discounted-cash-flow|discounted cash flow valuation]], the payment is still in the future, so we need an assumption about future prices.

Suppose a payment of USD 105 is due in one year and prices rise by $5\%$ over the year. The payment will buy as much then as USD 100 buys today. Expressing the amount in today’s dollars leaves the payment date unchanged.

To find out what the payment is worth today, we still have to discount it. Given our inflation assumption, a real annual discount rate of $2\%$ implies a nominal annual discount rate of
$$
1.02\times1.05-1=7.1\%.
$$
Use the nominal rate to discount the payment expressed in future dollars. Use the real rate if you first express it in today’s dollars.

![Divide USD 105 by 1.071, or first divide by 1.05 to get USD 100 in today’s prices and then divide by 1.02. Either way, the present value is about USD 98.04.](#fig-1)
*Both amounts at the top represent the same payment due in one year. Moving across changes only the price level used to measure it. The two calculations give the same present value.*

We assumed $5\%$ inflation for the coming year. Can we read expected inflation directly from bond yields? In the United States, investors often compare the [[yield-curve-and-duration|yields to maturity]] on a nominal Treasury security and a Treasury Inflation-Protected Security (TIPS) with the same maturity. Denote the two yields by $y_{\mathrm{nom}}$ and $y_{\mathrm{TIPS}}$, respectively. Breakeven inflation is
$$
\pi_{\mathrm{BE}}=y_{\mathrm{nom}}-y_{\mathrm{TIPS}}.
$$
Inflation risk premiums and differences in liquidity between the two securities also affect the spread. It can therefore move even when inflation expectations are unchanged.

To forecast a firm's cash flows, we also need to consider the firm's [[pricing-power|pricing power]]. How much can it raise selling prices, and how much more will it pay for materials, labor and replacement equipment?

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=1cm,y=1cm,>=Stealth,every node/.style={font=\large,inner sep=2pt}]
  \definecolor{sea}{HTML}{126453}
  \definecolor{ink}{HTML}{34516B}
  \node[align=center] at (0,4.75) {一年后收款（美元）};
  \node[draw=ink,fill=ink!5,text=ink,rounded corners=3pt,minimum width=3.4cm,minimum height=1.25cm,align=center] (nom) at (-3,3.6) {按届时价格\\$105$};
  \node[draw=sea,fill=sea!6,text=sea,rounded corners=3pt,minimum width=3.4cm,minimum height=1.25cm,align=center] (real) at (3,3.6) {按今天价格\\$100$};
  \draw[->,semithick,black!75] (nom.east) -- node[above=1.5pt] {$\div\,1.05$} (real.west);
  \node[draw=black!55,fill=black!3,rounded corners=3pt,minimum width=3.5cm,minimum height=1.2cm,align=center] (pv) at (0,0) {今天的现值\\$\approx 98.04$};
  \draw[->,thick,ink] (nom.south) -- (-3,0) -- (pv.west);
  \draw[->,thick,sea] (real.south) -- (3,0) -- (pv.east);
  \node[align=center,fill=white,text=ink] at (-3,1.7) {按名义折现率\\$\div\,1.071$};
  \node[align=center,fill=white,text=sea] at (3,1.7) {按实际折现率\\$\div\,1.02$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=1cm,y=1cm,>=Stealth,every node/.style={font=\large,inner sep=2pt}]
  \definecolor{sea}{HTML}{126453}
  \definecolor{ink}{HTML}{34516B}
  \node[align=center] at (0,4.75) {Payment in one year (USD)};
  \node[draw=ink,fill=ink!5,text=ink,rounded corners=3pt,minimum width=3.4cm,minimum height=1.25cm,align=center] (nom) at (-3,3.6) {Future prices\\$105$};
  \node[draw=sea,fill=sea!6,text=sea,rounded corners=3pt,minimum width=3.4cm,minimum height=1.25cm,align=center] (real) at (3,3.6) {Today's prices\\$100$};
  \draw[->,semithick,black!75] (nom.east) -- node[above=1.5pt] {$\div\,1.05$} (real.west);
  \node[draw=black!55,fill=black!3,rounded corners=3pt,minimum width=3.5cm,minimum height=1.2cm,align=center] (pv) at (0,0) {Present value\\$\approx 98.04$};
  \draw[->,thick,ink] (nom.south) -- (-3,0) -- (pv.west);
  \draw[->,thick,sea] (real.south) -- (3,0) -- (pv.east);
  \node[align=center,fill=white,text=ink] at (-3,1.7) {Nominal rate\\$\div\,1.071$};
  \node[align=center,fill=white,text=sea] at (3,1.7) {Real rate\\$\div\,1.02$};
\end{tikzpicture}
```
