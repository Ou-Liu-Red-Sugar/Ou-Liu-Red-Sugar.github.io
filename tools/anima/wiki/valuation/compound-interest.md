+++
order = 14
catalog_order = 528
related = ["real-return", "compound-annual-growth-rate", "reinvestment-rate", "discounted-cash-flow"]
aliases = ["利滚利", "复利计息", "compounding"]
keywords = ["复合增长", "有效年利率", "连续复利", "72 法则", "Rule of 72"]
passages = [
  { url = "/zh/notebook/compounding-inflation-opportunity-cost/#nb-a04-compounding", order = 168 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/compounding-inflation-opportunity-cost/"
zh = "NB-A04 · 复利、通胀与机会成本"
en = "NB-A04 · Compounding and Opportunity Cost"

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "What Is Compound Interest?"
url = "https://www.investor.gov/additional-resources/information/youth/teachers-classroom-resources/what-compound-interest"
lang = "en"
locators = [
  { locator = "Rule of 72" },
]

[[references]]
author = "OpenStax"
title = "Principles of Finance"
url = "https://openstax.org/books/principles-finance/pages/8-4-stated-versus-effective-rates"
lang = "en"
locators = [
  { locator = "§ 8.4 Stated versus Effective Rates" },
]

[[references]]
author = "OpenStax"
title = "College Algebra 2e"
url = "https://openstax.org/books/college-algebra-2e/pages/6-key-equations"
lang = "en"
locators = [
  { locator = "Chapter 6, Key Equations, Compound Interest and Continuous Growth" },
]

[[references]]
author = "CFA Institute"
title = "Interest Rate Risk and Return"
url = "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/interest-rate-risk-and-return"
lang = "en"
locators = [
  { locator = "2026 Level I, Sources of return and reinvestment risk" },
]
[[references]]
author = "Aswath Damodaran"
title = "The Fundamental Determinants of Growth"
url = "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/valquestions/growth.htm"
lang = "en"
locators = [
  { locator = "Growth in Operating Income · Stable Return on Capital Scenario" },
]

+++

# 复利

同一笔存款，年利率没变，第二年为什么能比第一年多得利息？如果第一年末把利息并入本金，第二年这笔利息也会生息。这种计息方式叫作**复利**。

## 定义

按复利计息时，每一期的计息本金都包含此前各期转入的利息。设初始本金为 $P_0$，每期利率固定为 $j$，各期利息都在期末并入本金。中途没有其他存取款，经过 $n$ 个完整计息期，本利和为
$$
P_n=P_0(1+j)^n.
$$

## 例子

存入 10,000 美元，年利率为 $8\%$，每年末把利息并入本金。第一年的利息是 800 美元。第二年按 10,800 美元计息，利息增至 864 美元。多出的 $800\times 8\%=64$ 美元，就来自第一年末并入本金的那 800 美元。

如果每年都只按最初存入的本金计息，算的就是**单利**。在这个例子里，假设每年所得的 800 美元利息也留在账户里，但不再生息。30 年下来，两个账户的余额会相差多少？

![本金为 10,000 美元，年利率为 8%。第 30 年末，单利本利和为 34,000 美元，按年复利约为 100,627 美元，相差约 66,627 美元。](#fig-1)
*虚线和实线分别连接按单利和按年复利计算的年末余额。单利账户每年增加的金额相同，复利账户每年增加的金额越来越大。*

第 30 年末，按年复利比按单利多赚的利息（美元）为
$$
\begin{aligned}
&10{,}000\left[1.08^{30}-(1+30\times0.08)\right]\\
&\quad\approx66{,}627.
\end{aligned}
$$

这笔差额约占复利账户期末余额的三分之二。每年末并入本金的利息，从下一年起都会继续生息。

**投资的盈亏.** 上例的存款每年都有利息入账，下一年的计息本金就会增加。一笔投资有赚有亏，下一期计算收益的基数也会随之增加或减少。设各期总收益率为 $r_1,\ldots,r_n$，中途没有外部资金进出，收到的分红全部再投资，则累计收益率为
$$
R=(1+r_1)(1+r_2)\cdots(1+r_n)-1.
$$
例如，先涨 $50\%$ 再跌 $50\%$，两期收益率的算术平均数为零。第二期亏掉的是上涨后金额的一半，比第一期赚的还多，因此累计收益率为
$$
1.5\times0.5-1=-25\%.
$$

## 性质

**有效年利率.** 上面的存款每年只把利息并入本金一次。如果名义年利率仍为 $8\%$，改成每月把利息并入本金，一年能多赚多少利息？

设名义年利率为 $r$，一年分成 $m$ 个等长的计息期，每期利率为 $j=r/m$。利息逐期并入本金，一年所获利息占年初本金的比例称为**有效年利率** $i$，即
$$
i=\left(1+\frac rm\right)^m-1.
$$
按月复利时，一年有 12 个计息期。代入 $8\%$ 的名义年利率，得到
$$
i=\left(1+\frac{0.08}{12}\right)^{12}-1\approx8.30\%.
$$
本金同为 10,000 美元，按月复利第一年就比按年复利多得约 30 美元。

若固定名义年利率 $r$ 和年数 $t$，让每年计息的次数趋于无穷，就得到**连续复利**下的本利和
$$
\lim_{m\to\infty} P_0\left(1+\frac rm\right)^{mt}
=P_0e^{rt}.
$$

**翻倍时间.** 本利和达到初始本金的两倍，要等多久？按固定的有效年利率 $i>0$ 折算，解方程 $(1+i)^t=2$，得到所需的年数
$$
t=\frac{\ln 2}{\ln(1+i)}.
$$
用 **72 法则** 粗估翻倍时间时，要取有效年利率百分号前的数。回到最初那笔按年复利的存款，有效年利率是 $8\%$，估算的年数为
$$
t\approx\frac{72}{100i}=\frac{72}{8}=9.
$$
按对数公式折算，翻倍时间约为 9.01 年。那要到哪一年末，账户余额才会达到或超过初始本金的两倍？

这笔存款只在年末计入利息。最初存入的 10,000 美元到第 9 年末增至约 19,990 美元，还差约 10 美元才翻倍。要等到第 10 年末利息入账，余额才首次超过 20,000 美元。

**票息再投资.** 上例的存款利息每年自动并入本金。债券持有人收到票息后，可以自行决定如何再投资。

假设按面值 100 美元买入一张两年期债券，每年末付息 8 美元，到期按面值还本。第一年末收到的 8 美元票息还可以再投资一年。到第二年末，债券本身会支付本金和最后一期票息，共 108 美元。若首笔票息按年利率 $3\%$ 或 $8\%$ 再投资，到期时持有人手中的总额（美元）分别为
$$
\begin{aligned}
108+8\times1.03&=116.24,\\
108+8\times1.08&=116.64.
\end{aligned}
$$
把同样的 100 美元按 $8\%$ 的年利率存两年，每年末将利息并入本金，到期也有 116.64 美元，恰好与首笔票息按 $8\%$ 再投资的结果相同。

## 关联

知道未来要用多少钱，也能倒算今天要存多少。设存款的有效年利率为 $i$，把 $t$ 年后所需的金额 $F$ [[discounted-cash-flow|贴现]]到今天，其现值为
$$
P_0=\frac{F}{(1+i)^t}.
$$

存款利息可以全部并入本金，企业则往往只把一部分利润投回经营。设公司第 $t$ 年的[[nopat|税后经营利润]]为 $E_t>0$，其中用于净投资的比例为 $b_t$。这个比例就是当年的[[reinvestment-rate|再投资率]]，年末的净投资额为 $b_tE_t$。

假设原有业务的税后经营利润保持不变，年末这笔新投资从次年起贡献利润。记这笔投资在第 $t+1$ 年的税后经营回报率为 $q_{t+1}$，则公司次年的税后经营利润变动额和增长率分别为
$$
\begin{aligned}
E_{t+1}-E_t&=b_tE_tq_{t+1},\\
\frac{E_{t+1}-E_t}{E_t}&=b_tq_{t+1}.
\end{aligned}
$$
这里用的是新增投资的回报率，未必等于公司整体的[[roic|投入资本回报率]]。

# compound interest

Why can a deposit earn more interest in the second year than in the first if the annual rate stays the same? When the bank adds the first year’s interest to the principal at year-end, that interest starts earning interest of its own. This is **compound interest**.

## Definition

Under compound interest, the principal for each period includes the interest credited in previous periods. Let $P_0$ be the initial principal and $j$ the fixed interest rate per period. Interest is added to principal at the end of each period. With no further deposits or withdrawals, the balance after $n$ full periods is
$$
P_n=P_0(1+j)^n.
$$

## Examples

Suppose we deposit USD 10,000 at $8\%$ a year, with interest added to the principal at each year-end. The first year’s interest is USD 800. In the second year, the balance of USD 10,800 earns USD 864. The interest credited at the end of year one earns an extra $800\times8\%=64$ dollars in year two.

With **simple interest**, only the original principal earns interest. For this comparison, suppose we leave the USD 800 of interest in the account each year. How far apart are the two balances after 30 years?

![On USD 10,000 at 8% a year, the balance after 30 years is USD 34,000 with simple interest and about USD 100,627 with annual compounding, a difference of about USD 66,627.](#fig-1)
*The dashed line shows the year-end balance with simple interest. It rises by the same amount each year. The solid line shows the balance with annual compounding, where the yearly gains grow larger.*

At the end of year 30, the difference in US dollars is
$$
\begin{aligned}
&10{,}000\left[1.08^{30}-(1+30\times0.08)\right]\\
&\quad\approx66{,}627.
\end{aligned}
$$

The gap amounts to about two thirds of the ending balance with annual compounding. Each year’s interest starts earning interest of its own the following year.

**Gains and losses.** For the deposit above, the principal grows each time the bank credits interest. Other investments can lose value, so the base for the next period’s return can also shrink. Let $r_1,\ldots,r_n$ be the successive total returns. With no external cash flows and all distributions reinvested, the cumulative return is
$$
R=(1+r_1)(1+r_2)\cdots(1+r_n)-1.
$$
A gain of $50\%$ followed by a loss of $50\%$ gives an arithmetic average return of zero. The loss wipes out half of the higher balance, more than the first period’s gain. The cumulative return is
$$
1.5\times0.5-1=-25\%.
$$

## Properties

**Effective annual rate.** The deposit above compounds annually. How much more interest would it earn in the first year if the bank compounded monthly at the same nominal annual rate of $8\%$?

For a nominal annual rate $r$ compounded over $m$ equal periods per year, the rate per period is $j=r/m$. The **effective annual rate** $i$ is the total interest earned in one year as a fraction of the opening balance.
$$
i=\left(1+\frac rm\right)^m-1.
$$
With monthly compounding, there are 12 periods per year. At a nominal annual rate of $8\%$, the effective annual rate is
$$
i=\left(1+\frac{0.08}{12}\right)^{12}-1\approx8.30\%.
$$
On USD 10,000 that amounts to about USD 30 more interest in the first year than with annual compounding.

Keep the nominal annual rate $r$ and the number of years $t$ fixed. As the number of compounding periods per year increases without bound, the balance approaches the value under **continuous compounding**.
$$
\lim_{m\to\infty}P_0\left(1+\frac rm\right)^{mt}
=P_0e^{rt}.
$$

**Doubling time.** How long does it take for a deposit to double? At a constant effective annual rate $i>0$, solving $(1+i)^t=2$ gives the time in years
$$
t=\frac{\ln 2}{\ln(1+i)}.
$$
The **rule of 72** estimates the doubling time using the effective annual rate in percent. For the original deposit earning $8\%$ compounded annually, the estimate in years is
$$
t\approx\frac{72}{100i}=\frac{72}{8}=9.
$$
The logarithmic formula gives about 9.01 years. At which year-end will the account balance first reach or exceed twice the initial deposit?

Interest on this deposit is credited only at year-end. At the end of year nine, the original USD 10,000 has grown to about USD 19,990, still about USD 10 short of doubling. The balance first exceeds USD 20,000 when the next interest payment is credited at the end of year ten.

**Coupon reinvestment.** In the deposit example, interest is automatically added to the principal each year. A bondholder can decide how to reinvest each coupon.

Suppose we buy a two-year bond at its face value of USD 100. It pays USD 8 at each year-end and repays principal at maturity. We can reinvest the first coupon for one year. At the end of year two, the principal and final coupon total USD 108. If we reinvest the first coupon at $3\%$ or $8\%$, the corresponding totals at maturity in US dollars are
$$
\begin{aligned}
108+8\times1.03&=116.24,\\
108+8\times1.08&=116.64.
\end{aligned}
$$
A two-year deposit of USD 100 earning $8\%$ compounded annually also grows to USD 116.64, matching the bond investment when we reinvest the first coupon at $8\%$.

## Connections

Given a future target, we can work backwards to find the deposit required today. At an effective annual rate of $i$, [[discounted-cash-flow|discounting]] the amount $F$ needed in $t$ years gives its present value.
$$
P_0=\frac{F}{(1+i)^t}.
$$

A depositor can reinvest all the interest earned. A company may reinvest only part of its profit. Suppose a company earns [[nopat|net operating profit after tax]] of $E_t>0$ in year $t$ and reinvests a fraction $b_t$ at year-end. Its [[reinvestment-rate|reinvestment rate]] is $b_t$ and its net investment is $b_tE_t$.

Assume after-tax profit from existing operations stays constant and the new investment begins contributing to profit the following year. Let $q_{t+1}$ be the after-tax operating return on that investment in year $t+1$. The change in net operating profit after tax and the corresponding growth rate are
$$
\begin{aligned}
E_{t+1}-E_t&=b_tE_tq_{t+1},\\
\frac{E_{t+1}-E_t}{E_t}&=b_tq_{t+1}.
\end{aligned}
$$
The return on this new investment may differ from the company’s overall [[roic|return on invested capital]].

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=.18cm,y=.43cm,>=Stealth,every node/.style={font=\small}]
  \draw[->,black!70] (0,0) -- (39,0) node[below] {年数};
  \draw[->,black!70] (0,0) -- (0,11.7) node[above right] {本利和（美元）};
  \draw[black!65,dashed,line width=.8pt] (0,1)--(30,3.4) node[anchor=north east,yshift=-17pt,xshift=1pt] {单利 $34{,}000$};
  \draw[teal!65!black,line width=1pt,domain=0:30,samples=31] plot (\x,{1.08^(\x)}) node[above left] {年复利 $100{,}627$};
  \draw[<->,red!60!black,line width=.7pt] (30,3.4)-- node[right] {$+66{,}627$} (30,10.0627);
  \fill[black!80] (0,1) circle (1.5pt) node[left] {$10{,}000$};
  \foreach \yr in {10,20,30} {
    \draw[black!70] (\yr,0)--(\yr,-.18) node[below] {$\yr$};
    \fill[teal!65!black] (\yr,{1.08^(\yr)}) circle (1.6pt);
    \fill[black!65] (\yr,{1+.08*\yr}) circle (1.6pt);
  }
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=.18cm,y=.43cm,>=Stealth,every node/.style={font=\small}]
  \draw[->,black!70] (0,0) -- (39,0) node[below] {Years};
  \draw[->,black!70] (0,0) -- (0,11.7) node[above right] {Balance (USD)};
  \draw[black!65,dashed,line width=.8pt] (0,1)--(30,3.4) node[anchor=north east,yshift=-17pt,xshift=1pt] {Simple $34{,}000$};
  \draw[teal!65!black,line width=1pt,domain=0:30,samples=31] plot (\x,{1.08^(\x)}) node[above left] {Annual compounding $100{,}627$};
  \draw[<->,red!60!black,line width=.7pt] (30,3.4)-- node[right] {$+66{,}627$} (30,10.0627);
  \fill[black!80] (0,1) circle (1.5pt) node[left] {$10{,}000$};
  \foreach \yr in {10,20,30} {
    \draw[black!70] (\yr,0)--(\yr,-.18) node[below] {$\yr$};
    \fill[teal!65!black] (\yr,{1.08^(\yr)}) circle (1.6pt);
    \fill[black!65] (\yr,{1+.08*\yr}) circle (1.6pt);
  }
\end{tikzpicture}
```
