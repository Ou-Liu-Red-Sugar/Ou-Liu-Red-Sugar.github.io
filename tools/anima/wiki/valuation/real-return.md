+++
order = 16
catalog_order = 530
related = ["compound-interest", "hurdle-rate", "yield-curve-and-duration", "pricing-power"]
aliases = ["实际回报率", "通胀调整后收益率"]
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

年初有一笔钱，正好够买一篮子商品。要是把这笔钱存进银行，一年后连本带息能买几篮同样的商品？这笔钱的购买力比年初增减了百分之几，就是它的**实际收益率**。

## 定义

设一笔投资在持有期内的名义总收益率为 $r$。假定期间收到的利息、股息等都用于再投资，没有额外存取款。记所选价格指数在同一时期内的变动率为 $\pi>-1$。按这项指数衡量，持有期的**实际收益率**为
$$
r_{\mathrm{real}}=\frac{1+r}{1+\pi}-1
=\frac{r-\pi}{1+\pi}.
$$

## 例子

把篮子里商品的种类和数量固定下来，买这一篮子商品的花费就只随价格变化。假设年初买一篮要花 100 美元，年末要花 105 美元，按这一篮子商品编制的价格指数就上涨了 $5\%$。

把年初的 100 美元存上一年，按 $3\%$ 的年利率，到期的税前本息合计 103 美元，只够买 $103/105$ 篮。税前实际收益率为
$$
\frac{103}{105}-1\approx-1.90\%.
$$

假如商品仍涨价 $5\%$，存款年利率提高到 $6\%$，到期的税前本息就够买一整篮，还能剩下 1 美元。若到期时只对利息征税，税率为 $25\%$，就得从 6 美元利息中拿出 1.50 美元缴税。税前和税后的实际收益率分别为
$$
\begin{aligned}
r_{\mathrm{pre}}&=\frac{106}{105}-1\approx 0.95\%,\\
r_{\mathrm{net}}&=\frac{104.50}{105}-1\approx-0.48\%.
\end{aligned}
$$
缴税后，这笔钱又不够买一整篮了。

## 性质

**减法近似.** 当收益率和通胀率都较低时，定义中的分母 $1+\pi$ 接近 1，可以用 $r-\pi$ 粗估实际收益率。第一笔存款按这种算法得到 $3\%-5\%=-2\%$，比精确计算的税前结果低约 0.10 个百分点。

**多年收益.** 如果每年把本息一起续存，逐年的利息会按[[compound-interest|复利]]累积，同一篮子商品的价格也会逐年变化。记第 $t$ 年的名义收益率和通胀率为 $r_t$ 和 $\pi_t$，则 $n$ 年累计实际收益率为
$$
R_{\mathrm{real}}=\prod_{t=1}^n\frac{1+r_t}{1+\pi_t}-1.
$$
如果把第一笔存款的本息按原利率续存一年，物价也再涨 $5\%$，则两年累计的税前实际收益率为
$$
R_{\mathrm{real}}=\left(\frac{103}{105}\right)^2-1\approx-3.77\%.
$$

**价格指数的选择.** 如果这笔钱是给孩子存的学费，几年后够交几个学期？居民消费价格指数（CPI）汇总了许多商品和服务的价格变动。一项支出在指数所覆盖人群的消费总支出中占比越大，权重就越高。学费在自家开支中所占的比例，可能和它在 CPI 中的权重相差很大。

要是只打算用这笔钱交学费，就得看每学期的学费涨了多少。为了保住原来能交的学期数，可以把存款期间学费的涨幅作为这笔存款的税后[[hurdle-rate|最低要求回报率]]。

## 关联

持有期结束后，可以用这段时间的物价变动数据算出实际收益率。做[[discounted-cash-flow|贴现现金流估值]]时，要对未来的物价作假设。假如未来一年物价上涨 $5\%$，一年后收到的 105 美元按今天的价格算就相当于 100 美元。

换算成今天的价格后，收款日仍在一年之后。要算这笔现金流的现值，还得折现。若实际年折现率为 $2\%$，对应的名义年折现率为
$$
1.02\times1.05-1=7.1\%.
$$
把现金流和折现率都按名义口径计算，或都按实际口径计算，所得现值相同（单位为美元）。
$$
\frac{105}{1.071}=\frac{100}{1.02}\approx98.04.
$$

能从债券市场上直接读出投资者预期的通胀率吗？在美国市场，常把普通国债和同期限通胀保值国债（TIPS）的[[yield-curve-and-duration|到期收益率]]放在一起比较。分别记两者的收益率为 $y_{\mathrm{nom}}$ 和 $y_{\mathrm{TIPS}}$，则盈亏平衡通胀率为
$$
\pi_{\mathrm{BE}}=y_{\mathrm{nom}}-y_{\mathrm{TIPS}}.
$$
这个利差除了反映通胀预期，还受通胀风险溢价和两种债券流动性差异的影响。

即使知道一般物价会涨多少，要预测一家企业能留下多少现金，还得看它能否凭借[[pricing-power|定价权]]提高售价，以及原材料、人工和设备更新各要多花多少钱。

# real return

Suppose you have just enough money to buy a basket of goods. If you deposit the money in a bank for a year, how many such baskets can you buy with the principal and interest at maturity? The **real return** is the percentage change in the purchasing power of your money.

## Definition

Let $r$ be the nominal total return on an investment over a holding period, and let $\pi>-1$ be the rate of change in a chosen price index over that period. Assume all distributions are reinvested and there are no additional deposits or withdrawals. The **real return** measured against this index is
$$
r_{\mathrm{real}}=\frac{1+r}{1+\pi}-1
=\frac{r-\pi}{1+\pi}.
$$

## Examples

Keep the goods and quantities in the basket fixed. Its cost then changes only when prices change. Suppose the basket costs USD 100 at the start of the year and USD 105 at year-end. A price index based on this basket rises by $5\%$.

A one-year deposit of USD 100 paying $3\%$ grows to USD 103 before tax. At year-end prices, that buys only $103/105$ of the basket. The real return before tax is
$$
\frac{103}{105}-1\approx-1.90\%.
$$

If prices still rise by $5\%$ but the deposit earns $6\%$, the balance before tax pays for the basket with USD 1 to spare. Suppose a $25\%$ tax on interest is due at maturity. That takes USD 1.50 out of the USD 6 in interest. The real returns before and after tax are
$$
\begin{aligned}
r_{\mathrm{pre}}&=\frac{106}{105}-1\approx 0.95\%,\\
r_{\mathrm{net}}&=\frac{104.50}{105}-1\approx-0.48\%.
\end{aligned}
$$
After tax, the balance again falls short of the cost of a full basket.

## Properties

**Approximation.** At low rates of return and inflation, the denominator $1+\pi$ is close to 1, so $r-\pi$ approximates the real return. For the first deposit, $3\%-5\%=-2\%$ understates the pretax real return by about 0.10 percentage points.

**Several years.** If you roll over principal and interest each year, the interest [[compound-interest|compounds]]. The cost of the basket can change each year too. Given nominal returns $r_t$ and inflation rates $\pi_t$ in years $t=1,\ldots,n$, the cumulative real return is
$$
R_{\mathrm{real}}=\prod_{t=1}^n\frac{1+r_t}{1+\pi_t}-1.
$$
If the first deposit rolls over at the same rate for a second year and prices rise by another $5\%$, the cumulative pretax real return over the two years is
$$
R_{\mathrm{real}}=\left(\frac{103}{105}\right)^2-1\approx-3.77\%.
$$

**Choice of index.** If you are saving for tuition, how many semesters will the money cover in a few years? A consumer price index (CPI) tracks price changes across a wide range of goods and services. The weights reflect how people in the population covered by the index spend their money. Tuition's share of your household budget may differ substantially from its weight in the CPI.

To cover as many semesters as you can today, your after-tax return must at least match the percentage increase in tuition. That increase sets the after-tax [[hurdle-rate|hurdle rate]] for this goal.

## Connections

Once the holding period ends, we can use the observed change in the price index to calculate the real return. In [[discounted-cash-flow|discounted cash flow valuation]], we need an assumption about future prices. If prices rise by $5\%$ over the next year, a payment of USD 105 in a year's time will buy as much as USD 100 buys today.

The USD 100 measures the purchasing power of the future payment in today's dollars. The payment is still a year away, so we must discount it to find its present value. A real annual discount rate of $2\%$ implies a nominal annual rate of
$$
1.02\times1.05-1=7.1\%.
$$
Matching the nominal payment with the nominal rate gives the same present value in US dollars as discounting the inflation-adjusted payment at the real rate.
$$
\frac{105}{1.071}=\frac{100}{1.02}\approx98.04.
$$

Can we read expected inflation directly from bond yields? In the United States, a common measure of breakeven inflation uses the [[yield-curve-and-duration|yields to maturity]] on a nominal Treasury security and a Treasury Inflation-Protected Security (TIPS) of the same maturity. Denote the two yields by $y_{\mathrm{nom}}$ and $y_{\mathrm{TIPS}}$, respectively. Breakeven inflation is
$$
\pi_{\mathrm{BE}}=y_{\mathrm{nom}}-y_{\mathrm{TIPS}}.
$$
This spread reflects expected inflation, the inflation risk premium and differences in liquidity between the two securities.

To forecast a firm's cash flows, we also need to consider the firm's [[pricing-power|pricing power]]. How much can it raise selling prices, and how much more will it pay for materials, labor and replacement equipment?
