+++
order = 9
catalog_order = 492
related = ["fixed-variable-costs", "contribution-margin", "roic", "pricing-power", "capacity-and-inventory-cycle", "unit-economics", "margin-of-safety"]
keywords = ["经营杠杆系数", "DOL", "degree of operating leverage", "固定成本占比", "盈亏平衡点"]
passages = [
  { url = "/zh/notebook/cost-structure-operating-leverage/#nb-d03-capacity-leverage", order = 172 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/cost-structure-operating-leverage/"
zh = "NB-D03 · 成本结构与经营杠杆"
en = "NB-D03 · Cost Structure and Operating Leverage"

[[references]]
author = "Mitchell Franklin, Patty Graybeal and Dixon Cooper"
title = "Principles of Accounting, Volume 2: Managerial Accounting"
url = "https://openstax.org/books/principles-managerial-accounting/pages/3-5-calculate-and-interpret-a-companys-margin-of-safety-and-operating-leverage"
lang = "en"
locators = [
  { locator = "§ 3.5 · Operating Leverage" },
]

[[references]]
author = "ACCA"
title = "Cost-volume-profit analysis"
url = "https://www.accaglobal.com/uk/en/student/exam-support-resources/fundamentals-exams-study-resources/f5/technical-articles/CVP-analysis.html"
lang = "en"
locators = [
  { locator = "Limitations of cost-volume profit analysis" },
]

[[references]]
author = "U.S. Securities and Exchange Commission"
title = "Non-GAAP Financial Measures"
url = "https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures"
lang = "en"
locators = [
  { locator = "Questions 103.01–103.02" },
]
[[references]]
author = "IFRS Foundation"
title = "IAS 33 Earnings per Share"
url = "https://www.ifrs.org/issued-standards/list-of-standards/ias-33-earnings-per-share/"
lang = "en"
locators = [
  { locator = "About · basic EPS in consolidated financial statements" },
]
+++

# 经营杠杆

一趟航班少卖了几张票，航空公司可以少备几份餐食。可是航班照飞，飞机每月的固定租金一分也省不下来。

假设这条航线下季度的班次和平均票价都不变，旅客人数比本季度少了一成。票款收入也会少一成，总成本的降幅却可能小得多。若这条航线原来赚得就不多，营业利润的降幅就可能远超一成。这就是**经营杠杆**的作用。

## 定义

**经营杠杆系数**（degree of operating leverage，DOL）衡量的是销量变化时，营业利润的变动率相当于营业收入变动率的多少倍。这里假定在所考察的销量范围内，单价、销售组合、单位变动成本和[[fixed-variable-costs|固定成本]]总额都不变。

记基期的营业收入为 $R>0$，营业利润为 $\mathrm{OP}\ne0$。若只有销量发生变化，记由此引起的收入变动额和营业利润变动额分别为 $\Delta R$ 和 $\Delta\mathrm{OP}$。当 $\Delta R\ne0$ 时，
$$
\mathrm{DOL}=\frac{\Delta\mathrm{OP}/\mathrm{OP}}{\Delta R/R}.
$$
由于单价和销售组合不变，收入的变动率也就是销量的变动率。

## 例子

假设一家航空公司只经营这条航线，每季度的固定成本为 78 M 美元。第一季度和第二季度的班次相同，两个季度都有空座。各类客票的售价和销售比例不变，每位旅客的变动成本也不变。每收 1 美元票款，扣除变动成本后还剩 0.8 美元。第一季度的票款收入为 105 M 美元。以 M 美元计，这一季的营业利润为
$$
0.8\times105-78=6.
$$

若第二季度旅客人数减少一成，票款收入就降到 $105\times0.9=94.5$ M 美元。这笔收入还够支付全部营业成本吗？

![横轴为季度票款收入，纵轴为营业利润，单位均为 M 美元。第一季收入 105，营业利润 6。第二季收入 94.5，营业亏损 2.4。两点之间的直线在收入 97.5 处穿过横轴。](#fig-1)
*横轴是季度票款收入 $R$，纵轴是营业利润 $\mathrm{OP}$，单位均为 M 美元。直线与横轴交于盈亏平衡点，此时票款恰好够支付全部营业成本。*

第二季度的票款收入低于盈亏平衡所需的 97.5 M 美元，营业利润为 $0.8\times94.5-78=-2.4$ M 美元。从盈利 6 M 美元降到盈亏平衡，营业利润的降幅已经是 $100\%$。再转为亏损，降幅就超过了 $100\%$。以第一季度为基期，
$$
\begin{aligned}
\frac{\Delta\mathrm{OP}}{\mathrm{OP}}&=\frac{-2.4-6}{6}=-140\%,\\
\mathrm{DOL}&=\frac{-140\%}{-10\%}=14.
\end{aligned}
$$

按百分比看，营业利润的降幅是收入降幅的 14 倍。按金额看，收入少了 10.5 M 美元，营业利润只少了 8.4 M 美元。营业利润的降幅之所以很大，是因为这 8.4 M 美元要和第一季度仅有的 6 M 美元利润相比。

## 性质

**基期与盈亏平衡点.** 两季的成本结构没变，若改用第二季度作基期，经营杠杆系数还会是 14 吗？

先看票价不变时，多卖票能增加多少营业利润。票款收入扣除变动成本后，余下的就是[[contribution-margin|边际贡献]]。它占收入的比例称为边际贡献率，记为 $m>0$。本例的边际贡献率为 $80\%$。当边际贡献恰好抵得上固定成本总额 $F>0$ 时，营业利润为零。这时的收入称为盈亏平衡收入，记为 $R^*$。以 M 美元计，
$$
\begin{aligned}
\mathrm{OP}&=mR-F,\\
R^*&=\frac{F}{m}=\frac{78}{0.8}=97.5.
\end{aligned}
$$
在现有班次还有空座时，多卖票不增加固定成本，新增的边际贡献就全部转为营业利润。计算基期的营业利润时，还要从边际贡献中扣掉固定成本。因此，增量营业利润率高于基期的平均营业利润率。
$$
\frac{\Delta\mathrm{OP}}{\Delta R}=m>m-\frac{F}{R}=\frac{\mathrm{OP}}{R}.
$$
把定义中的两项变动率重新整理，就能看出经营杠杆系数与这两个利润率的关系。
$$
\begin{aligned}
\mathrm{DOL}
&=\frac{\Delta\mathrm{OP}/\Delta R}{\mathrm{OP}/R}\\
&=\frac{mR}{mR-F}=1+\frac{F}{\mathrm{OP}}\\
&=\frac{R}{R-R^*}.
\end{aligned}
$$
以第一季度为基期，票款收入只要下降
$$
\frac{105-97.5}{105}\approx7.14\%,
$$
营业利润就会降到零。这段变化仍以第一季度的 6 M 美元营业利润为基数，经营杠杆系数仍是 14。若以盈亏平衡点为基期，营业利润为零，系数就没有定义。

基期收入越接近盈亏平衡点，原来的利润或亏损金额就越小。营业利润变动同样的金额，按百分比看，变动幅度就越大。第二季度的收入离盈亏平衡点更近，但这时航线已经亏损。以这一季为基期，经营杠杆系数为
$$
\mathrm{DOL}=\frac{94.5}{94.5-97.5}=-31.5.
$$
负号来自基期的营业亏损。票价不变、现有班次还有空座时，多卖票每增加 1 美元收入，营业亏损就减少 0.8 美元，直到盈亏平衡。

**提价和增加销量.** 同样多收 1 美元票款，若靠的是提价，营业利润也只增加 0.8 美元吗？多卖票要多运送旅客，每多收 1 美元就要多付 0.2 美元变动成本。若旅客人数和总成本都不变，提价多收的 1 美元就全部转为营业利润。考察航空公司的[[pricing-power|定价权]]时还要看哪些成本随票价变动。例如，公司若按票价的一定比例支付佣金，提价后就得扣掉新增的佣金。

**营业利润与利息负担.** 这条航线赚了钱，航空公司的营业利润就够付利息吗？若想用公司报表中的[[ebit|息税前利润]]（EBIT）代替航线的营业利润，得先核对两者是否相等。本文从净利润加回利息费用和所得税费用得到 EBIT，其中还可能包含利息收入等非经营性损益。只有这些项目在两期各自合计为零，EBIT 才在两期都等于营业利润。

仍假设票价不变，只有客流量变化。假定营业利润与税前利润之间只差一笔固定利息费用 $I$，则税前利润为 $B=mR-F-I$。由于利息不变，税前利润与营业利润的变动额相同，计算变动率时用的基数却不同。当基期税前利润 $B\ne0$ 时，税前利润对收入的敏感程度为
$$
\frac{\Delta B/B}{\Delta R/R}=\frac{mR}{mR-F-I}.
$$
即使这条航线的票款收入超过了经营上的盈亏平衡点，航空公司赚到的营业利润也可能还不够付息。

## 关联

航班起飞后，空着的座位就没法再卖了。工厂多生产出来的产品则可以留作库存，等下个季度再卖。在[[capacity-and-inventory-cycle|产能和库存周期]]明显的行业，产量增加了，销量未必同步增加。要用经营杠杆系数估算营业利润的变化，得看实际多卖了多少。

销量的变化又会怎样影响公司的[[earnings-per-share|基本每股收益]]？从营业利润算起，先考虑利息、所得税和优先股股息等，算出归属于母公司普通股股东的净利润，再按当期发行在外普通股的加权平均股数折算到每股。

如果景气年份的旺盛需求推高了原本为正的每股收益，同一股价对应的[[price-earnings-ratio|市盈率]]就会下降。用平常年份的销量重算每股收益和市盈率，可以看出低市盈率在多大程度上依赖旺盛的需求。要判断买价有多少[[margin-of-safety|安全边际]]，还要把它与估算的每股价值作比较。

# operating leverage

When fewer passengers book a flight, the airline can save on meals. But as long as the flight goes ahead, the fixed monthly lease payment on the aircraft stays the same.

Suppose the route’s flight schedule and average fare stay the same next quarter but the route carries 10% fewer passengers. Ticket revenue also falls by 10%, while total costs may fall by much less. If the route earned little to begin with, operating profit can fall by considerably more than 10%. This is the effect of **operating leverage**.

## Definition

The **degree of operating leverage** (DOL) compares the percentage change in operating profit with the percentage change in revenue when only sales volume changes. We assume that selling prices, sales mix, variable cost per unit and total [[fixed-variable-costs|fixed costs]] remain constant within the relevant range of sales volume.

Let $R>0$ and $\mathrm{OP}\ne0$ denote initial revenue and operating profit. Let $\Delta R$ and $\Delta\mathrm{OP}$ denote the changes in revenue and operating profit due solely to a change in volume. For $\Delta R\ne0$,
$$
\mathrm{DOL}=\frac{\Delta\mathrm{OP}/\mathrm{OP}}{\Delta R/R}.
$$
With prices and the sales mix held constant, revenue changes by the same percentage as sales volume.

## Examples

Suppose the airline operates only this route and has quarterly fixed costs of USD 78 million. In both quarters, the airline runs the same number of flights and has seats to spare. Fares, the mix of tickets sold and variable cost per passenger stay the same. Each dollar in ticket revenue leaves 80 cents after variable costs. In millions of US dollars, first-quarter ticket revenue of 105 gives operating profit of
$$
0.8\times105-78=6.
$$

If passenger numbers fall by 10% in the second quarter, ticket revenue falls to USD 94.5 million ($105\times0.9$). Is that enough to cover all operating costs?

![Quarterly revenue is on the horizontal axis and operating profit on the vertical axis, both in millions of dollars. As revenue falls from 105 to 94.5, operating profit drops from 6 to minus 2.4, crossing zero at 97.5 in revenue.](#fig-1)
*Quarterly ticket revenue $R$ and operating profit $\mathrm{OP}$ are in millions of US dollars. The line crosses the horizontal axis where ticket revenue exactly covers operating costs.*

Second-quarter ticket revenue falls short of the USD 97.5 million needed to break even. In millions of US dollars, operating profit is $0.8\times94.5-78=-2.4$. Falling to zero would already mean a $100\%$ decline in profit. Moving into a loss makes the decline larger still. Using the first quarter as the base,
$$
\begin{aligned}
\frac{\Delta\mathrm{OP}}{\mathrm{OP}}&=\frac{-2.4-6}{6}=-140\%,\\
\mathrm{DOL}&=\frac{-140\%}{-10\%}=14.
\end{aligned}
$$

The percentage decline in operating profit is 14 times the percentage decline in revenue. In dollar terms, operating profit falls by USD 8.4 million and revenue by USD 10.5 million. The percentage decline in profit is so large because first-quarter profit is just USD 6 million.

## Properties

**The base period and the break-even point.** The cost structure is the same in both quarters. Would DOL still be 14 if we took the second quarter as our starting point?

Consider how much extra profit the airline earns by selling more tickets at unchanged fares. Ticket revenue less variable costs is the [[contribution-margin|contribution margin]]. The contribution margin ratio $m>0$ is the share of revenue left after variable costs, $80\%$ here. Let $F>0$ denote total fixed costs. At break-even revenue $R^*$, the contribution margin just covers fixed costs. In millions of US dollars,
$$
\begin{aligned}
\mathrm{OP}&=mR-F,\\
R^*&=\frac{F}{m}=\frac{78}{0.8}=97.5.
\end{aligned}
$$
As long as seats are available, the airline can carry more passengers without adding flights. Fixed costs stay the same, so the entire increase in contribution margin goes to operating profit. The average operating margin in the base quarter reflects the deduction of fixed costs. The incremental operating margin is therefore higher.
$$
\frac{\Delta\mathrm{OP}}{\Delta R}=m>m-\frac{F}{R}=\frac{\mathrm{OP}}{R}.
$$
Rearranging the definition of DOL gives the ratio of these two margins.
$$
\begin{aligned}
\mathrm{DOL}
&=\frac{\Delta\mathrm{OP}/\Delta R}{\mathrm{OP}/R}\\
&=\frac{mR}{mR-F}=1+\frac{F}{\mathrm{OP}}\\
&=\frac{R}{R-R^*}.
\end{aligned}
$$
Starting from first-quarter revenue, the decline needed to bring operating profit to zero is
$$
\frac{105-97.5}{105}\approx7.14\%.
$$
DOL for that decline is still 14 because the base is still the first quarter, when the route earned USD 6 million. If we use the break-even point itself as the base, initial operating profit is zero and DOL is undefined.

The closer base revenue is to break-even, the smaller the initial profit or loss. The same dollar change in revenue then produces a larger percentage swing in operating profit. Second-quarter revenue is closer to break-even, but the airline is now operating at a loss. Using that quarter as the base gives
$$
\mathrm{DOL}=\frac{94.5}{94.5-97.5}=-31.5.
$$
The minus sign comes from the loss in the base quarter. At unchanged fares and with seats to spare, every extra dollar from selling more tickets still reduces the loss by 80 cents until the route breaks even.

**Price and volume.** What if the extra dollar of ticket revenue comes from raising fares? Selling more tickets at the same fare adds 20 cents in variable costs for every extra dollar of revenue. If passenger numbers and total costs stay the same, an extra dollar from a fare increase goes entirely to operating profit. To assess the airline’s [[pricing-power|pricing power]], check which costs vary with fares. For example, if commissions rise with fares, the extra commission reduces the gain from a price increase.

**Operating profit and interest expense.** If the route earns an operating profit, can the airline cover its interest expense? First check whether the airline’s [[ebit|earnings before interest and taxes]] (EBIT) can stand in for operating profit. Here we calculate EBIT by adding interest expense and income tax expense back to net income. Nonoperating items such as interest income remain in EBIT. EBIT equals operating profit in both quarters only if those items net to zero in each quarter.

Suppose again that only sales volume changes. If fixed interest expense $I$ is the only difference between operating profit and pretax profit, the airline’s pretax profit is $B=mR-F-I$. With interest fixed, pretax and operating profit change by the same dollar amount, but their percentage changes use different bases. If initial pretax profit $B\ne0$, the sensitivity of pretax profit to revenue is
$$
\frac{\Delta B/B}{\Delta R/R}=\frac{mR}{mR-F-I}.
$$
Even above the operating break-even point, the airline may earn too little to cover interest.

## Connections

Once a flight departs, the airline loses the chance to sell any empty seats. A manufacturer can hold unsold output in inventory until next quarter. In industries with pronounced [[capacity-and-inventory-cycle|capacity and inventory cycles]], sales volume may lag production. To estimate how volume affects operating profit, use units sold.

To see how changes in sales volume affect [[earnings-per-share|basic earnings per share]] (EPS), start with the company’s operating profit. Account for interest, income taxes, preferred dividends and other relevant items to arrive at net income attributable to the parent’s common shareholders. Divide that amount by the weighted average number of common shares outstanding during the period.

If unusually strong demand lifts already positive annual EPS, the [[price-earnings-ratio|price-to-earnings ratio]] (P/E) at a given share price falls. Recalculating EPS and P/E at normal sales volumes shows how much the low multiple depends on that demand. To assess the [[margin-of-safety|margin of safety]], compare the share price with an estimate of value per share.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[x=0.54cm,y=0.32cm,>=Stealth,every node/.style={font=\large}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \draw[black!70,->] (91,-5.1)--(91,8.4) node[above] {$\mathrm{OP}$};
  \draw[black!70,->] (91,0)--(108.4,0) node[right] {$R$};
  \draw[dashed,black!45] (91,-2.4) node[left,text=rust] {$-2.4$} --(94.5,-2.4)--(94.5,0) node[above,text=black] {$94.5$};
  \draw[dashed,black!45] (91,6) node[left,text=sea] {$6$} --(105,6)--(105,0) node[below,text=black] {$105$};
  \draw[rust,very thick] (92,-4.4)--(97.5,0);
  \draw[sea,very thick] (97.5,0)--(107,7.6);
  \node[left] at (91,0) {$0$};
  \draw[black!70] (92,.22)--(92,-.22) node[below=2pt] {$92$};
  \fill[rust] (94.5,-2.4) circle (2.4pt);
  \fill[sea] (105,6) circle (2.4pt);
  \fill[black!80] (97.5,0) circle (2.4pt) node[below=4pt] {$97.5$};
\end{tikzpicture}
```
