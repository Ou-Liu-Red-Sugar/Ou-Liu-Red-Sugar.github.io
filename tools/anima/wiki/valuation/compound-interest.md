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
+++

# 复利

同一笔存款，年利率没变，第二年为什么能比第一年多得利息？如果第一年末把利息并入本金，第二年这笔利息就会跟着生息。这种计息方式叫作**复利**。

## 定义

按复利计息时，每一期的计息本金都包含此前各期转入的利息。设初始本金为 $P_0$，每期利率固定为 $j$，各期利息都在期末并入本金。中途没有其他存取款，经过 $n$ 个完整计息期，本利和为
$$
P_n=P_0(1+j)^n.
$$

## 例子

存入 10,000 美元，年利率为 $8\%$，每年年末把利息并入本金。第一年的利息是 800 美元。第二年按 10,800 美元计息，利息增至 864 美元。多出的 $800\times 8\%=64$ 美元，正是第一年那笔利息赚来的。

如果每年都只按最初存入的本金计息，算的就是**单利**，每年的利息都是 800 美元。30 年下来，两种算法相差多少？

![本金为 10,000 美元，年利率为 8%。第 30 年末，单利本利和为 34,000 美元，按年复利约为 100,627 美元，相差约 66,627 美元。](#fig-1)
*两条线分别连接各年末的本利和。最初的 10,000 美元在两种算法下赚取的利息相同，差额全部来自历年利息再赚到的利息。*

第 30 年末，两种算法的差额约占复利账户余额的三分之二。以美元为单位，这笔差额为
$$
\begin{aligned}
&10{,}000\left[1.08^{30}-(1+30\times0.08)\right]\\
&\quad\approx66{,}627.
\end{aligned}
$$

**有涨跌的投资.** 一笔投资无论是赚是亏，下一期的盈亏都按上一期末的金额计算。设各期总收益率为 $r_1,\ldots,r_n$，中途没有外部资金进出，收到的分红全部再投资，则累计收益率为
$$
R=(1+r_1)(1+r_2)\cdots(1+r_n)-1.
$$
先涨 $50\%$ 再跌 $50\%$，两期收益率的算术平均数为零。由于第二期损失的是上涨后金额的一半，累计收益率为
$$
1.5\times0.5-1=-25\%.
$$

## 性质

**有效年利率.** 若把一年等分为 $m$ 个计息期，名义年利率为 $r$，每期利率就是 $j=r/m$。利息逐期并入本金，一年赚取的全部利息占年初本金的比例称为有效年利率，记作 $i$。
$$
i=\left(1+\frac rm\right)^m-1.
$$
例如名义年利率为 $12\%$，按月复利，每月的利率为 $1\%$，有效年利率为 $1.01^{12}-1\approx12.68\%$。

若固定名义年利率 $r$ 和年数 $t$，让每年计息的次数趋于无穷，就得到**连续复利**下的本利和
$$
\lim_{m\to\infty} P_0\left(1+\frac rm\right)^{mt}
=P_0e^{rt}.
$$

**翻倍时间.** 按固定的有效年利率 $i>0$ 折算，令 $(1+i)^t=2$，就能求出本利和达到初始本金两倍所需的年数。
$$
t=\frac{\ln 2}{\ln(1+i)}.
$$
用 72 法则可以粗估这个年数。以年利率 $8\%$、按年复利的存款为例，粗估为 $72/8=9$ 年，公式给出约 9.01 年。

这笔存款的利息只在每年年末入账。最初存入的 10,000 美元到第 9 年末增至约 19,990 美元，还差约 10 美元才翻倍。要等到第 10 年末利息入账，余额才首次超过 20,000 美元。

**票息再投资.** 上例的存款利息每年自动并入本金。债券持有人收到票息后，可以自行决定如何再投资。

假设按面值 100 美元买入一张两年期债券，每年年末付息 8 美元，到期按面值还本。第二年末，持有人收到本金和最后一期票息，共 108 美元。第一年末收到的 8 美元还可以再投资一年。若按 $3\%$ 或 $8\%$ 的年利率再投资，到期时手中的总额分别为（单位为美元）
$$
\begin{aligned}
108+8\times1.03&=116.24,\\
108+8\times1.08&=116.64.
\end{aligned}
$$
如果把 100 美元按 $8\%$ 的年利率存两年，每年末将利息并入本金，到期也有 116.64 美元。

## 关联

知道未来要用多少钱，也能倒算今天要存多少。设存款的有效年利率为 $i$，把 $t$ 年后所需的金额 $F$ [[discounted-cash-flow|贴现]]到今天，其现值为
$$
P_0=\frac{F}{(1+i)^t}.
$$

企业也可以把一部分利润投回经营。若原有业务的利润不变，新增资本从次年开始贡献利润，利润的增长速度就取决于[[reinvestment-rate|再投资率]]与新增资本的[[roic|回报率]]。

# compound interest

Why can a deposit earn more interest in the second year than in the first if the annual rate stays the same? If the first year's interest is added to the principal at year-end, it earns interest in the second year. This is **compound interest**.

## Definition

Under compound interest, the principal for each period includes the interest credited in previous periods. Let $P_0$ be the initial principal and $j$ the fixed interest rate per period. Interest is added to principal at the end of each period. With no further deposits or withdrawals, the balance after $n$ full periods is
$$
P_n=P_0(1+j)^n.
$$

## Examples

Suppose we deposit USD 10,000 at $8\%$ a year, with interest added to the principal at each year-end. The first year's interest is USD 800. In the second year, the balance of USD 10,800 earns USD 864. The first year's interest accounts for the extra $800\times8\%=64$ dollars.

With **simple interest**, only the initial deposit earns interest, giving us USD 800 each year. How far apart are the two balances after 30 years?

![On USD 10,000 at 8% a year, the balance after 30 years is USD 34,000 with simple interest and about USD 100,627 with annual compounding, a difference of about USD 66,627.](#fig-1)
*The lines connect the year-end balances. The original USD 10,000 earns the same amount under either method. The gap between the lines comes entirely from interest earned on earlier interest.*

The difference accounts for about two thirds of the ending balance with annual compounding. In US dollars, it is
$$
\begin{aligned}
&10{,}000\left[1.08^{30}-(1+30\times0.08)\right]\\
&\quad\approx66{,}627.
\end{aligned}
$$

**Gains and losses.** When an investment rises or falls in value, the next period's gain or loss is measured against that new value. Let $r_1,\ldots,r_n$ be the successive total returns. With no external cash flows and all distributions reinvested, the cumulative return is
$$
R=(1+r_1)(1+r_2)\cdots(1+r_n)-1.
$$
A gain of $50\%$ followed by a loss of $50\%$ gives an arithmetic average return of zero. The loss takes half of the higher balance, so the cumulative return is
$$
1.5\times0.5-1=-25\%.
$$

## Properties

**Effective annual rate.** For a nominal annual rate $r$ compounded over $m$ equal periods per year, the rate per period is $j=r/m$. The effective annual rate is the total interest earned in one year as a fraction of the opening balance.
$$
i=\left(1+\frac rm\right)^m-1.
$$
A nominal annual rate of $12\%$ compounded monthly gives $1\%$ per month and an effective annual rate of $1.01^{12}-1\approx12.68\%$.

Keep the nominal annual rate $r$ and the number of years $t$ fixed. As the number of compounding periods per year increases without bound, the balance approaches the value under **continuous compounding**.
$$
\lim_{m\to\infty}P_0\left(1+\frac rm\right)^{mt}
=P_0e^{rt}.
$$

**Doubling time.** At a constant effective annual rate $i>0$, solving $(1+i)^t=2$ gives the time in years for a deposit to double.
$$
t=\frac{\ln 2}{\ln(1+i)}.
$$
The rule of 72 gives a quick estimate. For the deposit earning $8\%$ compounded annually, the estimate is $72/8=9$ years. The formula gives about 9.01 years.

Interest on this deposit is credited only at year-end. At the end of year nine, the original USD 10,000 has grown to about USD 19,990, still about USD 10 short of doubling. The balance first exceeds USD 20,000 when the next interest payment is credited at the end of year ten.

**Coupon reinvestment.** In the deposit example, interest is automatically added to the principal each year. A bondholder can decide how to reinvest each coupon.

Suppose we buy a two-year bond at its face value of USD 100. It pays USD 8 at each year-end and repays principal at maturity. At the end of year two, the principal and final coupon total USD 108. The USD 8 received at the end of year one can earn interest for a year. Reinvesting it at $3\%$ or $8\%$ gives the following totals at maturity, respectively, in US dollars.
$$
\begin{aligned}
108+8\times1.03&=116.24,\\
108+8\times1.08&=116.64.
\end{aligned}
$$
The same USD 100 in a two-year deposit earning $8\%$ compounded annually would also grow to USD 116.64.

## Connections

Given a future target, we can work backwards to find the deposit required today. At an effective annual rate of $i$, [[discounted-cash-flow|discounting]] the amount $F$ needed in $t$ years gives its present value.
$$
P_0=\frac{F}{(1+i)^t}.
$$

A business may reinvest only part of its profit. If existing operations earn a constant profit and new investment starts contributing the following year, earnings growth depends on the [[reinvestment-rate|reinvestment rate]] and the [[roic|return on new capital]].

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
