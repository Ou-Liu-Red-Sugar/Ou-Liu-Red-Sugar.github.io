+++
order = 33
catalog_order = 592
related = ["accounts-receivable", "inventory", "cost-of-goods-sold", "days-payable-outstanding", "source-document", "working-capital", "operating-cash-flow", "journal-entry", "net-debt"]
aliases = ["贸易应付款", "AP", "Trade payables"]
keywords = ["采购付款", "暂估入账", "现金折扣", "供应商融资", "反向保理", "supplier finance", "reverse factoring"]
passages = [
  { url = "/zh/notebook/revenue-collections-working-capital/#nb-e02-working-capital-cycle", order = 262 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/revenue-collections-working-capital/"
zh = "NB-E02 · 收入、回款与营运资本"
en = "NB-E02 · Revenue, Collections and Working Capital"

[[references]]
author = "财政部"
title = "《企业会计准则——应用指南》附录 · 会计科目和主要账务处理（转载）"
url = "https://book.hjyweb.cn/files/%E9%99%84%E5%BD%95%EF%BC%9A%E4%BC%9A%E8%AE%A1%E7%A7%91%E7%9B%AE%E5%92%8C%E4%B8%BB%E8%A6%81%E8%B4%A6%E5%8A%A1%E5%A4%84%E7%90%86.pdf"
lang = "zh"
locators = [{ locator = "1405 库存商品，三（二），按进价核算商品", page = 34 }, { locator = "2202 应付账款，第一至三项，验收入库和暂估", page = 77 }, { locator = "2202 应付账款，支付货款", page = 78 }]

[[references]]
author = "IFRS Interpretations Committee"
title = "IFRIC Update, December 2020"
url = "https://www.ifrs.org/news-and-events/updates/ifric/2020/ifric-update-december-2020/"
lang = "en"
locators = [{ locator = "Supply Chain Financing Arrangements—Reverse Factoring. Presentation in the statement of financial position, IAS 37.11(a) and IAS 1.70" }]

[[references]]
author = "AutoZone, Inc."
title = "2025 Form 10-K"
url = "https://www.sec.gov/Archives/edgar/data/866787/000110465925102611/azo-20250830x10k.htm"
lang = "en"
locators = [{ locator = "Item 7, accounts payable to inventory ratio and extended terms" }, { locator = "Item 8, Consolidated Balance Sheets and Note F, Supplier Financing Programs" }]

[[references]]
author = "FASB"
title = "ASU 2022-04 · Disclosure of Supplier Finance Program Obligations"
url = "https://storage.fasb.org/ASU%202022-04.pdf"
lang = "en"
locators = [{ locator = "ASC 405-50-50-3, annual disclosures, amount outstanding and balance sheet presentation", page = 13 }, { locator = "ASC 405-50-50-3(b)(2), annual rollforward", page = 14 }, { locator = "ASC 405-50-65-1, effective dates", page = 16 }]

[[references]]
author = "IFRS Foundation"
title = "IFRS Accounting Taxonomy 2023—Update 1"
url = "https://www.ifrs.org/content/dam/ifrs/publications/amendments/english/2024/iasb-tu-2024-1-itr-sfa-loe.pdf"
lang = "en"
locators = [{ locator = "Paragraph 14 reproduces IAS 7.44H, supplier finance arrangements", page = 10 }]

[[references]]
author = "IASB"
title = "IASB increases transparency of companies’ supplier finance"
url = "https://www.ifrs.org/news-and-events/news/2023/05/iasb-increases-transparency-of-companies-supplier-finance/"
lang = "en"
locators = [{ locator = "Amendments to IAS 7 and IFRS 7, effective date" }]
+++

# 应付账款

五金店赊购了 100 只灯泡，货款共 1,600 元。2 月上旬验收后，店里先付了 1,200 元，余款约定 3 月 10 日付清。整个 2 月，店里只进了这批灯泡，却卖出了 120 只。到月底，五金店还欠供应商多少钱？

## 定义

**对供应商的付款义务.**

这里说的**应付账款**（accounts payable，AP）是企业在日常赊购中尚欠供应商的款项。企业已经收到货物或接受服务，相关价款已有发票为据，或已由双方正式议定。

按这份合同，五金店验收时就取得了这批灯泡的控制权，也有义务按期付清货款。我们只看这款灯泡，不计税费和运费。店里当天把议定的 1,600 元记入[[inventory|存货]]，同时确认等额的应付账款。供应商也在当天取得了无条件收款权，确认一笔[[accounts-receivable|应收账款]]。

## 例子

**2 月底的欠款.**

1,600 元货款中，五金店付了 1,200 元，到月底还欠供应商 400 元。可店里只进了 100 只灯泡，怎么能卖出 120 只呢？

原来，月初店里还有 100 只灯泡，货款在 1 月就已经付清了。新货到店后，店里有了 200 只灯泡，卖出 120 只，月底还剩 80 只。

卖出灯泡时，五金店把已售灯泡的成本从存货转入[[cost-of-goods-sold|销售成本]]。顾客当场把钱付给了五金店。这笔收款增加了店里的现金，店里欠供应商的 400 元却一分也没少。

## 性质

**每月的进货额和付款额.**

3 月，五金店没再进灯泡，仍按约定付清了 400 元。2 月的付款额比进货额少，到了 3 月，付款额反倒比进货额多。

当月付给供应商的钱可能包括上月的欠款，当月进的货也可能留到下月才付。假设这款灯泡一律赊购，只有进货和付款会改变应付账款余额。每月的付款额可以这样算（单位为元）。

$$
\begin{aligned}
\text{付款额}&=\text{进货额}+\text{月初欠款}\\
&\quad-\text{月末欠款},\\
\text{2 月}&:\quad 1{,}600+0-400=1{,}200,\\
\text{3 月}&:\quad 0+400-0=400.
\end{aligned}
$$

3 月付出的 400 元是当月的[[operating-cash-flow|经营活动现金流出]]。这笔付款冲减应付账款，五金店不用再确认一笔费用。

## 关联

**账期与逾期.**

2 月底，五金店还有 400 元货款未付，算逾期了吗？

按原合同，余款 3 月 10 日才到期。如果把到期日改为 2 月 20 日，其他情况不变，同样的 400 元到了 2 月底就已经逾期了。

一家公司的[[days-payable-outstanding|应付账款周转天数]]变长，可能是供应商同意延长账期，也可能是公司到期没付。要查月底有多少货款已经逾期，可以拿月底的未付款明细逐笔核对合同约定的付款日。已经结清的款项当时有没有逾期，还得查银行记录里的实际付款日。

## 补充

### 发票晚到一个月

假设五金店另订了一批灯泡。按合同，供应商要等五金店验收后才取得收款权。店里刚下订单时，还没有这笔应付账款。

到了月底，灯泡已经验收入库，货款还没付，发票也没到。按中国内地《企业会计准则——应用指南》，店里应先暂估入账。这家店按进价核算库存商品，就用已验收的数量和合同单价估算货款，借记库存商品，贷记应付账款。

下月收到发票后，店里把发票与采购订单、验收单作[[source-document|三单匹配]]，核对品种、数量和单价。为了避免同一批货记两次，店里先冲销上月的暂估分录，再按核实的金额入账。

### 进货和两次付款的分录

五金店赊购 100 只灯泡，分两次付清 1,600 元货款。下列[[journal-entry|分录]]只记录这笔进货和两次付款，不计税费和运费，金额以元计。

$$
\small\begin{array}{lrr}
\text{科目}&\text{借方}&\text{贷方}\\ \hline
\text{2 月 · 库存商品}&1{,}600&\\
\text{应付账款}&&1{,}600\\ \hline
\text{2 月 · 应付账款}&1{,}200&\\
\text{银行存款}&&1{,}200\\ \hline
\text{3 月 · 应付账款}&400&\\
\text{银行存款}&&400
\end{array}
$$

### 从销售成本推算进货额

五金店 2 月初的 100 只灯泡每只进价 10 元，新进的每只 16 元。按先进先出法，卖出 120 只时，店里先结转月初 100 只的成本，再结转新进 20 只的成本。月底剩下的 80 只按每只 16 元计价。

假设只有购销会改变存货余额。把销售成本和月末存货成本加起来，得到的是新旧两批灯泡的总成本。扣掉月初那批的成本，余下的就是 2 月的进货额。计算时可以先求出存货增加额，金额以元计。

$$
\begin{aligned}
\text{销售成本}&=100\times10+20\times16\\
&=1{,}320,\\
\text{存货增加额}&=80\times16-1{,}000=280,\\
\text{进货额}&=1{,}320+280=1{,}600.
\end{aligned}
$$

2 月存货增加了 280 元，应付账款增加了 400 元。计算[[working-capital|经营净营运资本]]时，存货计入经营资产，应付账款从中扣除。这两项变动合计使经营净营运资本减少了 120 元，正好是当月销售成本超过购货付款额的部分。

### 提前付款能省多少钱

换一张面额为 100 元的发票。付款条件 `2/10, net 30` 表示在 10 天内付款可以少付 2%，否则 30 天内要付足全款。

买方可以在第 10 天付 98 元，也可以等到第 30 天付 100 元。晚付 20 天，买方就能多用这 98 元，代价是放弃 2 元现金折扣。假如能借到 98 元用 20 天，利息和费用合计不到 2 元，借钱提前付款就更省钱。

放弃折扣相当于借用 98 元，20 天后多还 2 元，因而这 20 天的利率是 $2/98$。假设一年有 365 天，每 20 天按同一利率计一次复利，折算出的有效年利率为

$$
\left(1+\frac{2}{98}\right)^{365/20}-1\approx44.6\%.
$$

### 应付账款超过存货的情形

如果五金店在付清余款前把剩下的 80 只灯泡也卖完，这款灯泡的存货余额就降到了零，应付账款却还有 400 元。

在 AutoZone（`AZO`）的资产负债表上，2025 财年末的应付账款相当于商品存货的 114.2%。管理层在年报中提到，公司与供应商谈妥了较长的账期。这个比率只比较两项期末余额，不能用来推算逾期金额。

### 供应商拿到钱以后，买方还欠多少

反向保理是一种常见的供应商融资安排。供应商可以提前从金融机构收款，买方再按约定向金融机构付款。

据 AutoZone 2025 财年年报附注 F，供应商可以自行选择是否融资，`AZO` 应付的金额和付款到期日都不因此改变。财年末，`AZO` 已向金融机构确认但尚未支付的款项中，约 54 亿美元列在应付账款，另有 2.649 亿美元列在其他长期负债。单凭这两个数字，还看不出金融机构已替买方支付了哪些货款。

按美国会计准则 ASC 405-50，买方须在年报中披露这类已确认但尚未支付的余额、列报项目及年度变动。

对于采用国际财务报告准则的企业，《国际会计准则第 7 号》第 44H 段还要求买方在年报中单独说明融资方已经付给供应商的那部分货款。买方披露的是相应负债的账面金额和列报项目。这个金额可能与供应商扣费后的实收款不同。买方还须分别披露融资安排内的负债和安排外的同类应付款的付款期限范围。

估值时，如果分析者判断某笔供应商融资实质上是借款，已把它计入[[net-debt|净负债]]，就应在计算经营净营运资本时把这笔款项从经营负债中剔除，避免重复计算。

# accounts payable

A hardware store buys 100 light bulbs on credit for CNY 1,600. It accepts delivery in early February and pays the supplier CNY 1,200. The balance is due on March 10. In February the store buys just those 100 bulbs but sells 120. How much does it still owe the supplier at month-end?

## Definition

**The obligation to pay a supplier.**

Here, **accounts payable** (AP) are amounts a business still owes its suppliers for routine purchases on credit. The business has received the goods or services, and the supplier has invoiced the business or the two parties have formally agreed on the price.

Under this contract, the store takes control of the bulbs when it accepts delivery. At that point it owes the full purchase price. For this example, we consider just this type of bulb and ignore taxes and freight. The store records CNY 1,600 in [[inventory]] and the same amount in accounts payable. The supplier now has an unconditional right to payment and records an [[accounts-receivable|account receivable]].

## Examples

**The balance at the end of February.**

The store pays CNY 1,200 of the CNY 1,600 it owes, leaving CNY 400 outstanding at month-end. How did it sell 120 bulbs when it bought only 100 in February?

The store began February with 100 bulbs it had already paid for in January. The new shipment brought the total to 200. After selling 120, the store had 80 left.

As the store sells the bulbs, it transfers their cost from inventory to [[cost-of-goods-sold|cost of goods sold]]. Customers pay the store at the counter. Those sales bring in cash, but the store still owes the supplier CNY 400.

## Properties

**Monthly purchases and payments.**

The store buys no bulbs in March but pays the remaining CNY 400 on time. Payments fall short of purchases in February and exceed them in March.

This month’s payments can cover last month’s purchases, and some of this month’s purchases may go unpaid until next month. Suppose the store buys all these bulbs on credit and only purchases and payments affect the balance in accounts payable (AP). We can calculate each month’s payments in yuan as follows.

$$
\begin{aligned}
\text{Payments}&=\text{Purchases}+\text{Opening AP}\\
&\quad-\text{Closing AP},\\
\text{February}&:\quad 1{,}600+0-400=1{,}200,\\
\text{March}&:\quad 0+400-0=400.
\end{aligned}
$$

The CNY 400 payment is an [[operating-cash-flow|operating cash outflow]] in March. Settling the payable creates no new expense.

## Connections

**Credit terms and overdue payments.**

At the end of February, the store still owed CNY 400. Was that amount already overdue?

Under the original terms, payment was not due until March 10. If the supplier had required full payment by February 20, the same CNY 400 balance would have been overdue at the end of February.

An increase in [[days-payable-outstanding|days payable outstanding]] may reflect longer terms negotiated with suppliers or late payments. To find out how much was overdue at month-end, check the contractual due date for each amount still outstanding on that date. For bills already settled, compare the due date with the actual payment date in the bank records.

## Supplements

### An invoice that arrives a month late

Suppose the store orders another shipment. Under the contract, the supplier becomes entitled to payment only when the store accepts delivery. Placing the order alone does not create a trade payable.

At month-end, the store has accepted the goods but has yet to pay or receive an invoice. Under the application guidance for mainland China’s Accounting Standards for Business Enterprises, it must record the purchase at an estimated amount. The store carries its merchandise at purchase cost, so it uses the quantity accepted and the contract unit price to estimate the amount. It debits inventory and credits accounts payable.

When the invoice arrives the following month, the store performs a [[source-document|three-way match]]. It checks the items, quantities and unit prices against the purchase order and receiving report. To avoid counting the purchase twice, it reverses the estimated entry and records the verified amount.

### Journal entries for the purchase and two payments

The store buys 100 bulbs on credit for CNY 1,600 and pays in two installments. These [[journal-entry|entries]] cover only the purchase and the two payments. Amounts are in yuan, excluding taxes and freight.

$$
\small\begin{array}{lrr}
\text{Account}&\text{Debit}&\text{Credit}\\ \hline
\text{Feb · Inventory}&1{,}600&\\
\text{AP}&&1{,}600\\ \hline
\text{Feb · AP}&1{,}200&\\
\text{Bank}&&1{,}200\\ \hline
\text{Mar · AP}&400&\\
\text{Bank}&&400
\end{array}
$$

### Inferring purchases from cost of goods sold

The 100 bulbs on hand at the start of February cost CNY 10 each. The new bulbs cost CNY 16 each. Under the first-in, first-out method, the store calculates cost of goods sold (COGS) for the 120 bulbs sold using the cost of all 100 older bulbs and 20 of the new ones. The remaining 80 are valued at CNY 16 each.

Suppose only purchases and sales affect inventory. Adding ending inventory to COGS gives the cost of both shipments. Subtracting opening inventory leaves just February’s purchases. We can combine the two inventory balances into a single figure, the change in inventory ($\Delta\text{Inventory}$). All amounts are in yuan.

$$
\begin{aligned}
\text{COGS}&=100\times10+20\times16\\
&=1{,}320,\\
\Delta\text{Inventory}&=80\times16-1{,}000=280,\\
\text{Purchases}&=1{,}320+280=1{,}600.
\end{aligned}
$$

Inventory rose by CNY 280 in February, while accounts payable rose by CNY 400. Inventory adds to [[working-capital|operating working capital]] and payables reduce it. Together these changes reduced operating working capital by CNY 120, exactly the amount by which cost of goods sold exceeded payments to the supplier.

### The cost of forgoing a discount

On a separate CNY 100 invoice, `2/10, net 30` offers a 2% discount for payment within 10 days. Otherwise the full amount is due within 30 days.

The buyer can pay CNY 98 on day 10 or CNY 100 on day 30. Waiting gives the buyer the use of CNY 98 for 20 extra days at a cost of CNY 2. If interest and fees on a 20-day loan of CNY 98 total less than CNY 2, borrowing to take the discount costs less.

The implied rate for those 20 days is $2/98$. Compounding at that rate every 20 days over a 365-day year gives an effective annual rate of

$$
\left(1+\frac{2}{98}\right)^{365/20}-1\approx44.6\%.
$$

### When payables exceed inventory

If the hardware store sold the remaining 80 bulbs before settling the bill, it would have no inventory of that type of bulb and would still owe the supplier CNY 400.

AutoZone (`AZO`) reported accounts payable equal to 114.2% of inventory at the end of fiscal 2025. In its annual report, management discussed extended terms negotiated with suppliers. The ratio compares two closing balances. It does not tell us how much was past due.

### What the buyer owes after the supplier has been paid

Reverse factoring is one common form of supplier finance. A supplier can receive early payment from a financial institution. The buyer then pays the institution on the agreed date.

According to Note F to AutoZone’s fiscal 2025 financial statements, suppliers decide whether to seek financing. Their choice leaves both the amount `AZO` owes and the due date unchanged. At year-end, `AZO` reported about USD 5.4 billion in accounts payable and USD 264.9 million in other long-term liabilities for these programs. Those figures cover amounts `AZO` had confirmed to financial institutions but had yet to pay. They do not show which invoices the financial institutions had already paid.

Under US accounting standards, ASC 405-50 requires buyers to disclose the outstanding confirmed amount, its location on the balance sheet and the changes in that amount over the year.

For companies reporting under IFRS Accounting Standards, paragraph 44H of IAS 7 requires an additional breakdown in the annual financial statements. For invoices that finance providers have already paid, the buyer discloses the carrying amounts of the corresponding liabilities and the balance sheet line items that include them. These amounts may differ from what suppliers received after fees. The buyer also reports the ranges of payment due dates for liabilities within the arrangement and comparable payables outside it.

In a valuation, an analyst may judge that a particular obligation amounts to borrowing and include it in [[net-debt|net debt]]. In that case, the analyst should exclude it from operating liabilities when calculating operating working capital to avoid double counting.
