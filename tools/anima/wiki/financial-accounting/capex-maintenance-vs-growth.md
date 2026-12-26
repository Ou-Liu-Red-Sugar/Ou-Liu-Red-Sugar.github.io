+++
order = 9
catalog_order = 518
related = ["investing-cash-flow", "depreciation-amortization", "free-cash-flow", "roic", "reinvestment-rate", "invested-capital"]
aliases = ["Maintenance CapEx", "Growth CapEx"]
keywords = ["折旧重置比"]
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

工厂要换一条生产线。供应商报了两个价，维持原有产能要 2,700 万元，把产能提高一半要 3,300 万元。工厂选了产能更高的方案，一次付清了设备款。

在[[investing-cash-flow|投资活动现金流]]中，这 3,300 万元都算购建设备的支出。要看其中有多少用于扩产，可以对照另一份报价。按供应商的报价，即使不扩产，工厂也要花 2,700 万元才能换下旧设备。

## 定义

**维持性资本开支**（maintenance capital expenditures）是企业为维持现有产出能力和竞争地位而购建长期资产的支出。**扩张性资本开支**（growth capital expenditures）用于提高产能或开拓新业务。

按用途分析当年实际支付的资本开支（`CapEx`）时，若所有项目都能按这两类划分，则
$$
\begin{aligned}
\text{资本开支}={}&\text{维持性资本开支}\\
&+\text{扩张性资本开支}.
\end{aligned}
$$
同一项目可以兼有两种用途。报表上只列购建长期资产的付款时，两类支出各占多少需要另行估计。

## 例子

**扩产的差价.** 假设两条生产线都能满足现有客户的要求，使用年限和单位生产成本都相同，报价之差全来自新增产能。

![维持原产能的方案报价 2,700 万元。工厂实付 3,300 万元购买产能更大的设备，其中 2,700 万元归为维持性支出，另 600 万元归为扩张性支出。](#fig-1)
*两份报价中只有下方的方案实际成交。虚线标出不扩产也要付的金额，单位为万元。*

假如较贵的生产线还能降低单位产品的耗电量，差价就未必全来自扩产。同行普遍改用节能设备后，工厂为了保持竞争力也可能需要升级。这时可以再问供应商，只提高能效、维持原产能要花多少钱。

**重置成本与折旧.** 工厂十五年前买下旧线时花了 1,500 万元。假设新旧生产线的使用年限都是十五年，残值为零。按直线法计提的历史折旧和按今天报价估计的年均重置支出分别为
$$
\begin{aligned}
\text{年折旧额}&=1{,}500/15=100,\\
\text{年均重置支出}&=2{,}700/15=180.
\end{aligned}
$$
按历史折旧来估计这笔维持性投入，每年就会少估 80 万元。这里的 180 万元是按现价平摊的年均数。换线当年，工厂实际支付的设备款仍是 3,300 万元。

## 性质

**从项目估计用途.** Costco（`COST`）在 2025 财年 10-K 中披露，当年资本开支为 54.98 亿美元，涉及卖场新建和改造、信息系统、生产和配送设施等。当年开业的 27 家卖场中，有 3 家由原址迁来。迁址既可能是为了继续服务原有顾客，也可能扩大营业面积。只看开店数，分不出这两部分投入。

若有 $n$ 家同类门店，平均每 $T$ 年翻新一次，可以先估计每家店维持现有经营所需的翻新支出。只计其中符合资本化条件的部分，记每家每次的金额为 $c$，则
$$
\text{年均翻新支出}\approx\frac{nc}{T}.
$$
核对近几年的实际付款时，要看有没有门店推迟了翻新。已计入经营现金流出的日常修理费，不再算作维持性资本开支。

**设备状况.** 按成本模式计量时，设备原值中还有多少没提折旧，可以从账面成新率看出来。
$$
\text{账面成新率}
=\frac{\text{原值}-\text{累计折旧}}{\text{原值}}.
$$
同日购入的两台相同设备都按直线法折旧，残值相同。用了几年后，预计使用年限较长的那台账面成新率较高。判断何时需要更换，还要看实际工时、维修记录和更新计划。

## 关联

**扩张前的资金.** 估计维持现有规模后还剩多少资金，可以从正常年份的经营活动现金流量净额 $C$ 中扣掉年均维持性资本开支 $M$。估计 $C$ 时要保留维持现有销量所需的营运资金增量。

企业若持续向员工授予股权，原股东也要承担成本。以权益结算的[[stock-based-compensation|股份支付]]费用记作 $S$。本文用它来估计这项成本，调整后得到
$$
C-M-S.
$$
其中 $S$ 不代表当期付现。要核对当年支付资本开支后剩下的经营现金流，应从当年经营现金流出发，扣除当年实付的全部资本开支。偿还到期借款还会占用其中一部分资金。

**扩产决策.** 评估新增产能时，除了两种方案的设备差价，还要计入增产后备货和赊销多占用的资金，再比较两种方案未来现金流的现值。直接拿账面[[invested-capital|投入资本]]的变动来估算扩张投入，还会把折旧、减值和并购等影响带进来。

# maintenance vs growth CapEx

A factory needs to replace a production line. The supplier quotes CNY 27 million for the same capacity and CNY 33 million for a line that can produce 50% more. The factory chooses the larger line and pays in full.

All CNY 33 million appears in [[investing-cash-flow|investing cash flows]] as an equipment purchase. How much did the factory spend on expansion? The other quote gives us a starting point. Even if the factory made no additional units, replacing its existing capacity would still cost CNY 27 million.

## Definition

**Maintenance capital expenditures** sustain a business’s current productive capacity and competitive position. **Growth capital expenditures** increase capacity or develop new operations.

If we can allocate all cash spent on capital projects (`CapEx`) during the year to these two purposes, then
$$
\begin{aligned}
\mathrm{CapEx}={}&\text{Maintenance CapEx}\\
&+\text{Growth CapEx}.
\end{aligned}
$$
A project may serve both purposes. When the cash flow statement reports only purchases of long-lived assets, the split requires a separate estimate.

## Examples

**The cost of additional capacity.** Suppose both lines meet existing customers’ requirements, have the same useful life and unit production cost, and differ in price solely because of capacity.

![The smaller line would cost CNY 27 million. Of the CNY 33 million the factory actually spent on the larger line, 27 million represents maintenance and 6 million growth.](#fig-1)
*The factory bought only the line shown in the lower bar. The dashed line marks the cost of retaining existing capacity. Amounts in CNY millions.*

If the larger line also uses less electricity per unit, the premium may cover more than expansion. When competitors have already switched to more efficient equipment, the factory may need similar savings just to stay competitive. A useful comparison would then be a quote for the same energy efficiency at the original capacity.

**Replacement cost and depreciation.** The factory paid CNY 15 million for the old line fifteen years ago. Assume both generations of equipment have a fifteen-year useful life and no residual value. In CNY millions per year, straight-line depreciation on the old line and annual replacement spending at current prices are
$$
\begin{aligned}
\text{Depreciation}&=15/15=1,\\
\text{Replacement}&=27/15=1.8.
\end{aligned}
$$
Using historical depreciation as a proxy for maintenance spending would understate the annual estimate by CNY 800,000. The CNY 1.8 million is an average at today’s prices. Cash paid for equipment in the replacement year was CNY 33 million.

## Properties

**Estimating the split.** Costco (`COST`) reported USD 5.498 billion of capital expenditures in fiscal 2025. The company identifies new and remodeled warehouses, information systems, and manufacturing and distribution facilities among its capital needs. Three of its 27 warehouse openings were relocations. Moving a store can keep it accessible to existing customers and add selling space. The opening count alone cannot tell us how much COST spent on each purpose.

For a group of $n$ comparable stores, let $c$ be the capitalized cost per refurbishment required to maintain existing operations and $T$ the average number of years between refurbishments. Annual spending on this work is approximately
$$
\frac{nc}{T}.
$$
When comparing the estimate with recent cash outlays, check for deferred projects. Deducting routine repairs already included in operating cash flow would count them twice.

**Equipment condition.** Suppose a factory buys two identical machines on the same day and accounts for them at cost. For each machine, the following ratio shows the fraction of original cost left after depreciation.
$$
\frac{\text{Cost}-\text{Accumulated depreciation}}{\text{Cost}}.
$$
After a few years of straight-line depreciation, the machine with the longer estimated life will show a higher ratio even if the two machines were identical at purchase and have the same residual value. Operating hours, service records and replacement schedules help assess when a machine actually needs replacing.

## Connections

**Funds before expansion.** To estimate how much the business generates at its current scale, subtract annual maintenance spending $M$ from operating cash flow in a normal year, $C$. Allow in $C$ for any additional working capital needed to maintain sales volume.

Existing shareholders also bear the cost of recurring equity grants to employees. Here we use equity-settled [[stock-based-compensation|stock-based compensation]] expense $S$ as a proxy for that cost. This gives an adjusted estimate of
$$
C-M-S.
$$
The adjustment for $S$ represents no current cash payment. To measure actual cash left after capital spending, subtract all capital expenditures paid during the year from that year’s operating cash flow. Some of the balance may be needed to repay debt.

**The expansion decision.** The larger line may require more investment in inventory and receivables. Include these amounts along with the price difference when comparing the present values of the two options’ cash flows. Using the change in book [[invested-capital|invested capital]] to estimate growth spending would also pick up depreciation, impairments and acquisitions.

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
