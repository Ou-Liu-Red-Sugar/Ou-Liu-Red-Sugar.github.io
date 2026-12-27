+++
order = 18
catalog_order = 577
related = ["double-entry-bookkeeping", "source-document", "posting", "chart-of-accounts", "trial-balance"]
aliases = ["记账分录"]
passages = [
  { url = "/zh/accounting/double-entry-debits-credits-coa/#ac-02-journal-and-booklet", order = 330 },
]

[[sources]]
collection = "accounting"
url = "/zh/accounting/double-entry-debits-credits-coa/"
zh = "会计学原理：复式记账的守恒结构"
en = "Accounting: Conservation Structure of Double-Entry"

[[references]]
author = "OpenStax"
title = "Principles of Accounting, Volume 1: Financial Accounting"
url = "https://openstax.org/books/principles-financial-accounting/pages/3-5-use-journal-entries-to-record-transactions-and-post-to-t-accounts"
lang = "en"
locators = [{ locator = "Section 3.5, simple and compound entries" }]

[[references]]
author = "Hong Kong Institute of Certified Public Accountants"
title = "HKFRS 15, Revenue from Contracts with Customers"
url = "https://www.hkicpa.org.hk/ebook/HKSA_Members_Handbook_Master/volumeII/hkfrs15.pdf"
lang = "en"
locators = [
  { locator = "9–12 · Contract criteria and enforceable rights", page = 10 },
  { locator = "22–27 · Identifying distinct promises", page = 13 },
  { locator = "31, 35–38 · Transfer of control over time or at a point in time", page = 15 },
  { locator = "46 · Amount of revenue", page = 18 },
  { locator = "55 · Refund liabilities", page = 19 },
  { locator = "73–74 · Allocating the transaction price", page = 22 },
  { locator = "106 · Contract liabilities", page = 27 },
  { locator = "108 · Receivables", page = 28 },
  { locator = "B83–B85 · Customer acceptance", page = 48 },
]

[[references]]
author = "Hong Kong Institute of Certified Public Accountants"
title = "HKAS 2, Inventories"
url = "https://www.hkicpa.org.hk/ebook/HKSA_Members_Handbook_Master/volumeII/hkas02.pdf"
lang = "en"
locators = [{ locator = "Paragraph 34, expense on sale", page = 13 }]

[[references]]
author = "IFRS Community"
title = "Performance Obligations (IFRS 15)"
url = "https://ifrscommunity.com/knowledge-base/ifrs-15-performance-obligations-and-timing-of-revenue-recognition/"
lang = "en"
locators = [{ locator = "Acceptance of the asset by a customer" }]

[[references]]
author = "OpenStax"
title = "Principles of Accounting, Volume 1: Financial Accounting"
url = "https://openstax.org/books/principles-financial-accounting/pages/5-summary"
lang = "en"
locators = [{ locator = "Chapter 5, summary of closing entries" }]

[[references]]
author = "Public Company Accounting Oversight Board"
title = "AS 2401, Consideration of Fraud in a Financial Statement Audit"
url = "https://pcaobus.org/oversight/standards/auditing-standards/details/AS2401"
lang = "en"
locators = [{ locator = "Paragraphs .58–.62, journal entries and other adjustments" }]

[[references]]
author = "Public Company Accounting Oversight Board"
title = "AS 1105, Audit Evidence"
url = "https://pcaobus.org/oversight/standards/auditing-standards/details/AS1105"
lang = "en"
locators = [{ locator = "Paragraph .10, information produced by the company" }]

[[references]]
author = "PCAOB staff"
title = "Audit Focus: Journal Entries"
url = "https://pcaobus.org/resources/staff-publications/audit-focus/audit-focus-journal-entries"
lang = "en"
locators = [{ locator = "Completeness of the Population" }]
+++

# 会计分录

1 月 18 日，香港一家贸易公司交付了售价 45 万港元的硬件。客户当天验收，汇来 20 万港元，约定 30 天后付清余款。怎样用一笔分录把销售额、已收款和未收款都记清楚？

## 定义

**一笔销售，三个科目.**

客户验收时取得了这批货的控制权，整笔销售都满足了[[revenue-recognition|收入确认]]条件。对于尚未到账的 25 万港元，公司已有无条件收款权，只需等到约定的付款日，所以把这笔余款记入[[accounts-receivable|应收账款]]。

这家公司按香港财务报告准则编报。下面是 1 月 18 日记录销售收入的**会计分录**。以下金额以万港元计，略去税费和信用减值的影响。

$$
\begin{array}{lrr}
\text{科目}&\text{借方}&\text{贷方}\\
\hline
\text{银行存款}&20&\\
\text{应收账款}&25&\\
\text{销售收入}&&45
\end{array}
$$

会计分录按[[double-entry-bookkeeping|借贷记账法]]列出一项交易或调整应借记、贷记的科目及金额，每笔分录的借贷合计必须相等。会计根据审核过的[[source-document|原始凭证]]或计算资料，从[[chart-of-accounts|会计科目表]]中选取科目。分录通常还列有日期、摘要和凭证编号。

## 例子

**已售硬件的成本.**

第一笔分录记清了货款的去向，账上却还留着已经售出的硬件。公司采用永续盘存制，每次发货都要在账上登记。会计从[[inventory|存货]]明细账查到这批硬件的账面价值为 21 万港元。交货当天，还要把这笔金额转入[[cost-of-goods-sold|销售成本]]。

$$
\begin{array}{lrr}
\text{科目}&\text{借方}&\text{贷方}\\
\hline
\text{销售成本}&21&\\
\text{库存商品}&&21
\end{array}
$$

要查当天收了多少钱，看第一笔分录的“银行存款”。要算这笔销售的毛利，就得从两笔分录中各找出一行影响损益的金额。

$$
\text{毛利}=45-21=24\,\text{（万港元）}.
$$

## 性质

**客户先付了服务费.**

同一个月，另一家客户向公司订购了一份咨询报告，拿到报告前就付了钱。这笔钱也进了银行，贷方还记收入吗？

1 月 12 日，客户按合同预付 16 万港元。公司承诺先交报告，再提供后续服务。后续服务费在服务完成后才到期。收款时公司尚未履约，预计会按约提供服务，无须退款，于是先确认[[deferred-revenue|合同负债]]。

1 月 24 日，客户验收了报告，取得了报告的控制权。公司当天没有再收到钱，却要确认分摊给这份报告的收入，金额恰好也是 16 万港元。

$$
\begin{array}{clrr}
\text{1 月}&\text{科目}&\text{借方}&\text{贷方}\\
\hline
12\text{ 日}&\text{银行存款}&16&\\
&\text{合同负债}&&16\\
\hline
24\text{ 日}&\text{合同负债}&16&\\
&\text{服务收入}&&16
\end{array}
$$

验收后，这笔合同负债的余额已经归零，公司却仍有义务提供后续服务。这部分价款尚未到期，客户也没有预付。公司要在提供后续服务时确认相应的收入。

## 关联

**借贷平衡后还要查什么.**

上面几笔分录都做到了借贷平衡。即使月末[[trial-balance|试算平衡表]]的借贷合计也相等，能据此断定每笔业务都只记了一次吗？

假如会计把同一笔尚未支付的办公费记了两次，每次都借记办公费、贷记[[accounts-payable|应付账款]]各 4 万港元，两笔分录各自平衡，费用和负债却都多记了 4 万港元。会计把两笔分录追查到同一张账单，就能查出这笔费用记重了。

核实 1 月 18 日的销售收入，也可以从凭证查起。会计按凭证编号找出合同、交货记录和客户验收单，核对交货日期和价款。至于这家客户现在还欠多少钱，则要看分录[[posting|过账]]后的应收账款[[subsidiary-ledger|明细账]]。按客户汇总的余额应与[[general-ledger|总账]]中的应收账款余额相符。

## 补充

### 简单分录和复合分录

一笔分录只借记一个科目、贷记一个科目，叫作**简单分录**。借方或贷方涉及多个科目，就叫作**复合分录**。这笔销售既增加了银行存款，又增加了应收账款，所以记录收入时用的是复合分录。

### 为什么借贷两边各有 66 万港元

记录收入的第一笔分录和结转成本的第二笔分录各自平衡。把 1 月 18 日这两笔分录的借贷发生额分别加总，结果如下，单位为万港元。

$$
\begin{aligned}
\text{借方合计}&=20+25+21=66,\\
\text{贷方合计}&=45+21=66.
\end{aligned}
$$

两边的合计数都包含结转的存货成本。货物交付时并没有为这笔成本再付一次钱。

### 余款到账时怎样记

客户付清余款时，公司借记银行存款、贷记应收账款各 25 万港元。一项资产换成了另一项资产，这次收款不再增加收入。

### 为什么分给报告的也是 16 万港元

客户能单独使用报告，交付报告的承诺也能与后续服务明确区分，因此交付报告构成单项履约义务。

假设合同总价为 24 万港元，报告和后续服务的单独售价分别为 20 万和 10 万港元。公司按单独售价的相对比例分摊合同价款，金额以万港元计。

$$
\text{报告收入}=24\times\frac{20}{20+10}=16.
$$

即使双方只把首期预付款改为 12 万港元，合同总价、单独售价和其他条件都不变，分给报告的仍是 16 万港元。

### 验收前能否按进度确认

客户要拿到完整报告才能受益，编写期间也不控制初稿。按合同和适用法律，即使公司没有违约，客户也可以在交付前解约。公司届时须退还全部预付款，无权就已完成的工作收取报酬。因此，公司不能按编写进度确认收入。

公司又无法在验收前客观判定报告是否符合约定，直到客户在 1 月 24 日验收，才能确定控制权已经转移。如果验收只是例行手续，确认收入的日期就要看客户实际取得控制权的时间。

### 可退款的预付款

本例中，咨询合同已符合《香港财务报告准则第 15 号》第 9 段的合同条件，公司有义务提供服务。合同允许客户解约退款，但公司预计不会退款。若公司预计要退还部分价款，则应按预计退还的金额确认退款负债。

### 重复的分录怎样更正

核对账单和凭证，确认是重复入账后，公司可以在当月借记应付账款、贷记办公费，冲回多记的一笔，并保留原记录和更正依据。

### 调整分录与结账分录

月末发现办公设备当月的[[depreciation-amortization|折旧]]尚未入账，会计就要编制调整分录，补记折旧费用。等到全年的收入和费用都已入账，会计可以用结账分录将收入、费用账户的余额转入“本年利润”。下一年，这些收入和费用账户再从零开始归集。

### 审计师为什么还要查报表草稿

假如管理层绕过审批，直接调高合并报表草稿上的收入，审计师只查总账分录就会漏掉这项调整。

在适用美国公众公司会计监督委员会（PCAOB）准则的审计中，审计师要考虑管理层凌驾于内部控制之上的风险。因此，审计师要了解企业怎样编制报表，查明手工分录、自动生成的分录和直接在报表上做的调整分别从哪里来，受哪些控制。

使用企业提供的分录清单作为审计证据时，审计师要测试清单的准确性和完整性，或测试相关控制。审计师还要判断清单是否足够精确、详细。例如，要找出平时不记账的人员在期末录入的分录，光有科目和金额还不够，还得知道谁在什么时候录入。审计师再结合舞弊风险和控制情况，选取分录和其他调整，核查相应依据。

# journal entry

On 18 January a Hong Kong trading company delivers hardware priced at HKD 450,000. The customer accepts the goods, pays HKD 200,000 and agrees to pay the rest in 30 days. How can one entry show the sale, the cash received and the amount still due?

## Definition

**One sale, three accounts.**

The customer takes control on acceptance, so the seller can [[revenue-recognition|recognize revenue]] for the full sale. The cash goes into the bank. The seller already has an unconditional right to the remaining HKD 250,000 and need only wait for the due date. It records this amount as [[accounts-receivable|trade receivables]].

Here is the **journal entry** for the sale on 18 January. The company reports under Hong Kong Financial Reporting Standards. Amounts are in thousands of Hong Kong dollars. Ignore taxes and credit losses.

$$
\small\begin{array}{lrr}
\text{Account}&\text{Debit}&\text{Credit}\\
\hline
\text{Bank}&200&\\
\text{Trade receivables}&250&\\
\text{Sales revenue}&&450
\end{array}
$$

A journal entry lists the accounts to debit and credit for a transaction or adjustment and the amount for each. In [[double-entry-bookkeeping|double-entry bookkeeping]], the debits and credits must balance within each entry. Accountants use [[source-document|supporting documents]] or calculations to select accounts from the [[chart-of-accounts|chart of accounts]]. An entry usually includes the date, a description and a reference number.

## Examples

**The cost of the hardware sold.**

The first entry records the sale but leaves the goods in [[inventory|inventory]]. The company’s perpetual inventory records show a carrying amount of HKD 210,000 for this shipment. On 18 January the company transfers that amount to [[cost-of-goods-sold|cost of sales]].

$$
\small\begin{array}{lrr}
\text{Account}&\text{Debit}&\text{Credit}\\
\hline
\text{Cost of sales}&210&\\
\text{Inventory}&&210
\end{array}
$$

The bank line in the first entry shows how much cash came in. To find gross profit, take the sales revenue from the first entry and cost of sales from the second. In thousands of Hong Kong dollars,

$$
\text{Gross profit}=450-210=240.
$$

## Properties

**An advance for services.**

The company also provides consulting services. A different customer pays before receiving a report. The company still debits the bank account, but should it credit revenue?

On 12 January this customer pays HKD 160,000 in advance for a consulting report and follow-up services. The balance of the fee falls due when the follow-up services are complete. The company expects to perform the contract in full and anticipates no refund. It has yet to do any of the work, so it credits a [[deferred-revenue|contract liability]].

The customer accepts the report and takes control of it on 24 January. No new payment comes in, but the company now recognizes the revenue allocated to the report. It happens to equal the HKD 160,000 advance.

$$
\small\begin{array}{clrr}
\text{Jan}&\text{Account}&\text{Debit}&\text{Credit}\\
\hline
12&\text{Bank}&160&\\
&\text{Contract liability}&&160\\
\hline
24&\text{Contract liability}&160&\\
&\text{Service revenue}&&160
\end{array}
$$

The contract liability is now zero, even though the company still owes the customer the follow-up services. The customer has not paid for them and the fee is not yet due. The company recognizes the remaining revenue as it performs those services.

## Connections

**What balanced entries can miss.**

Each of these entries balances. Even if the month-end [[trial-balance|trial balance]] also shows equal debits and credits, can we tell whether each transaction was recorded only once?

Suppose the company records the same unpaid office bill twice, each time debiting office expenses and crediting [[accounts-payable|accounts payable]] for HKD 40,000. Both entries balance but expenses and liabilities are each overstated by HKD 40,000. Tracing both entries back to the same invoice reveals the duplication.

To verify the sale on 18 January, use the reference number to trace the entry to the contract, delivery records and the customer's acceptance. To check what that customer still owes after [[posting|posting]], look up the customer's account in the receivables [[subsidiary-ledger|subledger]]. Reconcile the sum of all customer balances to the corresponding [[general-ledger|general ledger]] account.

## Supplements

### Simple and compound entries

A **simple entry** debits one account and credits one account. A **compound entry** involves multiple accounts on one side or both. The sale on 18 January increases both the bank balance and trade receivables, so the revenue entry is compound.

### Why each side totals HKD 660,000

The entry for the cost of the hardware is a simple entry. Adding its amounts to those for the sale gives these totals for 18 January, in thousands of Hong Kong dollars.

$$
\begin{aligned}
\text{Debits}&=200+250+210=660,\\
\text{Credits}&=450+210=660.
\end{aligned}
$$

Both totals include the cost transferred out of inventory. That transfer requires no further cash payment.

### Collecting the balance

When the customer pays the remaining HKD 250,000, the seller debits the bank account and credits trade receivables. One asset replaces another, with no additional revenue.

### Why the report accounts for HKD 160,000

The customer can use the report on its own. The promise to deliver it is separately identifiable from the promise to provide follow-up services, so the report is a distinct performance obligation.

Suppose the contract price is HKD 240,000 and the stand-alone selling prices of the report and follow-up services are HKD 200,000 and HKD 100,000. Allocating the price in proportion to those selling prices gives the following amount for the report, in thousands of Hong Kong dollars.

$$
240\times\frac{200}{200+100}=160.
$$

If the parties changed only the initial payment to HKD 120,000, the revenue allocated to the report would still be HKD 160,000.

### Revenue before acceptance

The customer benefits only from the completed report and does not control the draft as it is written. Under the contract and applicable law the customer can cancel for convenience before delivery. The company must then refund the advance in full and has no enforceable right to payment for work completed to date. It therefore cannot recognize revenue over time.

In this case the company cannot objectively determine whether the report meets the agreed specifications until the customer accepts it on 24 January. Only then can the company establish that control has passed. If acceptance were a formality, the timing would depend on when the customer actually obtained control.

### A refundable advance

This contract meets the criteria in paragraph 9 of Hong Kong Financial Reporting Standard 15. The company is obliged to provide the services. The customer could cancel and claim a refund, but the company expects to keep the full advance. If it expected to return part of the price, it would record a refund liability for that amount.

### Correcting a duplicate

Once the company checks the bill against the entries and confirms the duplication, it can reverse one entry that month by debiting accounts payable and crediting office expenses. It retains the original records and documents the correction.

### Adjustments and closing entries

If the company has yet to record the month's [[depreciation-amortization|depreciation]] on office equipment, it makes an adjusting entry for the expense. Once all revenue and expenses for the year are on the books, the company can use closing entries to transfer those balances to an income summary account. Revenue and expense accounts then start the new year at zero.

### Why auditors examine draft statements

Suppose management bypasses the approval process and increases revenue directly on a draft of the consolidated statements. A review confined to general ledger entries would miss the adjustment.

In audits under the standards of the US Public Company Accounting Oversight Board (PCAOB), auditors address the risk of management override of controls. They need to understand the reporting process, including where manual entries, automated entries and adjustments to draft statements originate and what controls apply.

When auditors use a company's list of entries as evidence, they test the list for accuracy and completeness or test the controls over those attributes. They also consider whether the information is precise and detailed enough for the audit. For example, amounts and account names alone would not identify period-end entries made by people who rarely post transactions. The auditors would need to know who recorded each entry and when. They use their assessment of fraud risk and controls to select entries and adjustments and examine the supporting evidence.
