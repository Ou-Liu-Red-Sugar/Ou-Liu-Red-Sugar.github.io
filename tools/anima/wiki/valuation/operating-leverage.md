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
+++

# 经营杠杆

一趟航班少卖了几张票，航空公司能省下几份餐食的钱。可是航班照飞，飞机的租金一分也省不下来。

假设这条航线的班次和平均票价都不变。旅客少一成，票款收入也少一成，总成本却未必能少一成。如果这条航线原来赚得就不多，营业利润的降幅就可能远超一成。这就是**经营杠杆**的作用。

## 定义

在单价、销售组合、单位变动成本和[[fixed-variable-costs|固定成本]]总额不变的范围内，**经营杠杆系数**（degree of operating leverage，DOL）衡量营业利润对销量变化的敏感程度。

记基期的营业收入为 $R>0$，营业利润为 $\mathrm{OP}\ne0$。若只有销量发生变化，记由此引起的收入变动额和营业利润变动额分别为 $\Delta R$ 和 $\Delta\mathrm{OP}$。当 $\Delta R\ne0$ 时，
$$
\mathrm{DOL}=\frac{\Delta\mathrm{OP}/\mathrm{OP}}{\Delta R/R}.
$$
若要用[[ebit|息税前利润]]（EBIT）代替营业利润，须先确认利息和所得税之外的其他非经营损益合计为零。

## 例子

假设一家航空公司经营一组航线，每季度的固定成本为 78 M 美元。班次、票价、各类客票的销售比例和每位旅客的变动成本都不变，每多收 1 美元票款，扣除变动成本后还剩 0.8 美元。以 M 美元为单位，季度收入为 105 时，营业利润为
$$
0.8\times105-78=6.
$$

如果旅客人数减少一成，票款收入就降到 $105\times0.9=94.5$。这笔收入还够支付这组航线的全部营业成本吗？

![横轴为季度收入，纵轴为营业利润。收入从 105 降至 94.5，营业利润从 6 降至负 2.4，途中在收入为 97.5 处穿过横轴。金额均为 M 美元。](#fig-1)
*直线与横轴相交处是盈亏平衡点。季度收入达到 97.5 M 美元时，票款恰好够支付全部营业成本。*

收入降到 94.5 时，营业利润为 $0.8\times94.5-78=-2.4$。这组航线从盈利 6 M 美元转为亏损 2.4 M 美元，所以营业利润的降幅超过了 $100\%$。以收入为 105 M 美元的季度为基期，
$$
\begin{aligned}
\frac{\Delta\mathrm{OP}}{\mathrm{OP}}&=\frac{-2.4-6}{6}=-140\%,\\
\mathrm{DOL}&=\frac{-140\%}{-10\%}=14.
\end{aligned}
$$

营业利润的降幅是收入降幅的 14 倍。若看金额，收入少了 10.5 M 美元，营业利润只少了 8.4 M 美元。

## 性质

**盈亏平衡点.** 经营杠杆系数为什么会随基期收入而变？从收入中扣除变动成本，剩下的就是[[contribution-margin|边际贡献]]。边际贡献占收入的比例称为边际贡献率，记为 $m>0$。设固定成本总额为 $F>0$。营业利润和盈亏平衡收入分别为
$$
\mathrm{OP}=mR-F,\qquad R^*=\frac{F}{m}.
$$
在上例的条件下，多卖票不增加固定成本，新增的边际贡献就全部转为营业利润。计算基期的营业利润时，还要从边际贡献中扣掉固定成本。因此，增量营业利润率高于基期的平均营业利润率。
$$
\frac{\Delta\mathrm{OP}}{\Delta R}=m>m-\frac{F}{R}=\frac{\mathrm{OP}}{R}.
$$
用增量营业利润率除以基期的平均营业利润率，便得到
$$
\begin{aligned}
\mathrm{DOL}&=\frac{mR}{mR-F}\\
&=1+\frac{F}{\mathrm{OP}}=\frac{R}{R-R^*}.
\end{aligned}
$$
上例中，票款收入只要下降 $(105-97.5)/105\approx7.14\%$，营业利润就降到了零。基期收入越接近盈亏平衡点，同样一笔收入变化引起的利润增减额，占原来盈亏金额的比例就越高。在盈亏平衡点上，基期利润为零，系数无定义。

如果改用亏损的季度作基期，经营杠杆系数为 $94.5/(94.5-97.5)=-31.5$。系数为负，是因为基期的营业利润为负。只要还在亏损，多卖票每增加 1 美元收入，亏损就会减少 0.8 美元。

**提价和增加销量.** 考察航空公司的[[pricing-power|定价权]]时，不能把靠提价多收的票款也按上例的边际贡献率计算。票价不变时，每多收 1 美元票款，变动成本也会增加 0.2 美元。若旅客人数和总成本都不变，靠提价多收的 1 美元就全部转为营业利润。如果航空公司按票价的一定比例支付佣金，提价就会增加成本，计算利润时还要扣除新增的佣金。

**利息负担.** 再看票价不变、只有销量变化的情形。假设航空公司从营业利润中扣除固定利息 $I$ 后就得到税前利润 $B=mR-F-I$。由于利息不变，税前利润与营业利润的变动额相同，计算变动率时用的基数却不同。当基期税前利润 $B\ne0$ 时，税前利润对收入的敏感程度为
$$
\frac{\Delta B/B}{\Delta R/R}=\frac{mR}{mR-F-I}.
$$
即使票款收入高于经营上的盈亏平衡点，营业利润也可能还不够付息。

## 关联

航班起飞后，空着的座位就没法再卖了。工厂多生产出来的产品却可以留作库存。在[[capacity-and-inventory-cycle|产能和库存周期]]明显的行业，产能利用率提高后，增加的产量还要卖出去才能增加销售收入。

要看销量变化怎样影响每股收益，还得考虑利息、所得税、优先股股息和普通股股数。若景气年份较高的销量使原本为正的全年每股收益进一步上升，同一股价对应的[[price-earnings-ratio|市盈率]]就会下降。判断这只股票有多少[[margin-of-safety|安全边际]]时，可以按平常年份的销量重新估计全年每股收益，再用同一股价计算市盈率。

# operating leverage

When a flight goes ahead with fewer passengers, the airline can save on meals, but the aircraft lease costs just as much. If the schedule and average fare stay the same, a 10% drop in passenger numbers cuts ticket revenue by 10%. Total costs may fall by much less. If the route earned little to begin with, operating profit can fall by considerably more than 10%. This is the effect of **operating leverage**.

## Definition

The **degree of operating leverage** (DOL) measures how sensitive operating profit is to sales volume over a range in which selling prices, sales mix, variable cost per unit and total [[fixed-variable-costs|fixed costs]] remain constant.

Let $R>0$ and $\mathrm{OP}\ne0$ denote initial revenue and operating profit. Let $\Delta R$ and $\Delta\mathrm{OP}$ denote the changes in revenue and operating profit due solely to a change in volume. For $\Delta R\ne0$,
$$
\mathrm{DOL}=\frac{\Delta\mathrm{OP}/\mathrm{OP}}{\Delta R/R}.
$$
[[ebit|Earnings before interest and taxes]] (EBIT) can stand in for operating profit here if all nonoperating items other than interest and income taxes net to zero.

## Examples

Suppose an airline operates a group of routes with quarterly fixed costs of USD 78 million. The flight schedule, fares, mix of tickets and variable cost per passenger stay the same. Each extra dollar in ticket revenue leaves 80 cents after variable costs. In millions of dollars, quarterly revenue of 105 gives operating profit of
$$
0.8\times105-78=6.
$$

If passenger numbers fall by 10%, ticket revenue drops to $105\times0.9=94.5$. Is that enough to cover the operating costs of these routes?

![Quarterly revenue is on the horizontal axis and operating profit on the vertical axis, both in millions of dollars. As revenue falls from 105 to 94.5, operating profit drops from 6 to minus 2.4, crossing zero at 97.5 in revenue.](#fig-1)
*The line crosses the horizontal axis at break-even. Quarterly ticket revenue of USD 97.5 million exactly covers operating costs.*

At revenue of 94.5, operating profit is $0.8\times94.5-78=-2.4$. The decline exceeds $100\%$ because it wipes out the initial USD 6 million profit and leaves a USD 2.4 million loss. Using the original quarter as the base,
$$
\begin{aligned}
\frac{\Delta\mathrm{OP}}{\mathrm{OP}}&=\frac{-2.4-6}{6}=-140\%,\\
\mathrm{DOL}&=\frac{-140\%}{-10\%}=14.
\end{aligned}
$$

The percentage decline in operating profit is 14 times the percentage decline in revenue. In dollar terms, operating profit falls by USD 8.4 million, less than the USD 10.5 million drop in revenue.

## Properties

**Break-even point.** Why does the degree of operating leverage depend on the starting level of revenue? Revenue less variable costs is the [[contribution-margin|contribution margin]]. The share of revenue that remains is the contribution margin ratio, denoted by $m>0$. With fixed costs $F>0$ for the period, operating profit and break-even revenue are
$$
\mathrm{OP}=mR-F,\qquad R^*=\frac{F}{m}.
$$
In the example, carrying more passengers on existing flights leaves fixed costs unchanged. The entire increase in contribution margin goes to operating profit. In the base quarter, part of the contribution margin goes toward covering fixed costs. The incremental operating margin therefore exceeds the average operating margin for that quarter.
$$
\frac{\Delta\mathrm{OP}}{\Delta R}=m>m-\frac{F}{R}=\frac{\mathrm{OP}}{R}.
$$
Dividing the first margin by the second gives
$$
\begin{aligned}
\mathrm{DOL}&=\frac{mR}{mR-F}\\
&=1+\frac{F}{\mathrm{OP}}=\frac{R}{R-R^*}.
\end{aligned}
$$
In the example, a revenue decline of just $(105-97.5)/105\approx7.14\%$ eliminates the entire profit. The closer initial revenue is to break-even, the larger the percentage swing in profit for a given dollar change in sales. At break-even, initial operating profit is zero and DOL is undefined.

Taking the loss-making quarter as the base instead gives $94.5/(94.5-97.5)=-31.5$. The ratio is negative because the base quarter shows an operating loss. While the routes are still losing money, each additional dollar from ticket sales reduces the loss by 80 cents.

**Price and volume.** When assessing the airline’s [[pricing-power|pricing power]], we need to distinguish fare increases from higher ticket volumes. Selling more tickets at the same fare adds 20 cents in variable costs for every extra dollar of revenue. If passenger numbers and total costs stay the same, an extra dollar of revenue from a fare increase goes entirely to operating profit. If commissions rise with fares, the extra commission reduces the gain from a price increase.

**Interest expense.** Suppose again that only sales volume changes. If fixed interest expense $I$ is the only deduction from operating profit, pretax profit is $B=mR-F-I$. With interest fixed, pretax and operating profit change by the same dollar amount, but their percentage changes use different bases. If initial pretax profit $B\ne0$, the sensitivity of pretax profit to revenue is
$$
\frac{\Delta B/B}{\Delta R/R}=\frac{mR}{mR-F-I}.
$$
Even above the operating break-even point, the airline may earn too little to cover interest.

## Connections

When a flight departs, the airline loses the chance to sell any empty seats. A manufacturer can hold unsold output in inventory. In industries with pronounced [[capacity-and-inventory-cycle|capacity and inventory cycles]], running a plant at higher capacity raises sales revenue only if the extra output sells.

The effect of volume on earnings per share also depends on interest, income taxes, preferred dividends and the number of common shares outstanding. If high volumes in a boom lift already positive annual earnings per share, the [[price-earnings-ratio|price-to-earnings ratio]] (P/E) at a given share price falls. To assess the [[margin-of-safety|margin of safety]], estimate annual earnings per share at normal sales volumes and recalculate the multiple at the same share price.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[x=0.54cm,y=0.32cm,>=Stealth,every node/.style={font=\small}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \draw[black!70,->] (91,-5.1)--(91,8.4) node[above] {$\mathrm{OP}$};
  \draw[black!70,->] (91,0)--(108.4,0) node[right] {$R$};
  \draw[dashed,black!45] (91,-2.4) node[left,text=rust] {$-2.4$} --(94.5,-2.4)--(94.5,0) node[above,text=black] {$94.5$};
  \draw[dashed,black!45] (91,6) node[left,text=sea] {$6$} --(105,6)--(105,0) node[below,text=black] {$105$};
  \draw[rust,very thick] (92,-4.4)--(97.5,0);
  \draw[sea,very thick] (97.5,0)--(107,7.6);
  \node[left] at (91,0) {$0$};
  \fill[rust] (94.5,-2.4) circle (2.4pt);
  \fill[sea] (105,6) circle (2.4pt);
  \fill[black!80] (97.5,0) circle (2.4pt) node[below=4pt] {$97.5$};
\end{tikzpicture}
```
