+++
order = 44
catalog_order = 603
related = ["accounts-receivable", "working-capital", "revenue-recognition", "days-inventory-outstanding", "days-payable-outstanding"]
aliases = ["DSO", "平均收款期"]
keywords = ["应收账款周转率", "赊销净额", "日均赊销额", "average collection period", "net credit sales"]
passages = [
  { url = "/zh/notebook/revenue-collections-working-capital/#nb-e02-text-days-rule", order = 266 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/revenue-collections-working-capital/"
zh = "NB-E02 · 收入、回款与营运资本"
en = "NB-E02 · Revenue, Collections and Working Capital"

[[references]]
author = "Timothy P. Connolly, CFA Institute"
title = "A Look at the Cash Conversion Cycle"
url = "https://blogs.cfainstitute.org/blog/2013/05/21/a-look-at-the-cash-conversion-cycle/"
lang = "en"
locators = [{ locator = "Days of Sales Outstanding, average receivables and annual revenue" }]

[[references]]
author = "Corporate Finance Institute"
title = "Days Sales Outstanding (DSO)"
url = "https://corporatefinanceinstitute.com/resources/accounting/days-sales-outstanding/"
lang = "en"
locators = [{ locator = "Formula and example, net credit sales and month-end receivables" }]

[[references]]
author = "NVIDIA Corporation"
title = "Form 10-K, fiscal year ended January 25, 2026"
url = "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm"
lang = "en"
locators = [{ locator = "Item 8, consolidated balance sheets, accounts receivable, net" }, { locator = "Item 8, consolidated statements of income, revenue" }, { locator = "Note 1, fiscal year, 52 weeks" }]

[[references]]
author = "Dycom Industries, Inc."
title = "Form 10-K, fiscal year ended January 31, 2026"
url = "https://www.sec.gov/Archives/edgar/data/67215/000006721526000008/dy-20260131.htm"
lang = "en"
locators = [{ locator = "Item 7, Cash Provided by Operating Activities, DSO and pro forma quarterly revenue" }, { locator = "Note 1, fourth-quarter acquisition" }, { locator = "Note 2, Accounts Receivable, net and Contract Assets" }, { locator = "Note 6, Accounts Receivable, Contract Assets, and Contract Liabilities" }]

[[references]]
author = "FASB"
title = "ASU 2014-09 · Revenue from Contracts with Customers"
url = "https://storage.fasb.org/ASU%202014-09_Section%20A.pdf"
lang = "en"
locators = [{ locator = "ASC 606-10-45-3–4, contract asset and receivable", page = 48 }, { locator = "ASC 606-10-55-287–290, Example 39, two performance obligations", page = 117 }]

[[references]]
author = "财政部"
title = "企业会计准则第 23 号——金融资产转移"
url = "https://kjs.mof.gov.cn/zhengcefabu/201704/P020170406401655144830.pdf"
lang = "zh"
locators = [{ locator = "第七条，金融资产的转移与终止确认", page = 3 }]
+++

# 应收账款周转天数

5 月 1 日，工厂把一批设备赊销给客户。客户当天验收，按约定在 60 天后的 6 月 30 日付清货款。这是工厂第二季度唯一的一笔销售，季初也没有应收账款。

工厂等了 60 天才收到钱。为什么用季初和季末的应收账款余额来估算，收款天数却是零？

## 定义

**应收余额折合的赊销天数.**

按本文的算法，**应收账款周转天数**（days sales outstanding，`DSO`）表示报告期内的平均应收账款净额相当于多少天的赊销额。如果赊销当天就形成应收账款，赊销和回款又比较均匀，DSO 就可以用来估计从赊销到收款平均要等多少天。

设报告期有 $T$ 天，赊销净额为 $S>0$，同期[[accounts-receivable|应收账款]]净额的平均数为 $\bar A$。日均赊销额为 $S/T$，于是

$$
\mathrm{DSO}=\frac{\bar A}{S/T}.
$$

如果只能查到期初和期末的余额，通常取两者的平均数来估计 $\bar A$。季初，工厂还没卖出这批设备。到了季末，货款又已经收清。两次余额都是零，这样算出的 DSO 也就为零。

## 例子

**季初和季末之间的 60 天.**

如果改用每天的日终余额，结果会怎样？假设设备售价为 100 万元，工厂在客户验收时确认收入和应收账款。暂不考虑税费和信用损失。

![第二季度 91 天中，4 月每天的日终余额都是零，5 月 1 日至 6 月 29 日每天为 100 万元，6 月 30 日收清，日终余额又为零。](#fig-1)
*两个红点分别标出季初和季末的余额。只看这两点，就漏掉了绿线标出的 60 天。*

全季有 91 天，其中 60 天的日终余额是 100 万元。按万元计算，

$$
\begin{aligned}
\bar A&=\frac{100\times60}{91},\\
\mathrm{DSO}&=\frac{100\times60/91}{100/91}=60\text{ 天}.
\end{aligned}
$$

从赊销当天到收款前一天，这笔钱每天都在应收账款里。按日均余额算出的 60 天，正好是工厂实际等的天数。

## 性质

**门店现销与承包商赊购.**

如果企业既做现销又做赊销，能直接用全年营业收入估计赊销客户的付款速度吗？

一家建材商的门店顾客当场付清，承包商则可以赊购。建材商全年销售净额为 10 亿美元，其中门店现销 6 亿美元，向承包商赊销 4 亿美元。应收账款全部来自承包商，全年平均净额为 6,580 万美元。按一年 365 天折算，金额以亿美元计。

$$
\begin{aligned}
\text{只计赊销}\quad&\frac{0.658}{4}\times365\approx60\text{ 天},\\
\text{计入现销}\quad&\frac{0.658}{10}\times365\approx24\text{ 天}.
\end{aligned}
$$

假设明年只有门店现销额增加，按总销售额算出的天数就会缩短，承包商却一天也没早付。财报没有单列赊销额时，如果用营业收入代替赊销净额，就得留意现销占比有没有变。

## 关联

**分两批交付的设备.**

即使全部赊销，企业也可能在一个季度确认收入，到下个季度才确认应收账款。假设工厂把开头那批设备分两次交付，总价和付款日都不变。

沿用《应收账款》的例子，两次交付分别构成一项履约义务，客户每验收一批，就取得这批设备的控制权。工厂按两批设备单独售价的比例分摊合同总价，第一批分得 40 万元，第二批分得 60 万元。

3 月 31 日，客户验收第一批，工厂据此[[revenue-recognition|确认收入]] 40 万元。由于收取这笔货款还要以第二批通过验收为条件，工厂先把这 40 万元记作合同资产。

5 月 1 日，第二批通过验收，工厂才取得全部货款的无条件收款权。工厂把原先的 40 万元从合同资产转入应收账款，同时确认第二批的销售收入和应收账款各 60 万元。

这样，第二季度每天的应收账款余额都和图中一样，但本季赊销净额只有 60 万元。仍取日均余额，金额以万元计。

$$
\mathrm{DSO}=\frac{100\times60/91}{60/91}=100\text{ 天}.
$$

算出的 100 天比整个季度还长，因为分子包括第一批设备的货款，分母里却没有那笔销售。合同约定两批都通过验收后 60 天付款，客户在 6 月 30 日按期付清。要判断客户是否逾期，还得逐笔核对合同到期日和实际收款日。

## 补充

### 估算天数和实际收款天数

沿用定义中的记号，当 $\bar A>0$ 时，报告期内的**应收账款周转率**为 $S/\bar A$。因此也可以按周转率计算 DSO。

$$
\mathrm{DSO}=\frac{T}{\text{应收账款周转率}}.
$$

有多笔赊销时，按日均余额算出的 DSO 什么时候能和实际收款天数对得上？假设年初没有应收账款，每笔赊销在确认收入当天就形成等额的应收账款，并在当年一次收清。全年余额只随这些赊销和收款变动。

把每天的日终余额加起来，一笔货款要等多少天才收回，就会在合计数里出现多少次。再除以全年赊销净额，得到的就是按赊销金额加权的平均收款天数。如果有货款跨年才收回，当年的日终余额就只计入了其中一段时间。

### 期末余额增幅与回款

一家设备商的合同账期一直是 45 天。本季赊销净额同比增长 12%，季末应收账款净额却增长了 42%。仅凭这两个增幅，算不出两季各自的 DSO。

下表列出每季的赊销净额和期初、期末的应收账款净额，金额以万元计。假设两季各有 90 天，都用期初和期末余额的平均数估算 DSO。

$$
\begin{array}{lrr}
&\text{上年同期}&\text{本季}\\ \hline
\text{赊销净额}&90&100.8\\
\text{期初应收}&40&65.6\\
\text{期末应收}&50&71\\
\text{平均应收}&45&68.3\\
\text{DSO（天）}&45&61.0
\end{array}
$$

多出来的约 16 天，能说明客户付款变慢了吗？假设每笔赊销当天就记入应收账款，客户都在赊销后第 45 天付清。这样，期初的应收账款在前 45 天内就能收清，季末只剩后 45 天的赊销款。

假如上年同期前后两个 45 天分别赊销 40 万元和 50 万元，本季分别赊销 29.8 万元和 71 万元，即使没有一笔逾期，也能得到表中的结果。要查客户有没有拖欠，可以按交货日期把两季的赊销分批。例如，比较各批货款到期 10 天后还有多大比例没收回。

### 损失准备、保理与税额

多计提损失准备会降低应收账款净额。应收账款转让给保理商后，如果符合终止确认条件，账上也会少一笔应收款。两种情况下，客户都可能仍按原定日期付款。要估计客户的付款速度，可以改查扣除准备前的余额，并向保理商核对已经转让但客户尚未结清的货款。

还要看应收账款和销售额是否都含税。假设按扣除损失准备前的余额计算，在账的每笔应收款都含 13% 的增值税，赊销净额却不含税。这样算出的 DSO 比两者都不含税时高 13%。

### NVIDIA 的 52 天

《[[working-capital|营运资本与现金周转周期]]》用平均应收账款净额和全年营业收入估算收款天数。以 NVIDIA（`NVDA`）为例，取 2026 财年合并资产负债表和利润表的数字，金额以 M 美元计，沿用该文统一的 365 天。

$$
\begin{aligned}
\bar A&=(23{,}065+38{,}466)/2\\
&=30{,}765.5,\\
\mathrm{DSO}&\approx\frac{30{,}765.5}{215{,}938}\times365\\
&\approx52.0\text{ 天}.
\end{aligned}
$$

据附注 1，`NVDA` 这一财年实际有 52 周。把 365 换成 364，结果是 51.9 天。若保留 365 天却只用期末余额，结果则为 65.0 天。在这个例子里，改用期末余额对结果的影响更大。

### Dycom 披露的 101 天

Dycom Industries（`DY`）在截至 2026 年 1 月 31 日的年报中披露，期末 DSO 为 101 天。`DY` 以期末流动和非流动应收账款净额为起点，加上流动合同资产，再扣除[[deferred-revenue|合同负债]]。按附注 2，部分应收款虽然尚未开票，`DY` 已有无条件收款权。合同资产则还要等 `DY` 完成其他工作，才能转为应收账款。

分母用最近一个季度的日均合同收入。`DY` 在这一季收购了 Power Solutions，季末余额已经包括这项业务。为使收入与余额的范围一致，`DY` 也把 Power Solutions 从季初到收购前的合同收入计入了分母。单用期末应收账款和利润表列出的季度收入，算不出公司披露的 101 天。

# days sales outstanding

A factory sold equipment on credit on May 1. The customer accepted it that day and paid in full 60 days later, on the agreed date of June 30. This was the factory’s only sale in the second quarter, and it had no receivables outstanding at the start of the quarter.

The factory waited 60 days for payment. Why would an estimate based on its opening and closing receivables come out to zero days?

## Definition

**Receivables in days of credit sales.**

Here we measure **days sales outstanding** (`DSO`) by expressing average net trade receivables in days of credit sales. If each sale on credit gives rise to a receivable that same day and sales and collections are fairly steady, DSO can help estimate the average time from sale to payment.

Let $\bar A$ be average net [[accounts-receivable|trade receivables]] over a period of $T$ days. If net credit sales for that period are $S>0$, average daily credit sales are $S/T$ and

$$
\mathrm{DSO}=\frac{\bar A}{S/T}.
$$

When only opening and closing balances are available, analysts often average the two to estimate $\bar A$. The factory had yet to make the sale when the quarter began and had collected in full by quarter-end. Both balances were zero, giving a DSO of zero days.

## Examples

**The 60 days between reporting dates.**

What if we used the balance at the close of each day? Suppose the equipment sold for CNY 1 million and the factory recorded revenue and a receivable when the customer accepted it. Ignore taxes and credit losses.

![In a 91-day quarter the closing balance is zero throughout April, CNY 1 million each day from May 1 through June 29, and zero again after payment on June 30.](#fig-1)
*The red dots mark the opening and closing balances. Using just these two observations misses the 60 days when the payment was outstanding.*

There are 91 days in the quarter. A balance of CNY 1 million appears at the close of 60 of them. In millions of yuan,

$$
\begin{aligned}
\bar A&=\frac{1\times60}{91},\\
\mathrm{DSO}&=\frac{1\times60/91}{1/91}=60\text{ days}.
\end{aligned}
$$

The receivable was on the books from the day of the sale through the day before payment. Using the daily balances therefore gives the exact time the factory waited for payment.

## Properties

**Store sales and contractor accounts.**

If a company sells both for cash and on credit, can we use total revenue to estimate how long its credit customers take to pay?

A building materials supplier takes payment on the spot in its stores and extends credit to contractors. Of USD 1 billion in annual net sales, USD 600 million comes from the stores and USD 400 million from contractors. All receivables are due from contractors. Their average net balance is USD 65.8 million. Using a 365-day year and amounts in USD millions,

$$
\begin{aligned}
\text{Credit only}\quad&\frac{65.8}{400}\times365\approx60\text{ days},\\
\text{All sales}\quad&\frac{65.8}{1{,}000}\times365\approx24\text{ days}.
\end{aligned}
$$

If only cash sales increase next year, DSO based on total sales will fall even though no contractor pays a day earlier. When financial statements do not break out credit sales, check whether the share of cash sales changed before interpreting DSO based on total revenue.

## Connections

**Two deliveries, one payment.**

Even if all sales are on credit, a company may recognize revenue in one quarter and the receivable in the next. Suppose the factory delivered the equipment in two batches for the same total price, with payment still due on June 30.

As in the entry on accounts receivable, each delivery was a separate performance obligation. The customer took control of each batch on acceptance. Based on relative stand-alone selling prices, the factory allocated CNY 400,000 to the first batch and CNY 600,000 to the second.

The customer accepted the first batch on March 31. The factory [[revenue-recognition|recognized revenue]] of CNY 400,000 and recorded a contract asset because its right to payment still depended on acceptance of the second batch.

On May 1 the customer accepted the second batch, giving the factory an unconditional right to the full price. The factory reclassified the CNY 400,000 as a receivable and recorded another CNY 600,000 in revenue and receivables for the second batch.

Daily receivables in the second quarter were exactly as shown in the chart, but net credit sales for the quarter came to just CNY 600,000. Using daily balances and amounts in millions of yuan,

$$
\mathrm{DSO}=\frac{1\times60/91}{0.6/91}=100\text{ days}.
$$

The estimate exceeds the length of the quarter because the balance includes the first batch but sales for the quarter do not. Payment was due 60 days after both batches had been accepted, and the customer paid on time. To check for late payment, compare each contractual due date with the actual collection date.

## Supplements

### DSO and actual collection times

With the notation from the definition, the **receivables turnover ratio** for the period is $S/\bar A$ when $\bar A>0$. This gives another way to calculate DSO.

$$
\mathrm{DSO}=\frac{T}{\text{Receivables turnover}}.
$$

When does DSO based on daily balances match the average collection time for several sales? Suppose there are no receivables at the start of the year. For each credit sale, the seller records a receivable for the full amount on the day it recognizes revenue and collects it in one payment that year. Only these sales and collections affect receivables.

In the sum of daily closing balances, each sale counts once for every day the money was outstanding. Dividing that sum by net credit sales for the year gives the average collection time weighted by the amount of each sale. If a balance stays outstanding across year-end, the daily balances for that year capture only part of the wait.

### Growth in closing receivables

An equipment seller still offers 45-day terms. Compared with the same quarter last year, net credit sales rose 12% and closing net accounts receivable (AR) rose 42%. We cannot calculate either quarter’s DSO from those two growth rates alone.

The table gives net credit sales and the opening and closing balances of net AR for each quarter, in thousands of yuan. We assume 90 days per quarter and use the average of the two balances to estimate DSO.

$$
\begin{array}{lrr}
&\text{Prior}&\text{Current}\\ \hline
\text{Credit sales}&900&1{,}008\\
\text{Opening AR}&400&656\\
\text{Closing AR}&500&710\\
\text{Average AR}&450&683\\
\text{DSO (days)}&45&61.0
\end{array}
$$

Do the extra 16 days mean customers took longer to pay? Suppose each sale creates a receivable that same day and every customer pays exactly 45 days later. The seller collects all opening receivables in the first 45 days. Only sales from the last 45 days remain outstanding at quarter-end.

Consider credit sales of CNY 400,000 and CNY 500,000 in the two halves of last year’s quarter, and CNY 298,000 and CNY 710,000 this year. These sales give exactly the figures in the table without a single late payment. To check for delays, we could group sales by delivery date and compare the share of each group’s value still unpaid, say, 10 days after payment was due.

### Allowances, factoring and taxes

Increasing the loss allowance reduces net receivables. A transfer to a factor also reduces the balance if it qualifies for derecognition. In either case, customers may pay on the same dates as before. To estimate customer payment times, use balances before allowances and check with the factor for receivables sold but still unpaid.

Tax treatment also matters. Suppose we use receivables before allowances and every outstanding balance includes 13% value added tax. If net credit sales exclude that tax, DSO will be 13% higher than if both amounts excluded tax.

### NVIDIA’s 52 days

The entry on [[working-capital|working capital and the cash conversion cycle]] uses average net receivables and annual revenue to estimate collection times. Take the figures from the fiscal 2026 consolidated balance sheets and income statement of NVIDIA (`NVDA`). Use the same 365-day convention, with amounts in USD millions.

$$
\begin{aligned}
\bar A&=(23{,}065+38{,}466)/2\\
&=30{,}765.5,\\
\mathrm{DSO}&\approx\frac{30{,}765.5}{215{,}938}\times365\\
&\approx52.0\text{ days}.
\end{aligned}
$$

Note 1 says that `NVDA` had a 52-week year. Using 364 days gives 51.9 days. Keeping 365 days but using only the closing balance gives 65.0 days. The choice of balance makes the bigger difference here.

### Dycom’s reported 101 days

Dycom Industries (`DY`) reported DSO of 101 days at January 31, 2026. It took ending current and noncurrent receivables net of credit loss allowances, added current contract assets and subtracted [[deferred-revenue|contract liabilities]]. As Note 2 explains, `DY` already had an unconditional right to payment on unbilled receivables. For contract assets, `DY` still had work to do before that right became unconditional.

The denominator was average daily contract revenue for the latest quarter. `DY` acquired Power Solutions during that quarter, so the closing balances included the acquired business. To put revenue on the same basis, `DY` included Power Solutions’ contract revenue from the start of the quarter through the day before the acquisition. Ending receivables and reported quarterly revenue alone will not reproduce the 101 days.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[every node/.style={inner sep=0pt,font=\small}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node[anchor=west] at (0,3.14) {应收账款日终余额（万元）};
  \fill[sea!9] (2.146,0) rectangle (6.3,2.06);
  \draw[black!28,thin] (0,0)--(6.3,0);
  \draw[sea,very thick] (0,0)--(2.146,0)--(2.146,2.06)--(6.231,2.06);
  \draw[sea,densely dashed] (6.231,2.06)--(6.30,2.06)--(6.30,0);
  \fill[sea] (2.146,2.06) circle (0.055) (6.231,2.06) circle (0.055);
  \fill[rust] (0,0) circle (0.065) (6.30,0) circle (0.065);
  \node[anchor=west,sea] at (2.146,2.51) {5 月 1 日};
  \node[anchor=east,sea] at (6.30,2.51) {6 月 29 日};
  \node[sea,font=\large] at (4.20,1.36) {$100$};
  \node[sea] at (4.20,0.72) {共 60 天};
  \node at (1.05,0.48) {4 月};
  \node[anchor=west,rust] at (0,-0.45) {季初 $0$};
  \node[anchor=east,rust] at (6.30,-0.45) {6 月 30 日收清，余额 $0$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[every node/.style={inner sep=0pt,font=\small}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node[anchor=west] at (0,3.14) {Receivables at close of day (CNY)};
  \fill[sea!9] (2.146,0) rectangle (6.3,2.06);
  \draw[black!28,thin] (0,0)--(6.3,0);
  \draw[sea,very thick] (0,0)--(2.146,0)--(2.146,2.06)--(6.231,2.06);
  \draw[sea,densely dashed] (6.231,2.06)--(6.30,2.06)--(6.30,0);
  \fill[sea] (2.146,2.06) circle (0.055) (6.231,2.06) circle (0.055);
  \fill[rust] (0,0) circle (0.065) (6.30,0) circle (0.065);
  \node[anchor=west,sea] at (2.146,2.51) {May 1};
  \node[anchor=east,sea] at (6.30,2.51) {June 29};
  \node[sea,font=\large] at (4.20,1.36) {$1{,}000{,}000$};
  \node[sea] at (4.20,0.72) {60 days};
  \node at (1.05,0.48) {April};
  \node[anchor=west,rust] at (0,-0.45) {Opening $0$};
  \node[anchor=east,rust] at (6.30,-0.45) {June 30, closing $0$};
\end{tikzpicture}
```
