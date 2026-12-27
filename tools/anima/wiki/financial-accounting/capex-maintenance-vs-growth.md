+++
order = 9
catalog_order = 518
related = ["investing-cash-flow", "depreciation-amortization", "free-cash-flow", "roic", "reinvestment-rate", "invested-capital"]
aliases = ["Maintenance CapEx", "Growth CapEx"]
keywords = ["折旧重置比", "资本开支", "账面成新率", "重置成本", "CapEx", "maintenance capital expenditures", "growth capital expenditures"]
passages = [
  { url = "/zh/notebook/profit-capex-cash/#nb-e03-capex-split", order = 248 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/profit-capex-cash/"
zh = "NB-E03 · 利润、资本开支与现金"
en = "NB-E03 · Profit, CapEx and Cash"

[[references]]
author = "Warren Buffett"
title = "Berkshire Hathaway 1986 letter to shareholders"
url = "https://www.berkshirehathaway.com/letters/1986.html"
lang = "en"
locators = [{ locator = "Appendix · Owner earnings and maintenance of unit volume" }]

[[references]]
author = "Costco Wholesale Corporation"
title = "Form 10-K, August 31, 2025"
url = "https://www.sec.gov/Archives/edgar/data/909832/000090983225000101/cost-20250831.htm"
lang = "en"
locators = [{ locator = "Item 7 · Capital Expenditure Plans and Item 8 · Consolidated Statements of Cash Flows" }]

[[references]]
author = "财政部"
title = "企业会计准则第 31 号——现金流量表"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46250.htm"
lang = "zh"
locators = [{ locator = "第十二、十三条" }]

[[references]]
author = "财政部"
title = "企业会计准则第 4 号——固定资产"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46213.htm"
lang = "zh"
locators = [{ locator = "第四、六、十四至十八、二十四条" }]

[[references]]
author = "财政部"
title = "固定资产准则实施问答"
url = "https://kjs.mof.gov.cn/zt/kjzzss/sswd/gdzczzsswd/202111/t20211102_3762834.htm"
lang = "zh"
locators = [{ locator = "不符合资本化条件的日常修理费用" }]
+++

# 维持性与扩张性资本开支

工厂花 3,300 万元换了一条生产线，产能比过去高出一半。即使不扩产，旧生产线也到了该换的时候。为了扩产，工厂多花了多少钱？

## 定义

**同一笔设备款的两种用途.**

工厂在[[cash-flow-statement|现金流量表]]上把这笔设备款全额列为[[investing-cash-flow|投资活动现金流出]]。要分清钱花在了哪里，还得看工厂当时有哪些选择。

供应商还提供了一个维持原有产能的方案，报价 2,700 万元。假设两条生产线都能满足现有客户的要求，使用年限和单位生产成本也相同，工厂为扩产多付的就是两份报价的差额。

![维持原产能的方案报价 2,700 万元。工厂实付 3,300 万元购买产能更大的设备，其中 2,700 万元归为维持性支出，另 600 万元归为扩张性支出。](#fig-1)
*两份报价中只有下方的方案实际成交。虚线标出不扩产也要付的金额，单位为万元。*

购建长期资产的支出中，用来维持现有产出能力和竞争地位的部分称为**维持性资本开支**，用来增加产能或开拓新业务的部分称为**扩张性资本开支**。

## 例子

**换线当年和正常年份.**

如果用[[operating-cash-flow|经营活动现金流量净额]]减去实付资本开支来计算[[free-cash-flow|自由现金流]]，换线当年就要扣掉全部 3,300 万元。

工厂不会每年都换生产线。要估计维持现有规模后平均每年还能留下多少钱，可以把按现价重置设备的成本分摊到各年。

工厂十五年前买下旧生产线花了 1,500 万元，今天重置同等产能要花 2,700 万元。假设新旧生产线的使用年限都是十五年，残值为零。以万元计，旧生产线按直线法计提的[[depreciation-amortization|折旧]]与按现价估计的年均重置支出分别为
$$
\begin{aligned}
\text{年折旧额}&=1{,}500/15=100,\\
\text{年均重置支出}&=2{,}700/15=180.
\end{aligned}
$$

用过去的折旧额来估计今后维持产能的支出，每年就会少估 80 万元。

## 性质

**从年报估计维持性开支.**

读年报时往往找不到两份报价。这时可以从企业披露的项目入手，看看不花这笔钱会不会影响原有业务。

Costco（`COST`）在 2025 财年 `10-K` 中披露，当年资本开支为 54.98 亿美元，涉及卖场新建和改造、信息系统、生产和配送设施等。当年开业的 27 家卖场中，有 3 家是原有卖场迁址后重新开业。迁址既可能是为了继续服务原有顾客，也可能扩大营业面积。只看开店数，分不出这两部分投入。

## 关联

**扩产的回报.**

回到这家工厂，多付 600 万元就能把产能提高一半，能卖出的产品却未必多出一半。即使销路有了保证，增产备货还会占用资金，客户赊购也会推迟回款。

比较两种方案时，既要考虑新增[[inventory|存货]]和[[accounts-receivable|应收账款]]会占用多少资金，也要估计这笔钱何时能收回来。把扩产带来的未来增量现金流按工厂要求的回报率折现，现值若超过 600 万元，选择产能更高的方案就更划算。

## 补充

### 如果新生产线更省电

假如较贵的生产线还能降低单位产品的耗电量，差价就未必全来自扩产。同行普遍改用节能设备后，工厂为了保持竞争力也可能需要升级。这时可以再问供应商，只提高能效、维持原产能要花多少钱。

### 按用途拆分全年资本开支

按用途分析当年实际支付的资本开支（`CapEx`）时，若所有项目都能按这两类划分，则
$$
\begin{aligned}
\text{资本开支}={}&\text{维持性资本开支}\\
&+\text{扩张性资本开支}.
\end{aligned}
$$

若有些项目的用途还不清楚，可以单列这部分未分配的金额，再把各项合计数与当年实付总额核对。

### 账面成新率能看出设备磨损吗

对按成本模式计量的设备，这里用账面成新率表示原值扣除累计折旧后所剩的比例。
$$
\text{账面成新率}
=\frac{\text{原值}-\text{累计折旧}}{\text{原值}}.
$$
同日购入的两台相同设备都按直线法折旧，残值相同。几年后，即使两台设备磨损程度相同，预计使用年限较长的那台账面成新率也会较高。判断何时需要更换，还要看实际工时、维修记录和更新计划。

### 从年均维持支出估算股东收益

设正常年份的经营活动现金流量净额为 $C$，年均维持性资本开支为 $M$。为了维持这条生产线原有的产能，每年计入 $M$ 的是 180 万元。为维持销量而增加的[[working-capital|营运资金]]占用已经反映在 $C$ 里，无需重复扣除。

如果企业每年还要向员工授予股权，原股东也要承担这项薪酬成本。估值时，可以用以权益结算的[[stock-based-compensation|股份支付]]费用 $S$ 来估计这项成本。调整后的估计值为
$$
C-M-S.
$$
扣除 $S$ 是为了计入薪酬成本，这部分没有相应的当期现金支出。

### 用翻新周期估计门店每年的投入

若一家连锁企业有 $n$ 家同类门店，平均每 $T$ 年翻新一次，长期来看每年约有 $n/T$ 家需要翻新。只计维持现有经营所需且符合资本化条件的支出，记每家店每次翻新的这部分金额为 $c$，则
$$
\text{年均翻新支出}\approx\frac{nc}{T}.
$$
核对近几年的实际付款时，要看有没有门店推迟了翻新。已计入经营现金流出的日常修理费，不再算作维持性资本开支。

### 能直接用投入资本的增量吗

即使换线前后的产能完全相同，工厂也要把新设备按成本入账，处置旧设备时还要转销它的账面价值。直接拿账面[[invested-capital|投入资本]]的变动来估算扩张投入，还会把折旧、减值和并购等影响带进来。

# maintenance vs growth CapEx

A factory spends CNY 33 million on a new production line that increases capacity by half. The old line was due for replacement anyway. How much of the price did the factory pay for extra capacity?

## Definition

**One purchase, two purposes.**

The [[cash-flow-statement|cash flow statement]] shows the full amount as an [[investing-cash-flow|investing cash outflow]]. To separate the cost of expansion from the cost of keeping the factory running, consider the alternative the factory turned down.

The same supplier quoted CNY 27 million for a line with the original capacity. Suppose both lines meet existing customers’ needs and have the same useful life and unit production cost. If capacity is the only difference, the gap between the two quotes measures the cost of expansion.

![The smaller line would cost CNY 27 million. Of the CNY 33 million the factory actually spent on the larger line, 27 million represents maintenance and 6 million growth.](#fig-1)
*The factory bought only the line shown in the lower bar. The dashed line marks the cost of retaining existing capacity. Amounts in CNY millions.*

**Maintenance capital expenditures** sustain a business’s current productive capacity and competitive position. **Growth capital expenditures** increase capacity or develop new operations.

## Examples

**Cash paid this year and average annual needs.**

If we measure [[free-cash-flow|free cash flow]] as [[operating-cash-flow|operating cash flow]] less cash capital expenditures, we deduct the entire CNY 33 million in the year of replacement.

The factory will not have to replace the line every year. To estimate how much cash it can generate in a typical year while maintaining capacity, we can spread the current cost of replacing that capacity over the line’s useful life.

The old line cost CNY 15 million fifteen years ago. Replacing that capacity now would cost CNY 27 million. Assume both generations of equipment have a fifteen-year useful life and no residual value. In CNY millions per year, straight-line [[depreciation-amortization|depreciation]] on the old line and average replacement spending at current prices are
$$
\begin{aligned}
\text{Depreciation}&=15/15=1,\\
\text{Replacement}&=27/15=1.8.
\end{aligned}
$$
Using historical depreciation as a proxy for maintenance spending would understate the annual estimate by CNY 800,000.

## Properties

**Evidence in the annual report.**

Annual reports rarely give us two comparable quotes. Project descriptions can help us judge whether the business needs to spend the money just to keep serving existing customers.

Costco (`COST`) reported USD 5.498 billion of capital expenditures in fiscal 2025. The company identifies new and remodeled warehouses, information systems, and manufacturing and distribution facilities among its capital needs. Three of its 27 warehouse openings were relocations. Moving a store can keep it accessible to existing customers and add selling space. The opening count alone cannot tell us how much `COST` spent on each purpose.

## Connections

**The return on expansion.**

Paying an extra CNY 6 million raises capacity by 50%. Sales may rise by less. Even if the factory can sell all the additional output, building up [[inventory|inventory]] takes cash and offering customers credit can delay collection.

Consider how much cash the factory will tie up in extra inventory and [[accounts-receivable|accounts receivable]] and when it can expect to recover that cash. At the factory’s required rate of return, the larger line is worth buying if the present value of its incremental future cash flows exceeds CNY 6 million.

## Supplements

### What if the new line also saves energy?

If the larger line also uses less electricity per unit, the premium may cover more than expansion. When competitors have already switched to more efficient equipment, the factory may need similar savings just to stay competitive. A useful comparison would then be a quote for the same energy efficiency at the original capacity.

### Reconciling the split to total spending

If we can allocate all cash spent on capital projects (`CapEx`) during the year to these two purposes, then
$$
\begin{aligned}
\mathrm{CapEx}={}&\text{Maintenance CapEx}\\
&+\text{Growth CapEx}.
\end{aligned}
$$

Where the purpose of a project is unclear, show the unallocated amount separately so that the figures still add up to the cash spent.

### Book value and physical wear

Suppose a factory buys two identical machines on the same day and accounts for them at cost. For each machine, the following ratio shows the fraction of original cost left after depreciation.
$$
\frac{\text{Cost}-\text{Accumulated depreciation}}{\text{Cost}}.
$$
After a few years of straight-line depreciation, the machine with the longer estimated life will show a higher ratio even if both machines have the same residual value and have experienced the same wear. Operating hours, service records and replacement schedules help assess when a machine actually needs replacing.

### An estimate of earnings for shareholders

To estimate how much cash the business generates on average after maintaining its current scale, subtract annual maintenance spending $M$ from operating cash flow in a normal year, $C$. Maintaining the line’s original capacity accounts for CNY 1.8 million of $M$. The estimate of $C$ should reflect the cash tied up in any additional [[working-capital|working capital]] needed to maintain sales volume.

If the company grants equity to employees every year, we can use equity-settled [[stock-based-compensation|stock-based compensation]] expense $S$ to estimate the cost to existing shareholders. For valuation purposes, the adjusted estimate is
$$
C-M-S.
$$
The deduction for $S$ captures a compensation cost without a corresponding cash payment in the period.

### Using a store refurbishment cycle

Consider a chain of $n$ similar stores that need refurbishing every $T$ years on average. Over a full cycle, that works out to $n/T$ stores a year. Let $c$ be the cost per store of the work needed to maintain existing operations, counting only costs that qualify for capitalization. The annual average is approximately
$$
\frac{nc}{T}.
$$
When comparing the estimate with recent cash outlays, check for deferred projects. Deducting routine repairs already included in operating cash flow would count them twice.

### Can a change in invested capital measure growth spending?

Even if capacity stays the same, the factory records the new line at cost and removes the old line’s carrying amount on disposal. Using the change in book [[invested-capital|invested capital]] to estimate growth spending would also pick up depreciation, impairments and acquisitions.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=1cm,y=1cm,every node/.style={font=\small}]
\definecolor{sea}{HTML}{176455}
\definecolor{rust}{HTML}{92351D}
\node[anchor=west,inner sep=0pt] at (0,2.26) {\textbf{维持原产能}\quad 报价 2,700};
\draw[draw=sea,fill=teal!9] (0,1.33) rectangle (5.67,1.97);
\node at (2.835,1.65) {重置原产能 2,700};
\node[anchor=west,inner sep=0pt] at (0,0.94) {\textbf{增加产能}\quad 实付 3,300};
\draw[draw=sea,fill=teal!9] (0,0) rectangle (5.67,0.64);
\draw[draw=rust,fill=orange!12] (5.67,0) rectangle (6.93,0.64);
\node at (2.835,0.32) {维持 2,700};
\node at (6.3,0.32) {\textbf{+600}};
\draw[densely dashed,black!55] (5.67,1.33)--(5.67,0.64);
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=1cm,y=1cm,every node/.style={font=\small}]
\definecolor{sea}{HTML}{176455}
\definecolor{rust}{HTML}{92351D}
\node[anchor=west,inner sep=0pt] at (0,2.26) {\textbf{Keep current capacity}\quad Quoted at 27};
\draw[draw=sea,fill=teal!9] (0,1.33) rectangle (5.67,1.97);
\node at (2.835,1.65) {Replacement  27};
\node[anchor=west,inner sep=0pt] at (0,0.94) {\textbf{Add capacity}\quad Paid 33};
\draw[draw=sea,fill=teal!9] (0,0) rectangle (5.67,0.64);
\draw[draw=rust,fill=orange!12] (5.67,0) rectangle (6.93,0.64);
\node at (2.835,0.32) {Maintenance  27};
\node at (6.3,0.32) {\textbf{+6}};
\draw[densely dashed,black!55] (5.67,1.33)--(5.67,0.64);
\end{tikzpicture}
```
