+++
order = 36
catalog_order = 595
related = ["cost-of-goods-sold", "inventory", "income-statement", "net-profit-margin", "contribution-margin", "pricing-power", "operating-leverage", "depreciation-amortization"]
aliases = ["销售毛利率", "Gross profit margin", "Gross margin percentage"]
keywords = ["毛利", "销售毛利", "gross profit", "销售组合", "收入占比", "sales mix", "毛利额", "固定制造费用"]
passages = [
  { url = "/zh/notebook/cost-structure-operating-leverage/#nb-d03-filing-clues", order = 175 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/cost-structure-operating-leverage/"
zh = "NB-D03 · 成本结构与经营杠杆"
en = "NB-D03 · Cost Structure and Operating Leverage"

[[references]]
author = "Costco Wholesale Corporation"
title = "2025 Form 10-K"
url = "https://www.sec.gov/Archives/edgar/data/909832/000090983225000101/cost-20250831.htm"
lang = "en"
locators = [{ locator = "Item 7, Membership Fees and Gross Margin, fiscal year ended August 31, 2025" }]

[[references]]
author = "Salesforce, Inc."
title = "2026 Form 10-K"
url = "https://www.sec.gov/Archives/edgar/data/1108524/000110852426000060/crm-20260131.htm"
lang = "en"
locators = [{ locator = "Item 7, Results of Operations, gross profit and sales and marketing" }, { locator = "Item 8, Consolidated Statements of Operations, year ended January 31, 2026" }]

[[references]]
author = "HKICPA"
title = "HKAS 2 Inventories"
url = "https://www.hkicpa.org.hk/ebook/HKSA_Members_Handbook_Master/volumeII/hkas02.pdf"
lang = "en"
locators = [{ locator = "Paragraphs 12–13, fixed production overhead and normal capacity", page = 10 }, { locator = "Paragraph 34, cost recognized on sale", page = 13 }, { locator = "Paragraph 38, composition of cost of sales", page = 14 }]

[[references]]
author = "AccountingCoach"
title = "What is gross margin?"
url = "https://www.accountingcoach.com/blog/what-is-gross-margin"
lang = "en"
locators = [{ locator = "Definition and example, amount and percentage of net sales" }]
+++

# 毛利率

五金店卖灯泡和开关。有位顾客想按原来的售价再买 180 个开关。店主算了算，接下这笔订单，当月能多赚 270 元毛利，可全店的毛利率反倒会从 39% 降到 30%。这笔订单值得接吗？

## 定义

**每百元销售收入中的毛利.**

从商店当期的销售收入中减去相应的[[cost-of-goods-sold|销售成本]]，余下的是**毛利**。毛利占同期销售收入的比例就是**毛利率**。这里的销售收入指扣除销售退回、折让和折扣后的净销售额。计算毛利率时，净销售额须为正。

$$
\begin{aligned}
\text{毛利}&=\text{净销售额}-\text{销售成本},\\
\text{毛利率}&=\frac{\text{毛利}}{\text{净销售额}}.
\end{aligned}
$$

毛利率为 39%，意思是每 100 元销售收入里有 39 元毛利。店里还要用这笔毛利负担销售、管理等费用。

## 例子

**同一个月的两种结果.**

2 月，五金店卖出 120 只灯泡，每只售价 20 元，销售收入共 2,400 元。按先进先出法，店里先结转月初库存中 100 只灯泡的成本，每只 10 元，再从新进的那批里结转 20 只的成本，每只 16 元。两批合计，销售成本为 1,320 元。

同月，店里还卖了 60 个开关，每个售价 10 元，成本 8.50 元。店里的[[inventory|存货]]足够再卖 180 个，售价和单位成本都不变。假设顾客当月就能来店里取货，验收时取得开关的控制权，店里也在这时[[revenue-recognition|确认收入]]。

我们只看这两种商品，不计税费。把接单和不接单两种情形下的 2 月业绩放在一起比较，金额以元计。

$$
\begin{array}{lrr}
&\text{不接单}&\text{接单交货}\\ \hline
\text{净销售额}&3{,}000&4{,}800\\
\text{销售成本}&1{,}830&3{,}360\\
\text{毛利}&1{,}170&1{,}440\\
\text{毛利率}&39\%&30\%
\end{array}
$$

毛利多了 270 元，毛利率却降了 9 个百分点。两样商品都没降价，全店的毛利率怎么会降？

## 性质

**两类商品的收入占比.**

灯泡和开关各自的毛利率是多少？两批灯泡的进价不同，我们用当月卖出这 120 只灯泡的收入和成本来算。开关的售价和单位成本都没变，按单个开关来算就行。

$$
\begin{aligned}
\text{灯泡}&:\quad\frac{2{,}400-1{,}320}{2{,}400}=45\%,\\
\text{开关}&:\quad\frac{10-8.50}{10}=15\%.
\end{aligned}
$$

同样卖 100 元的货，卖开关比卖灯泡少赚 30 元毛利。接下新订单，开关的销售收入就从 600 元增至 2,400 元，占全店收入的比重从五分之一升到一半。

全店毛利率是两种商品毛利率的加权平均数，权重取各自的收入占比。先算不接单时的结果，再算接单后的结果。

$$
\begin{aligned}
0.8\times45\%+0.2\times15\%&=39\%,\\
0.5\times45\%+0.5\times15\%&=30\%.
\end{aligned}
$$

两种商品各自的毛利率都没变。全店毛利率下降，是因为毛利率较低的开关占了更大的销售份额。要判断一家企业的[[pricing-power|定价权]]是否减弱，还得分清销售组合变化的影响，再比较同款产品的实际售价和单位成本。

## 关联

**取货时间与接单决定.**

那么，这笔订单值得接吗？假设店里能按原进价补货，接单也不会挤掉别的生意。接单后当月营业利润能不能增加，就看新增的费用是否低于这笔订单带来的 270 元毛利。

顾客在营业时间来取货，店里无须增加其他开支，接单就能多赚 270 元营业利润。

要是顾客只能在打烊后来取货，店里就得给门店销售人员多付 300 元加班费，计入当月销售费用。其他条件不变，接单后的毛利率仍为 30%，营业利润却比不接单时少了 30 元。

## 补充

### 年报里的毛利和毛利率

读英文年报遇到 gross margin，先看单位。Costco（`COST`）在 2025 财年年报的 Gross margin 一行列的是金额。净销售额为 2,699.12 亿美元，扣除商品成本 2,398.86 亿美元，毛利为 300.26 亿美元。下一行 Gross margin percentage 列的是毛利率。

$$
\frac{300.26}{2{,}699.12}\approx 11.12\%.
$$

`COST` 另列了 53.23 亿美元的会员费。这笔收入既不计入上述毛利，也不计入分母中的净销售额。

Salesforce（`CRM`）在[[income-statement|利润表]]上用 Gross profit 表示毛利。在截至 2026 年 1 月 31 日的财年里，`CRM` 的毛利为 322.55 亿美元，总收入为 415.25 亿美元。用这两个金额算出的毛利率约为 77.7%，年报取整列为 78%。

当年 `CRM` 确认了 143.45 亿美元销售与营销费用，列在毛利以下。比较两家公司的[[net-profit-margin|净利率]]时，`COST` 的会员费收入和 `CRM` 的销售与营销费用都要考虑进去。

### 按收入加权的条件

设第 $i$ 类商品的净销售额为 $S_i$，毛利率为 $m_i$，各类净销售额都为正。如果各类商品的净销售额和销售成本分别加总后都与全店的金额相符，全店毛利率 $m$ 就是

$$
m=\frac{\sum_i S_i m_i}{\sum_i S_i}.
$$

分子中的每一项都是一类商品的毛利。

再看另一家提供配送服务的商店。假设这家店把一笔配送费计入了全店的销售成本，却没有分摊给各类商品。直接加总各类毛利就会高估全店毛利。计算全店毛利率时，得先从分子里扣掉这笔配送费。

### 多生产一片晶圆的成本

在五金店的例子里，顾客改在打烊后取货，店里得多付一笔加班费，订单的毛利却不变。反过来，计入销售成本的费用也未必会随产量增加。比如，工厂按年限平均法计提设备[[depreciation-amortization|折旧]]，多生产一件产品也不用多提一份折旧。

假设一家晶圆厂没有期初存货，当季生产的晶圆全部售出。每片售价 1,000 美元，变动成本 300 美元。工厂每季计提折旧 4 亿美元，没有其他成本。正常产量为每季 100 万片，开工不足时未分摊的固定制造费用也计入当季销售成本。

设当季生产并售出 $Q$ 片晶圆，$Q>0$。当季折旧全部计入销售成本，毛利率为

$$
m(Q)=1-\frac{300+400{,}000{,}000/Q}{1{,}000}.
$$

正常生产 100 万片时，每片分摊 400 美元折旧，加上 300 美元变动成本，每片生产成本为 700 美元，毛利率为 30%。

如果只生产 50 万片，每片仍按正常产量分摊 400 美元折旧，生产成本仍为 700 美元。这样只分摊了 2 亿美元折旧，另外 2 亿美元直接计入当季销售成本。把当季全部销售成本平摊到售出的 50 万片上，平均每片为 1,100 美元，毛利率降到了负 10%。

这时多生产一片要多花多少钱？只要还有闲置产能，单位变动成本不变，工厂就只需多花 300 美元。考察[[operating-leverage|经营杠杆]]时，需要把固定成本和变动成本分开。计算[[contribution-margin|边际贡献]]时，除了变动生产成本，还要扣除随销量增加的销售佣金等变动费用。

# gross margin

A hardware store sells light bulbs and switches. A customer wants another 180 switches at the usual price. The owner figures the order would add CNY 270 to gross profit but cut the store’s gross margin from 39% to 30%. Should the store take the order?

## Definition

**Gross profit per CNY 100 of sales.**

A retailer’s **gross profit** is its net sales less the corresponding [[cost-of-goods-sold|cost of goods sold]] (COGS). **Gross margin** here means gross profit as a percentage of net sales for the same period. We use Sales to mean net sales after returns, allowances and discounts. The ratio assumes positive net sales.

$$
\begin{aligned}
\text{Gross profit}&=\text{Sales}-\text{COGS},\\
\text{Gross margin}&=\frac{\text{Gross profit}}{\text{Sales}}.
\end{aligned}
$$

At a gross margin of 39%, the store earns CNY 39 of gross profit for every CNY 100 of sales. That amount still has to cover selling and administrative expenses.

## Examples

**February with and without the order.**

In February the store sold 120 bulbs at CNY 20 each for a total of CNY 2,400. Under the first-in, first-out method, the store used the cost of the 100 bulbs in opening inventory at CNY 10 each, then the cost of 20 bulbs from the new shipment at CNY 16 each. The total cost of the bulbs sold was CNY 1,320.

The store also sold 60 switches at CNY 10 each. Each switch cost CNY 8.50. The store has another 180 in [[inventory]] at the same unit cost and can sell them at the same price. Suppose the customer can pick up the switches in February. The customer takes control on acceptance, and the store [[revenue-recognition|recognizes revenue]] then.

Assume the store sells only these two products and ignore taxes. The two columns show the store’s February results if it declines the order or fills it that month. Amounts are in yuan.

$$
\small\begin{array}{lrr}
&\text{Decline}&\text{Fill}\\ \hline
\text{Sales}&3{,}000&4{,}800\\
\text{COGS}&1{,}830&3{,}360\\
\text{Gross profit}&1{,}170&1{,}440\\
\text{Gross margin}&39\%&30\%
\end{array}
$$

Gross profit rises by CNY 270, but gross margin falls by nine percentage points. The store hasn’t cut either selling price. Why has its margin fallen?

## Properties

**The sales mix.**

The two batches of bulbs cost different amounts per bulb, so we use sales and costs for all 120 bulbs sold in February. Every switch has the same selling price and cost, so we can calculate the margin on switches using just one.

$$
\begin{aligned}
\text{Bulbs}&:\quad\frac{2{,}400-1{,}320}{2{,}400}=45\%,\\
\text{Switches}&:\quad\frac{10-8.50}{10}=15\%.
\end{aligned}
$$

For every CNY 100 of sales, switches generate CNY 30 less gross profit than bulbs. The new order raises switch sales from CNY 600 to CNY 2,400. Switches now account for half the store’s sales, up from one fifth.

The store’s gross margin is the average of the two product margins weighted by their shares of sales. The first line shows the result without the order and the second includes it.

$$
\begin{aligned}
0.8\times45\%+0.2\times15\%&=39\%,\\
0.5\times45\%+0.5\times15\%&=30\%.
\end{aligned}
$$

Neither product’s margin has changed. The store’s margin falls because more of its sales now come from the lower-margin product. To assess a company’s [[pricing-power|pricing power]], compare actual selling prices and unit costs for the same products and separate out the effect of changes in the mix.

## Connections

**The cost of an after-hours pickup.**

Should the store take the order? Suppose the order would displace no other sales and the store can restock at the same purchase price. The order will raise February’s operating profit only if the extra CNY 270 in gross profit exceeds any additional expenses.

If the customer picks up the switches during business hours and the store incurs no extra expenses, operating profit rises by CNY 270.

Suppose instead that the customer can come only after closing. The store must pay its sales staff CNY 300 in overtime, which it records as a selling expense that month. All else equal, gross margin is still 30%, but operating profit is CNY 30 lower than if the store had declined the order.

## Supplements

### Gross profit and gross margin in annual reports

Check the units when you see the term gross margin. In its fiscal 2025 Form 10-K, Costco (`COST`) uses Gross margin for a dollar amount. Net sales of USD 269.912 billion less merchandise costs of USD 239.886 billion leave gross profit of USD 30.026 billion. The next line, Gross margin percentage, shows the ratio.

$$
\frac{30.026}{269.912}\approx 11.12\%.
$$

`COST` reports another USD 5.323 billion in membership fees. It excludes those fees from both gross profit and net sales in this calculation.

Salesforce (`CRM`) uses Gross profit for the dollar amount on its [[income-statement|income statement]]. For the fiscal year ended January 31, 2026, it reported gross profit of USD 32.255 billion on total revenue of USD 41.525 billion. Dividing those figures gives about 77.7%. The annual report rounds the percentage to 78%.

`CRM` recognized USD 14.345 billion of sales and marketing expense that year, below gross profit. A comparison of the companies’ [[net-profit-margin|net margins]] would take account of both `COST`’s membership fees and `CRM`’s sales and marketing expense.

### When revenue weights work

Let $S_i$ be net sales of product line $i$ and $m_i$ its gross margin. Each line has positive net sales. If the lines’ net sales and costs of goods sold add up to the corresponding store totals, the store’s gross margin $m$ is

$$
m=\frac{\sum_i S_i m_i}{\sum_i S_i}.
$$

Each term in the numerator is a product line’s gross profit.

Now consider a different store that offers delivery. Suppose it includes the cost of delivery in its cost of goods sold but allocates none of it to the product lines. Adding up the lines’ gross profits would overstate the store’s gross profit. Subtract the delivery cost from the numerator before calculating the margin.

### The cost of making one more wafer

If the customer switches to an after-hours pickup, the hardware store pays overtime but earns the same gross profit on the order. Conversely, some expenses included in cost of sales stay fixed as output rises. One example is straight-line [[depreciation-amortization|depreciation]] on factory equipment.

Suppose a wafer fab starts the quarter with no inventory and sells every wafer it makes. Wafers sell for USD 1,000 apiece at a variable cost of USD 300 each. Quarterly depreciation is USD 400 million. There are no other costs. Normal quarterly output is one million wafers. If production falls short, the fab also charges any unallocated fixed overhead to cost of sales for the quarter.

Let $Q>0$ be the number of wafers made and sold during the quarter. Since all the depreciation goes through cost of sales, gross margin is

$$
m(Q)=1-\frac{300+400{,}000{,}000/Q}{1{,}000}.
$$

At normal output of one million wafers, the fab allocates USD 400 of depreciation to each wafer. Adding USD 300 of variable cost brings production cost to USD 700 per wafer. Gross margin is 30%.

At half a million wafers, the fab still allocates USD 400 of depreciation per wafer based on normal capacity. Production cost remains USD 700 per wafer. This allocation accounts for USD 200 million of depreciation. The other USD 200 million goes directly to cost of sales. Across the 500,000 wafers sold, cost of sales averages USD 1,100 per wafer and gross margin falls to negative 10%.

How much would it cost to make one more wafer? With spare capacity and constant unit variable cost, the fab would spend just USD 300 more. To assess [[operating-leverage|operating leverage]], separate fixed costs from variable costs. [[contribution-margin|Contribution margin]] also takes account of variable selling expenses such as commissions per unit sold.
