+++
order = 9
catalog_order = 492
related = ["fixed-variable-costs", "contribution-margin", "roic", "pricing-power", "capacity-and-inventory-cycle", "unit-economics", "margin-of-safety"]
keywords = ["经营杠杆系数", "DOL", "degree of operating leverage", "固定成本占比", "盈亏平衡点", "包销量", "contracted purchase volume", "重庆啤酒", "Chongqing Brewery Co., Ltd.", "600132", "重庆嘉威啤酒有限公司", "Chongqing Jiawei Beer Co., Ltd."]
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

[[references]]
author = "重庆啤酒股份有限公司"
title = "关于公司涉及诉讼进展暨拟签订《调解协议》的公告（临 2025-036）"
url = "https://static.cninfo.com.cn/finalpage/2025-12-16/1224879812.PDF"
lang = "zh"
locators = [{ locator = "二（二）第 1 至 3 项 · 包销量及补量", page = 3 }, { locator = "二（二）第 3、4 项 · 补偿及未交订单", page = 4 }]

[[references]]
author = "重庆啤酒股份有限公司"
title = "关于公司涉及诉讼进展暨收到调解书的公告（临 2026-002）"
url = "https://dataclouds.cninfo.com.cn/shgonggao/hsomarket/2026/20260105/999ac864c3794c72abe22f912a7febfb.PDF"
lang = "zh"
locators = [{ locator = "二、本次诉讼的进展情况", page = 2 }]

[[references]]
author = "Chongqing Brewery Co., Ltd."
title = "Annual Report 2025"
url = "https://static.cninfo.com.cn/finalpage/2026-04-30/1225255251.PDF"
lang = "en"
locators = [
  { locator = "Jiawei Beer", page = 225 },
  { locator = "Mediation Agreement", page = 227 },
  { locator = "Contracted purchase volume", page = 228 },
]
+++

# 经营杠杆

假设一家航空公司在一条航线上按旅客人数订餐，每人一份，按实际订购的份数付费。订餐前少卖一张票，航空公司就能省下一份餐费，飞机每月的固定租金却一分也省不下来。

如果下季度这条航线的班次和平均票价都不变，旅客人数比本季度少一成，票款收入也会少一成，总成本的降幅却可能小得多。要是这条航线原来赚得就不多，营业利润的降幅就可能远超一成。这就是**经营杠杆**的作用。

## 定义

::: definition [经营杠杆] {#def-operating-leverage}
在一定范围内，[[fixed-variable-costs|固定经营成本]]总额不随销量增减。按百分比看，这些成本会影响营业利润对销量变化的敏感程度。这种作用称为**经营杠杆**。
:::

::: definition [经营杠杆系数] {#def-dol}
**经营杠杆系数**（degree of operating leverage，DOL）衡量的是销量变化时，营业利润的变动率相当于营业收入变动率的多少倍。

假设在所考察的销量范围内，单价、销售组合、单位变动成本和固定经营成本总额都不变。这里按变动成本法计算营业利润，固定经营成本在发生当期全额扣除。

记基期营业收入为 $R>0$，营业利润为 $\mathrm{OP}\ne0$。若只有销量发生变化，记由此引起的收入变动额和营业利润变动额分别为 $\Delta R$ 和 $\Delta\mathrm{OP}$。当 $\Delta R\ne0$ 时，
$$
\mathrm{DOL}=\frac{\Delta\mathrm{OP}/\mathrm{OP}}{\Delta R/R}.
$$
由于单价和销售组合不变，收入的变动率也就是销量的变动率。
:::

## 例子

**客流下降与航线亏损.**

假设这家航空公司只经营这一条航线，每季度的固定成本为 78 M 美元。第一、二季度的班次相同，两个季度都有空座。各类客票的售价和销售比例不变，每位旅客的餐费和其他变动成本也不变。每收 1 美元票款，扣除变动成本后还剩 0.8 美元。

第一季度的票款收入为 105 M 美元。以 M 美元计，这一季的营业利润为
$$
0.8\times105-78=6.
$$

若第二季度旅客人数减少一成，票款收入就降到 $105\times0.9=94.5$ M 美元。这笔收入还够支付全部营业成本吗？

![横轴为季度票款收入，纵轴为营业利润，单位均为 M 美元。第一季收入 105，营业利润 6。第二季收入 94.5，营业亏损 2.4。两点之间的直线在收入 97.5 处穿过横轴。](#fig-1)
*横轴是季度票款收入 $R$，纵轴是营业利润 $\mathrm{OP}$，单位均为 M 美元。直线与横轴交于盈亏平衡点，此时票款恰好够支付全部营业成本。*

第二季度的票款收入低于盈亏平衡所需的 97.5 M 美元。以 M 美元计，营业利润为
$$
0.8\times94.5-78=-2.4.
$$
从盈利 6 M 美元降到盈亏平衡，营业利润的降幅就已达到 $100\%$。再转为亏损，降幅就超过了 $100\%$。以第一季度为基期，可得
$$
\begin{aligned}
\frac{\Delta\mathrm{OP}}{\mathrm{OP}}&=\frac{-2.4-6}{6}=-140\%,\\
\mathrm{DOL}&=\frac{-140\%}{-10\%}=14.
\end{aligned}
$$

营业利润的降幅是收入降幅的 14 倍。按金额看，少收了 10.5 M 美元票款，同时也省下了 2.1 M 美元变动成本，所以营业利润少了 8.4 M 美元。降幅之所以这么大，是因为第一季度的营业利润只有 6 M 美元。

## 性质

**基期与成本条件.**

**基期与盈亏平衡点.** 两季的成本结构没变，若改用第二季度作基期，经营杠杆系数还会是 14 吗？

先看票价不变时，多卖票能增加多少营业利润。票款收入扣除变动成本后，余下的就是[[contribution-margin|边际贡献]]。它占收入的比例称为边际贡献率，记为 $m>0$，本例为 $80\%$。

当边际贡献恰好抵得上固定成本总额 $F>0$ 时，营业利润为零。这时的收入称为盈亏平衡收入，记为 $R^*$。以 M 美元计，
$$
\begin{aligned}
\mathrm{OP}&=mR-F,\\
R^*&=\frac{F}{m}=\frac{78}{0.8}=97.5.
\end{aligned}
$$
现有班次还有空座，多卖票不会增加固定成本。因此，每多收 1 美元票款，新增的 0.8 美元边际贡献就全部转为营业利润。计算基期的营业利润时，还要从边际贡献中扣掉固定成本，所以增量营业利润率高于基期的平均营业利润率。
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
营业利润就会降到零。从第一季度算到盈亏平衡点，经营杠杆系数仍是 14。如果把盈亏平衡点改作起点，基期营业利润就是零，系数也就没有定义。

基期收入越接近盈亏平衡点，原来的利润或亏损金额就越小。营业利润变动同样的金额，按百分比看，变动幅度就越大。第二季度的收入离盈亏平衡点更近，但这时航线已经亏损。以这一季为基期，经营杠杆系数为
$$
\mathrm{DOL}=\frac{94.5}{94.5-97.5}=-31.5.
$$
计算营业利润的变动率时，分母是第二季度的营业利润，负号就来自这笔亏损。若票价不变、现有班次还有空座，客流回升时每多收 1 美元票款，营业亏损就会减少 0.8 美元，直到盈亏平衡。

**提价和增加销量.** 如果多收的这 1 美元来自提价，营业利润也只增加 0.8 美元吗？多卖票要多运送旅客，每多收 1 美元就要多付 0.2 美元变动成本。若旅客人数和总成本都不变，提价多收的 1 美元就全部转为营业利润。考察航空公司的[[pricing-power|定价权]]时还要看哪些成本随票价变动。例如，公司若按票价的一定比例支付佣金，提价后就得扣掉新增的佣金。

**配餐费的下限.** 原来每少卖一张票，航空公司就可以少付一份餐费。如果配餐公司规定了最低收费，第一季度的经营杠杆系数还能用来推算第二季度的营业利润吗？

假设原例中每张票平均售价 100 美元，每位旅客的 20 美元变动成本中，餐费和其他费用各占 10 美元。现在只改配餐合同。航空公司每季至少要按 100 万份付费，超过 100 万份时按实际订购的份数付费。没订足的部分也计入当季成本，不能抵扣下季的餐费。

第一季度运送了 105 万人次，最低收费不影响当季利润。客流量一旦降到每季 100 万人次以下，订餐再少也得付 10 M 美元，因此这笔餐费要和原有的 78 M 美元固定成本一起扣除。每少一位旅客，航空公司就只能省下另外 10 美元的变动成本。

季度票款收入 $R$ 和营业利润均以 M 美元计，两者的关系为
$$
\mathrm{OP}=
\begin{cases}
0.8R-78,& R\ge 100,\\
0.9R-88,& R<100.
\end{cases}
$$

第二季度只需订 94.5 万份餐，却要按 100 万份付费。与原合同相比，航空公司多付了 5.5 万份餐费，合计 55 万美元。以 M 美元计，当季的营业利润为
$$
0.9\times94.5-88=-2.95.
$$
以第一季度为基期，票款收入从 105 M 美元降到 100 M 美元时，仍可用 14 倍推算利润降幅。收入再往下降，图中的直线就不再适用。

**营业利润与利息负担.** 回到按实际订餐份数付费的情形。这条航线赚了钱，航空公司的营业利润就够付利息吗？

如果想用公司的[[ebit|息税前利润]]（EBIT）代替营业利润，得先核对两者是否相等。这里从净利润加回利息费用和所得税费用得到 EBIT，其中还可能包含利息收入等非经营性损益。只有这些项目在两期各自合计为零，EBIT 才在两期都等于营业利润。

假设仍然只有客流量变化，营业利润与税前利润之间只差一笔固定利息费用 $I$，则税前利润为 $B=mR-F-I$。由于利息不变，税前利润与营业利润的变动额相同，计算变动率时用的基数却不同。当基期税前利润 $B\ne0$ 时，税前利润对收入的敏感程度为
$$
\frac{\Delta B/B}{\Delta R/R}=\frac{mR}{mR-F-I}.
$$
即使这条航线的票款收入超过了经营上的盈亏平衡点，航空公司赚到的营业利润也可能还不够付息。

## 关联

**从销量到每股收益.**

航班起飞后，空着的座位就没法再卖了。工厂多生产出来的产品则可以留作库存，等下个季度再卖。在[[capacity-and-inventory-cycle|产能和库存周期]]明显的行业，生产或采购的数量增加了，销量未必同步增加。要用经营杠杆系数估算营业利润的变化，得看实际多卖了多少。

销量的变化又会怎样影响公司的[[earnings-per-share|基本每股收益]]（EPS）？从营业利润算起，考虑利息、所得税、优先股股息等项目后，得到归属于母公司普通股股东的净利润 $Y$。记当期发行在外普通股的加权平均股数为 $\bar N$，则
$$
\mathrm{EPS}=\frac{Y}{\bar N}.
$$

如果景气年份的旺盛需求推高了原本为正的每股收益，同一股价对应的[[price-earnings-ratio|市盈率]]就会下降。用平常年份的销量重算每股收益和市盈率，可以看出低市盈率在多大程度上依赖旺盛的需求。要判断买价有多少[[margin-of-safety|安全边际]]，还要把它与估算的每股价值作比较。

## 补充

### 啤酒包销量与对外销量

按合同计算的采购量、实际收货量和对外销量，可能是三个不同的数。重庆啤酒（`600132`）与重庆嘉威啤酒有限公司于 2025 年 12 月 31 日签订调解协议。双方约定，2026 至 2028 年，重庆啤酒每年向嘉威采购 142,600 千升啤酒。协议把这个数量称为包销量。

假设某年重庆啤酒按约提前三个月提供了滚动计划，按照嘉威的产能、产品结构和每月上限合理安排订单，订足了全年包销量。再假设嘉威少交 100 千升，重庆啤酒当年实际收到 142,500 千升。按协议，少交的 100 千升也算在重庆啤酒已完成的包销量里，重庆啤酒无须为这部分付款。

假设年末这批啤酒还剩 500 千升库存，其余已全部售出。以千升计，重庆啤酒当年从这批货中卖出的数量为
$$
142{,}500-500=142{,}000.
$$
估算重庆啤酒当年销售这批货的营业收入，要用实际对外售出的 142,000 千升。直接用包销量会多算 600 千升，其中 100 千升没有交货，另有 500 千升还在库存里。

# operating leverage

Suppose an airline orders one meal per passenger on a route and pays only for the meals it orders. If the airline sells one fewer ticket before placing the order, it saves the cost of one meal. The monthly lease payment on the aircraft stays the same.

If the airline carries 10% fewer passengers on this route next quarter but keeps the same schedule and average fare, ticket revenue will fall by 10%. Total costs may fall by much less. If the route earned little to begin with, operating profit can fall by considerably more than 10%. This is the effect of **operating leverage**.

## Definition

::: definition [Operating leverage] {#def-operating-leverage}
Over a given range of sales volume, total [[fixed-variable-costs|fixed operating costs]] stay the same whether the business sells more or less. **Operating leverage** describes how those costs affect the percentage change in operating profit for a given percentage change in sales volume.
:::

::: definition [Degree of operating leverage] {#def-dol}
The **degree of operating leverage** (DOL) compares the percentage change in operating profit with the percentage change in revenue when only sales volume changes.

Assume that selling prices, the sales mix, variable cost per unit and total fixed operating costs remain constant over the relevant range of sales volume. Under variable costing, all fixed operating costs are deducted in the period in which they are incurred.

Let $R>0$ and $\mathrm{OP}\ne0$ denote revenue and operating profit in the base period. Let $\Delta R$ and $\Delta\mathrm{OP}$ denote the changes in revenue and operating profit due solely to a change in volume. For $\Delta R\ne0$,
$$
\mathrm{DOL}=\frac{\Delta\mathrm{OP}/\mathrm{OP}}{\Delta R/R}.
$$
With prices and the sales mix held constant, revenue changes by the same percentage as sales volume.
:::

## Examples

**From fewer passengers to an operating loss.**

Suppose the airline operates only this route and has quarterly fixed costs of USD 78 million. It runs the same number of flights in the first and second quarters and has seats to spare in both. Fares, the mix of tickets sold and variable costs per passenger, including meals, stay the same. Each dollar of ticket revenue leaves 80 cents after variable costs.

First-quarter ticket revenue is USD 105 million. In millions of US dollars, operating profit is
$$
0.8\times105-78=6.
$$

If passenger numbers fall by 10% in the second quarter, ticket revenue falls to USD 94.5 million ($105\times0.9$). Is that enough to cover all operating costs?

![Quarterly revenue is on the horizontal axis and operating profit on the vertical axis, both in millions of dollars. As revenue falls from 105 to 94.5, operating profit drops from 6 to minus 2.4, crossing zero at 97.5 in revenue.](#fig-1)
*Quarterly ticket revenue $R$ and operating profit $\mathrm{OP}$ are in millions of US dollars. The line crosses the horizontal axis where ticket revenue exactly covers operating costs.*

Second-quarter ticket revenue falls short of the USD 97.5 million needed to break even. In millions of US dollars, operating profit is
$$
0.8\times94.5-78=-2.4.
$$
Breaking even would mean a $100\%$ decline from first-quarter operating profit. Moving into a loss makes the decline larger still. Taking the first quarter as the base gives
$$
\begin{aligned}
\frac{\Delta\mathrm{OP}}{\mathrm{OP}}&=\frac{-2.4-6}{6}=-140\%,\\
\mathrm{DOL}&=\frac{-140\%}{-10\%}=14.
\end{aligned}
$$

The percentage decline in operating profit is 14 times the percentage decline in ticket revenue. In dollar terms, the airline loses USD 10.5 million in revenue but saves USD 2.1 million in variable costs, so operating profit falls by USD 8.4 million. The percentage decline is so large because first-quarter operating profit was just USD 6 million.

## Properties

**Base period and cost assumptions.**

**The base period and the break-even point.** The cost structure is the same in both quarters. Would DOL still be 14 if we took the second quarter as our starting point?

How much extra profit does the airline earn by selling more tickets at unchanged fares? Ticket revenue less variable costs is the [[contribution-margin|contribution margin]]. Expressed as a share of revenue, it gives the contribution margin ratio $m>0$, here $80\%$.

Let $F>0$ denote total fixed costs. At break-even revenue $R^*$, the contribution margin just covers fixed costs. In millions of US dollars,
$$
\begin{aligned}
\mathrm{OP}&=mR-F,\\
R^*&=\frac{F}{m}=\frac{78}{0.8}=97.5.
\end{aligned}
$$
As long as seats are available, the airline can carry more passengers without adding flights. Fixed costs stay the same, so all 80 cents of contribution margin on each extra dollar of revenue go to operating profit. The average operating margin in the base quarter reflects the deduction of fixed costs. The incremental operating margin is therefore higher.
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
Measuring both percentage changes from the first quarter still gives a DOL of 14. If we take the break-even point itself as the starting point, operating profit is zero and DOL is undefined.

The closer revenue in the base period is to break-even, the smaller the initial profit or loss. A given dollar change in operating profit then represents a larger percentage change. Second-quarter revenue is closer to break-even, but the airline is now operating at a loss. Using that quarter as the base gives
$$
\mathrm{DOL}=\frac{94.5}{94.5-97.5}=-31.5.
$$
The sign is negative because we measure the change in operating profit against a loss. At unchanged fares and with seats to spare, every extra dollar from selling more tickets still reduces the loss by 80 cents until the route breaks even.

**Price and volume.** What if the extra dollar of ticket revenue comes from raising fares? Selling more tickets at the same fare adds 20 cents in variable costs for every extra dollar of revenue. If passenger numbers and total costs stay the same, an extra dollar from a fare increase goes entirely to operating profit. To assess the airline’s [[pricing-power|pricing power]], check which costs vary with fares. For example, if commissions rise with fares, the extra commission reduces the gain from a price increase.

**A minimum catering charge.** So far, one fewer passenger has saved the airline the cost of one meal. Can we still use first-quarter DOL to forecast second-quarter profit if the caterer sets a minimum charge?

Suppose the original fare averaged USD 100. A meal cost USD 10 per passenger and other variable costs came to another USD 10. Now change only the catering contract. The airline must pay for at least one million meals each quarter. Above that minimum, it pays for the number ordered. The full charge counts as an expense for the quarter, with no credit toward future orders.

The airline carries 1.05 million passengers in the first quarter, so the minimum does not affect profit. Once traffic falls below one million passengers a quarter, the catering bill stays at USD 10 million. It now counts as a fixed cost alongside the original USD 78 million. For each additional passenger the airline loses, it saves only USD 10 in other variable costs.

With quarterly ticket revenue $R$ and operating profit in millions of US dollars, we have
$$
\mathrm{OP}=
\begin{cases}
0.8R-78,&R\ge100,\\
0.9R-88,&R<100.
\end{cases}
$$

In the second quarter, the airline orders 945,000 meals but pays for one million. That costs USD 550,000 more than under the original contract. Operating profit in millions of US dollars is now
$$
0.9\times94.5-88=-2.95.
$$
Starting from first-quarter revenue of USD 105 million, we can still apply a DOL of 14 down to USD 100 million. Below that point, the straight line in the chart no longer applies.

**Operating profit and interest expense.** Return to the original contract with no minimum charge. If the route earns an operating profit, can the airline cover its interest expense?

Before using [[ebit|earnings before interest and taxes]] (EBIT) in place of operating profit, check whether the figures agree. Here we calculate EBIT by adding interest expense and income tax expense back to net income. Nonoperating items such as interest income remain in EBIT. EBIT equals operating profit in both quarters only if those items net to zero in each quarter.

Suppose again that only passenger numbers change. If fixed interest expense $I$ is the only difference between operating profit and pretax profit, the airline’s pretax profit is $B=mR-F-I$. With interest fixed, the two measures change by the same dollar amount, but their percentage changes use different bases. If pretax profit in the base period is nonzero, its sensitivity to revenue is
$$
\frac{\Delta B/B}{\Delta R/R}=\frac{mR}{mR-F-I}.
$$
Even above the operating break-even point, the airline may earn too little to cover interest.

## Connections

**From sales volume to earnings per share.**

Once a flight departs, the airline loses the chance to sell any empty seats. A manufacturer can hold unsold output in inventory until next quarter. In industries with pronounced [[capacity-and-inventory-cycle|capacity and inventory cycles]], production or purchases can rise without a corresponding increase in sales volume. To estimate how volume affects operating profit, use units sold.

How does a change in sales volume affect [[earnings-per-share|basic earnings per share]] (EPS)? Starting with operating profit, account for interest, income taxes, preferred dividends and other relevant items to obtain net income attributable to the parent’s common shareholders, $Y$. Let $\bar N$ denote the weighted average number of common shares outstanding during the period. Then
$$
\mathrm{EPS}=\frac{Y}{\bar N}.
$$

If unusually strong demand lifts already positive annual EPS, the [[price-earnings-ratio|price-to-earnings ratio]] (P/E) at a given share price falls. Recalculating EPS and P/E at normal sales volumes shows how much the low multiple depends on that demand. To assess the [[margin-of-safety|margin of safety]], compare the share price with an estimate of value per share.

## Supplements

### Beer purchases and sales to customers

The volume credited toward a purchase commitment can differ from both the quantity received and the quantity sold to customers. On December 31, 2025, Chongqing Brewery Co., Ltd. (`600132`) and Chongqing Jiawei Beer Co., Ltd. (Jiawei Beer) signed a Mediation Agreement. For each year from 2026 through 2028, the agreement sets Chongqing Brewery’s contracted purchase volume at 142,600 kilolitres of beer.

Suppose Chongqing Brewery provides a rolling plan three months in advance and orders the full annual volume in line with Jiawei Beer’s capacity, product mix and monthly limits. If Jiawei Beer falls 100 kilolitres short, Chongqing Brewery receives 142,500 kilolitres that year. Under the agreement, the undelivered 100 kilolitres still count toward the buyer’s commitment, and the buyer owes nothing for them.

Assume that 500 kilolitres remain in inventory at year-end and that Chongqing Brewery has sold the rest. Sales from these deliveries, in kilolitres, total
$$
142{,}500-500=142{,}000.
$$
To estimate revenue from this batch for the year, use the 142,000 kilolitres sold to customers. Using the contracted purchase volume would overstate sales volume by 600 kilolitres. Chongqing Brewery never received 100 of them and still holds the other 500 in inventory.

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
