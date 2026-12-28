+++
order = 45
catalog_order = 604
related = ["inventory", "cost-of-goods-sold", "gross-margin", "working-capital", "capacity-and-inventory-cycle", "days-sales-outstanding", "days-payable-outstanding"]
aliases = ["DIO", "库存天数", "存货周转期"]
keywords = ["存货周转率", "库龄", "days of inventory", "inventory turnover", "days of inventory on hand", "DOH", "LIFO reserve", "后进先出法调整"]
passages = [
  { url = "/zh/notebook/revenue-collections-working-capital/#nb-e02-text-days-rule", order = 267 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/revenue-collections-working-capital/"
zh = "NB-E02 · 收入、回款与营运资本"
en = "NB-E02 · Revenue, Collections and Working Capital"

[[references]]
author = "CFA Institute"
title = "Financial Ratio List"
url = "https://www.cfainstitute.org/sites/default/files/-/media/documents/support/programs/cfa/cfa_program_level_ii_financial_ratio_list.pdf"
lang = "en"
locators = [{ locator = "Items 5–11, inventory turnover, days of inventory on hand, payables and the cash conversion cycle", page = 1 }]

[[references]]
author = "Timothy P. Connolly, CFA Institute"
title = "A Look at the Cash Conversion Cycle"
url = "https://blogs.cfainstitute.org/blog/2013/05/21/a-look-at-the-cash-conversion-cycle/"
lang = "en"
locators = [{ locator = "Days of Inventory Outstanding, average inventory and daily cost of goods sold" }, { locator = "Days of Payables Outstanding, payment terms and the cash conversion cycle" }]

[[references]]
author = "财政部"
title = "企业会计准则第 1 号——存货"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46216.htm"
lang = "zh"
locators = [{ locator = "第十四条，发出存货的成本与已售存货的结转" }]

[[references]]
author = "Texas Instruments Incorporated"
title = "Form 10-K, year ended December 31, 2025"
url = "https://www.sec.gov/Archives/edgar/data/97476/000009747626000059/txn-20251231.htm"
lang = "en"
locators = [{ locator = "Item 1, Inventory, criteria for building ahead of demand" }, { locator = "Item 7, year-end inventory and days of inventory" }, { locator = "Item 8, consolidated balance sheets and statements of income" }, { locator = "Note 2, Inventories, standard costing and quarterly reviews" }]

[[references]]
author = "Texas Instruments Incorporated"
title = "TI reports Q4 2025 and 2025 financial results and shareholder returns"
url = "https://www.ti.com/en-us/about-ti/newsroom/news-releases/2026/2026-01-27-ti-reports-q4-2025-and-2025-financial-results-and-shareholder-returns"
lang = "en"
locators = [{ locator = "January 27, 2026, consolidated statements of income, cost of revenue for the three months ended December 31, 2025 and 2024" }]

[[references]]
author = "Caterpillar Inc."
title = "Form 10-K, year ended December 31, 2025"
url = "https://www.sec.gov/Archives/edgar/data/18230/000001823026000008/cat-20251231.htm"
lang = "en"
locators = [{ locator = "Note 1.C, Inventories, percentages at LIFO and amounts above reported inventory under FIFO" }, { locator = "Note 8, Inventories, balances for 2025 and 2024" }, { locator = "Statement 1, Consolidated Results of Operations, cost of goods sold" }]
+++

# 存货周转天数

2 月 28 日五金店盘点时，货架上还剩 80 只灯泡。这些灯泡都是 2 月 8 日验收入库的，库龄正好是 20 天。这款灯泡 2 月的存货周转天数也是 20 天吗？

## 定义

**平均存货与日均销售成本.**

**存货周转天数**（days inventory outstanding，DIO）表示一段时期内[[inventory|存货]]的平均账面价值相当于多少天的[[cost-of-goods-sold|销售成本]]。设这段时期有 $T$ 天，平均存货为 $\bar I$，同期销售成本为 $C>0$，则

$$
\mathrm{DIO}=\frac{\bar I}{C/T}.
$$

算这款灯泡的周转天数，存货和销售成本都只取这一款。下面用月初和月末余额的平均数估计 $\bar I$。如果店主在月中大量进货，月底前又卖掉了大半，只看月初和月末就容易低估平均存货。这时可以改用每日余额的平均数。

## 例子

**同款灯泡的两种计价方法.**

月初，店里有 100 只灯泡，每只进价 10 元。2 月 8 日又进了 100 只，每只 16 元。新货到店后，店员先卖完原有的 100 只，又卖了新到的 20 只。不计税费和运杂费，两批灯泡的进货成本共 2,600 元，其中多少该算作这 120 只的销售成本？

假如店里采用先进先出法，就先结转第一批的 1,000 元，再结转第二批中 20 只灯泡的成本。假如店里从一开始就采用加权平均法，店员仍按同样的顺序拿货，但每卖一只，账上都按 $2{,}600/200=13$ 元结转。

![先进先出法下，销售成本 1,320 元，月末存货 1,280 元，平均存货 1,140 元，周转天数约 24.2 天。加权平均法下分别为 1,560 元、1,040 元、1,020 元和约 18.3 天。](#fig-1)
*同样的 2,600 元，分给已售灯泡的成本越多，留在月末存货里的就越少。*

这一年 2 月有 28 天。按先进先出法，把图中的平均存货 1,140 元折算成天数，得到

$$
\mathrm{DIO}=\frac{1{,}140}{1{,}320/28}\approx24.2\text{ 天}.
$$

按加权平均法，平均存货较少，日均销售成本又较高，算出的周转天数约为 18.3 天。无论采用哪种方法，货架上剩下的还是同样的 80 只灯泡，库龄都是 20 天。

## 性质

**销售成本与销售收入.**

两种算法都没用到售价。假如店主把每只灯泡的售价从 20 元提到 22 元，进价、销量和卖出的日期都不变，平均存货和销售成本也就不变，DIO 仍和原来一样。若改用日均销售收入作分母，光是提价就会让算出来的天数缩短。

## 关联

**年末存货增加，天数缩短.**

Texas Instruments（`TXN`）的年末存货从 2024 年的 45.27 亿美元增至 2025 年的 48.04 亿美元。公司在年报里列出的年末存货天数却从 241 天降到了 222 天。

年报在这里没有列出算式。我们试着用年末余额代替平均存货，再用第四季度的营业成本按 90 天折算日均成本。金额以 M 美元计。

$$
\begin{aligned}
2024\quad &\frac{4{,}527}{1{,}693/90}\approx241,\\
2025\quad &\frac{4{,}804}{1{,}951/90}\approx222.
\end{aligned}
$$

两个结果四舍五入后都与公司披露的数字相符。年末存货同比增长约 6.1%，第四季度营业成本却增长了约 15.2%。日均成本增长得更快，所以年末存货余额虽高，折合的天数反倒少了。

年末存货账面价值增加了 277 M 美元，其中有多少来自产成品？对照两年的资产负债表，产成品增加了 49 M 美元，原材料增加了 70 M 美元，在产品增加了 158 M 美元。

`TXN` 在年报中说，对用途广、客户分散、过时风险低的产品，公司会提前备货。要判断存货有没有积压，还得按型号看库龄，查后续卖出了多少、是否要打折才能卖掉。

## 补充

### 存货周转率与零销售成本

**存货周转率** $k$ 表示存货在一段时期内周转了多少次。只要平均存货 $\bar I>0$，就能用同期销售成本 $C$ 算出周转率。

$$
k=\frac{C}{\bar I}.
$$

设这段时期有 $T$ 天。如果 $C$ 也为正，就能用周转率计算 DIO。

$$
\mathrm{DIO}=\frac{T}{k}.
$$

假设 3 月店里没有再进这种灯泡，一只也没卖，存货成本也没有其他变动。到了月底，这 80 只灯泡的库龄又长了 31 天。3 月的销售成本为零，存货周转率也是零，因而算不出当月的存货周转天数。

### 两家店的毛利率

假设一家皮具店和一家超市全年平均存货都是 200 万元，销售成本都是 400 万元。按 365 天算，两家的存货周转天数同为 182.5 天。

两家的[[gross-margin|毛利率]]分别为 75% 和 12%。用 $m$ 表示毛利率，$S$ 表示销售收入，$C$ 表示销售成本，则

$$
S=\frac{C}{1-m}.
$$

皮具店的收入为 1,600 万元，超市约为 454.5 万元。若改用日均销售收入作分母，皮具店约为 45.6 天，超市约为 160.6 天。两家店相差约 115 天，完全是因为毛利率不同。

### 按先进先出法重算存货与销售成本

Caterpillar（`CAT`）只有部分存货采用后进先出法（LIFO）计价。据 2025 年年报附注 1.C，如果全部采用先进先出法（FIFO），2024 年末存货会比报表金额高 3,864 M 美元，2025 年末会高 4,305 M 美元。

把 2025 年期初和期末的这两项差额分别记为 $R_0$ 和 $R_1$。用期初、期末余额的平均数估算存货时，两项差额都要计入。销售成本又该怎样调整？

按先进先出法计算，存货比报表金额高出的部分一年间增加了 441 M 美元。如果除销售成本外，其他存货增减额在两种算法下都相同，这 441 M 美元就是本年少结转的销售成本。用 $\bar I$ 和 $C$ 表示根据报表算出的平均存货和全年销售成本，则

$$
\begin{aligned}
\bar I_{\rm FIFO}&=\bar I+\frac{R_0+R_1}{2},\\
C_{\rm FIFO}&=C-(R_1-R_0).
\end{aligned}
$$

以 M 美元计，`CAT` 报表里的存货从年初的 16,827 增至年末的 18,135，全年销售成本为 44,752。按上述假设，平均存货调增 4,084.5，销售成本调减 441。按一年 365 天折算，调整前后估算的 2025 年存货周转天数分别为

$$
\begin{aligned}
\frac{17{,}481}{44{,}752}\times365&\approx142.6\text{ 天},\\
\frac{21{,}565.5}{44{,}311}\times365&\approx177.6\text{ 天}.
\end{aligned}
$$

### TXN 的年度平均存货

按 2025 年年初和年末两笔余额求平均，`TXN` 的平均存货为 4,665.5 M 美元。用全年营业成本 7,599 M 美元来算，得到全年存货周转天数

$$
\frac{4{,}665.5}{7{,}599}\times365\approx224.1\text{ 天}.
$$

年末的 222 天与这个结果接近。换到旺季集中在第四季度的企业，当季日均成本可能远高于全年平均，两种算法就可能相差很大。

### 付款与收款的先后

五金店的顾客买灯泡时当场付清货款。假设供应商同意让店主晚些付款，进价、购销数量和日期都不变。店里的[[days-payable-outstanding|应付账款周转天数]]（DPO）可能因此延长，DIO 却不变。2 月这款灯泡的赊销净额为零，不能用它作分母计算[[days-sales-outstanding|应收账款周转天数]]（DSO）。

一般而言，若企业同一期间的三项周转天数满足下式，[[working-capital|现金周转周期]]就为负。

$$
\mathrm{DPO}>\mathrm{DIO}+\mathrm{DSO}.
$$

# days inventory outstanding

On February 28 a hardware store had 80 light bulbs left on the shelf. It had received and accepted them on February 8, so they had been in stock for 20 days. Does that give this model 20 days of inventory for February?

## Definition

**Average inventory and daily cost of goods sold.**

**Days inventory outstanding** (DIO) expresses the average carrying amount of [[inventory]] in days of [[cost-of-goods-sold|cost of goods sold]]. For a period of $T$ days, let $\bar I$ be average inventory and $C>0$ the cost of goods sold for that period. Then

$$
\mathrm{DIO}=\frac{\bar I}{C/T}.
$$

For a single model of bulb, both amounts must cover just that model. Here we estimate $\bar I$ by averaging the opening and closing balances. If a store stocks up in the middle of the month and sells most of the new stock before month-end, averaging daily balances gives a better picture of how much inventory it carried.

## Examples

**Two ways to assign costs to the same bulbs.**

The store started February with 100 bulbs that cost CNY 10 each. On February 8 it received another 100 at CNY 16 each. The staff then sold all 100 of the older bulbs and 20 of the new ones. Ignoring taxes and freight, how much of the total cost of CNY 2,600 should the store assign to the 120 it sold?

Under first in, first out (FIFO), the store would charge the full CNY 1,000 for the older batch to cost of goods sold, plus the cost of 20 new bulbs. Suppose instead that the store used weighted average cost from the outset. The staff would sell the same bulbs in the same order, but the store would assign a cost of $2{,}600/200=13$ yuan to each bulb sold.

![Under FIFO, cost of goods sold is CNY 1,320, closing inventory 1,280, average inventory 1,140 and DIO about 24.2 days. Under weighted average cost the figures are 1,560, 1,040, 1,020 and about 18.3 days.](#fig-1)
*The more of the CNY 2,600 the store assigns to bulbs sold, the less remains in closing inventory.*

February had 28 days that year. Using the FIFO average inventory of CNY 1,140 from the chart gives

$$
\mathrm{DIO}=\frac{1{,}140}{1{,}320/28}\approx24.2\text{ days}.
$$

With weighted average costing, average inventory is lower and daily cost of goods sold is higher, giving a DIO of about 18.3 days. Either way, the same 80 bulbs had been in stock for 20 days at month-end.

## Properties

**Cost of goods sold and revenue.**

Neither calculation used the selling price. Suppose the store raises its price from CNY 20 to CNY 22 per bulb without changing what it pays, how many bulbs it sells or when it sells them. Average inventory and cost of goods sold stay the same, so DIO does too. With daily revenue in the denominator, a price increase alone would reduce the number of days.

## Connections

**More inventory, fewer days.**

Year-end inventory at Texas Instruments (`TXN`) rose from USD 4.527 billion in 2024 to USD 4.804 billion in 2025. Yet the company reported 222 days of inventory at the end of 2025, down from 241 a year earlier.

The annual report gives no formula alongside these figures. To see how the days could fall, try using year-end inventory in place of average inventory and spreading fourth-quarter cost of revenue over 90 days. Amounts are in USD millions.

$$
\begin{aligned}
2024\quad &\frac{4{,}527}{1{,}693/90}\approx241,\\
2025\quad &\frac{4{,}804}{1{,}951/90}\approx222.
\end{aligned}
$$

Both results match the reported figures to the nearest day. Fourth-quarter cost of revenue grew about 15.2% year over year, outpacing the roughly 6.1% rise in year-end inventory. At that higher daily cost, the larger balance represented fewer days.

How much of the USD 277 million increase in the carrying amount of inventory came from finished goods? The balance sheets show an increase of USD 49 million in finished goods, USD 70 million in raw materials and USD 158 million in work in process.

`TXN` says it builds inventory ahead of demand for products with many uses, a diverse customer base and little risk of obsolescence. To see whether stock piled up, check its age by product, subsequent sales volumes and any discounts needed to sell it.

## Supplements

### Inventory turnover when cost of goods sold is zero

**Inventory turnover** $k$ measures how many times inventory turns over during a period. If average inventory $\bar I$ is positive, we can calculate turnover using cost of goods sold $C$ for the same period.

$$
k=\frac{C}{\bar I}.
$$

If $C$ is also positive, we can use turnover to calculate DIO for a period of $T$ days.

$$
\mathrm{DIO}=\frac{T}{k}.
$$

Suppose the store neither buys nor sells bulbs of this model in March and there are no other changes in inventory cost. The 80 bulbs on hand age another 31 days. Cost of goods sold and turnover are both zero, so DIO for March is undefined.

### Two retailers with different gross margins

Suppose a leather goods retailer and a supermarket each carry average inventory of CNY 2 million and have annual cost of goods sold of CNY 4 million. On a 365-day basis, both have DIO of 182.5 days.

Their [[gross-margin|gross margins]] are 75% and 12%, respectively. With gross margin $m$ and cost of goods sold $C$, revenue $S$ is

$$
S=\frac{C}{1-m}.
$$

The leather goods retailer has revenue of CNY 16 million and the supermarket about CNY 4.545 million. Using daily revenue in the denominator gives about 45.6 days for the leather goods retailer and 160.6 for the supermarket. The gap of about 115 days comes entirely from the difference in gross margins.

### Restating inventory and cost of goods sold on a FIFO basis

Caterpillar (`CAT`) uses last in, first out (LIFO) for part of its inventory. Note 1.C of its 2025 annual report says that using first in, first out (FIFO) throughout would have raised reported inventory by USD 3,864 million at the end of 2024 and USD 4,305 million at the end of 2025.

Let $R_0$ and $R_1$ be the differences at the start and end of 2025. Both affect the estimate of average inventory based on those two balances. What happens to cost of goods sold?

The gap between FIFO inventory and reported inventory widened by USD 441 million during 2025. If all other inventory movements were the same under both methods, FIFO would have reduced cost of goods sold by that amount. Let $\bar I$ and $C$ denote average inventory and cost of goods sold based on the reported figures. Then

$$
\begin{aligned}
\bar I_{\rm FIFO}&=\bar I+\frac{R_0+R_1}{2},\\
C_{\rm FIFO}&=C-(R_1-R_0).
\end{aligned}
$$

In USD millions, `CAT` reported inventory of 16,827 at the beginning of 2025 and 18,135 at year-end, with cost of goods sold of 44,752. Under these assumptions, add 4,084.5 to average inventory and subtract 441 from cost of goods sold. On a 365-day basis, our estimates of DIO for 2025 before and after the FIFO adjustment are

$$
\begin{aligned}
\frac{17{,}481}{44{,}752}\times365&\approx142.6\text{ days},\\
\frac{21{,}565.5}{44{,}311}\times365&\approx177.6\text{ days}.
\end{aligned}
$$

### Annual average inventory at TXN

Averaging beginning and ending balances gives inventory of USD 4,665.5 million for 2025. With cost of revenue of USD 7,599 million for the year, DIO comes to

$$
\frac{4{,}665.5}{7{,}599}\times365\approx224.1\text{ days}.
$$

This is close to the 222 days `TXN` reported at year-end. At a company with a strong fourth-quarter peak, daily cost of sales in that quarter can be much higher than the annual average, so the two estimates can differ substantially.

### Supplier payments and customer collections

The hardware store’s customers pay for their bulbs on the spot. Suppose the supplier lets the store pay later at the same purchase price, with no change in the dates or quantities of purchases and sales. The store’s [[days-payable-outstanding|days payable outstanding]] (DPO) may rise while DIO stays the same. Net credit sales of this model were zero in February, so we cannot use them as the denominator for [[days-sales-outstanding|days sales outstanding]] (DSO).

For a company with all three measures available for the same period, the [[working-capital|cash conversion cycle]] is negative when

$$
\mathrm{DPO}>\mathrm{DIO}+\mathrm{DSO}.
$$

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[every node/.style={inner sep=0pt,font=\small}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node[anchor=west] at (0,0.1) {两批灯泡的成本（元）};
  \node[anchor=west] at (0,-0.61) {先进先出法};
  \node[anchor=east] at (6.30,-0.61) {DIO 约 $24.2$ 天};
  \fill[sea] (0,-0.93) rectangle (3.20,-1.82);
  \fill[rust] (3.20,-0.93) rectangle (6.30,-1.82);
  \node[white] at (1.60,-1.375) {销售成本 $1{,}320$};
  \node[white] at (4.75,-1.375) {月末存货 $1{,}280$};
  \node[anchor=west] at (0,-2.24) {平均存货};
  \node[anchor=east] at (6.30,-2.24) {$(1{,}000+1{,}280)/2=1{,}140$};
  \draw[black!30,thin] (0,-2.67)--(6.30,-2.67);
  \node[anchor=west] at (0,-3.08) {加权平均法};
  \node[anchor=east] at (6.30,-3.08) {DIO 约 $18.3$ 天};
  \fill[sea] (0,-3.40) rectangle (3.78,-4.29);
  \fill[rust] (3.78,-3.40) rectangle (6.30,-4.29);
  \node[white] at (1.89,-3.845) {销售成本 $1{,}560$};
  \node[white] at (5.04,-3.845) {月末存货 $1{,}040$};
  \node[anchor=west] at (0,-4.71) {平均存货};
  \node[anchor=east] at (6.30,-4.71) {$(1{,}000+1{,}040)/2=1{,}020$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[every node/.style={inner sep=0pt,font=\small}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node[anchor=west] at (0,0.1) {Cost of both batches (CNY)};
  \node[anchor=west] at (0,-0.61) {FIFO};
  \node[anchor=east] at (6.30,-0.61) {DIO $\approx 24.2$ days};
  \fill[sea] (0,-0.93) rectangle (3.20,-1.82);
  \fill[rust] (3.20,-0.93) rectangle (6.30,-1.82);
  \node[white,align=center] at (1.60,-1.375) {Cost of sales\\$1{,}320$};
  \node[white,align=center] at (4.75,-1.375) {Ending stock\\$1{,}280$};
  \node[anchor=west] at (0,-2.24) {Avg.\ inventory};
  \node[anchor=east] at (6.30,-2.24) {$(1{,}000+1{,}280)/2=1{,}140$};
  \draw[black!30,thin] (0,-2.67)--(6.30,-2.67);
  \node[anchor=west] at (0,-3.08) {Weighted average};
  \node[anchor=east] at (6.30,-3.08) {DIO $\approx 18.3$ days};
  \fill[sea] (0,-3.40) rectangle (3.78,-4.29);
  \fill[rust] (3.78,-3.40) rectangle (6.30,-4.29);
  \node[white,align=center] at (1.89,-3.845) {Cost of sales\\$1{,}560$};
  \node[white,align=center] at (5.04,-3.845) {Ending stock\\$1{,}040$};
  \node[anchor=west] at (0,-4.71) {Avg.\ inventory};
  \node[anchor=east] at (6.30,-4.71) {$(1{,}000+1{,}040)/2=1{,}020$};
\end{tikzpicture}
```
