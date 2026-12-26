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
locators = [{ locator = "Paragraphs 22, 27, 31, 35–38, 46, 73, 106, 108 and B83–B85" }]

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

一家香港贸易公司以 45 万港元卖出一批硬件。1 月 18 日交货时，客户验收并取得了这批货的控制权。按约定，客户当天汇来 20 万港元，余款在 30 天后付清。

公司确认销售收入时，既要记下已存入银行的款项，也要记下客户还欠多少钱。把银行存款和应收账款分列在同一笔**会计分录**的借方，就能看出这笔收入中有多少已经收现。

## 定义

**会计分录**（journal entry）是按[[double-entry-bookkeeping|借贷记账法]]列明一项业务应借、应贷的会计科目及相应金额的记录。会计人员根据审核过的[[source-document|原始凭证]]或计算资料，从[[chart-of-accounts|会计科目表]]选取科目。分录通常还列有日期、摘要和凭证编号。

把各行借方金额记为 $\mathrm{Dr}_i$，各行贷方金额记为 $\mathrm{Cr}_j$。每笔分录均须满足

$$
\sum_i\mathrm{Dr}_i=\sum_j\mathrm{Cr}_j.
$$

只涉及一个借方科目和一个贷方科目的是**简单分录**。借方或贷方涉及多个科目的是**复合分录**。

## 例子

**部分赊销.** 上例中，公司按香港财务报告准则编报，采用永续盘存制。以下分录的金额均以万港元计，忽略税费。

交货当天，公司已取得无条件收取余款的权利，只需等到付款日。因此，确认销售收入时，尚未收回的款项记入应收账款。

$$
\begin{array}{lrr}
\text{科目}&\text{借方}&\text{贷方}\\
\hline
\text{银行存款}&20&\\
\text{应收账款}&25&\\
\text{销售收入}&&45
\end{array}
$$

这批硬件的账面价值为 21 万港元。既然公司已确认销售收入，就要在同一天把这笔成本从存货转入销售成本。

$$
\begin{array}{lrr}
\text{科目}&\text{借方}&\text{贷方}\\
\hline
\text{销售成本}&21&\\
\text{库存商品}&&21
\end{array}
$$

第一笔是复合分录，第二笔是简单分录。两笔合计，借贷双方的发生额各为 66 万港元。这笔销售带来的毛利是 24 万港元，当天收到的现金却只有 20 万港元。余款到账时，公司只需借记银行存款、贷记应收账款，销售收入已经在交货时确认了。

**预收服务费.** 这家公司还为另一名客户提供咨询服务。1 月 12 日，客户预付 16 万港元。首阶段交付一份咨询报告，客户可以单独使用，后续服务也能与它明确区分。公司把交付报告作为单项履约义务，分摊给这项义务的合同价款恰好也是 16 万港元。

客户要拿到整份报告才能受益，在编写过程中也不控制初稿。按合同约定，即使公司没有违约，只要客户中途解约，公司就得全额退款，无权就已完成的工作收取报酬。因此，公司要在报告的控制权转给客户时一次确认收入。

本例中，公司无法在客户验收前客观判定报告是否符合约定。直到 1 月 24 日客户验收，公司才能确定客户已取得报告的控制权。

$$
\begin{array}{clrr}
\text{日期}&\text{科目}&\text{借方}&\text{贷方}\\
\hline
1/12&\text{银行存款}&16&\\
&\text{合同负债}&&16\\
\hline
1/24&\text{合同负债}&16&\\
&\text{服务收入}&&16
\end{array}
$$

验收当天，公司结清了与这份报告有关的合同负债。即使当天没有新款到账，也应确认这部分收入。后续服务另按履约情况确认。

## 性质

**调整与结账.** 月末发现当月设备折旧尚未入账，就要编制调整分录，补记折旧。等到年度收入和费用都已入账，公司可用结账分录将这些科目的余额转入“本年利润”，下一年再从零开始归集收入和费用。

**重复入账.** 假设当月公司将一张尚未付款的办公费账单记了两次，每笔都是借记办公费、贷记应付账款各 4 万港元。两笔分录各自平衡，费用和负债却都多了 4 万港元。核实只有一张账单后，公司可在当月借记应付账款、贷记办公费，冲回多记的一笔，保留原记录和更正依据。

**会计分录测试.** 审计师检查分录时还要考虑管理层凌驾于内部控制之上的风险。例如，若有人直接调高合并报表草稿上的收入，单查总账分录就会漏掉这项调整。

按美国公众公司会计监督委员会（PCAOB）的审计准则，审计师要了解企业怎样编制财务报表，识别分录和其他调整的来源。使用企业提供的分录清单时，要测试清单的准确性和完整性，或测试相关控制。审计师还要结合舞弊风险和控制情况，选出分录和其他调整，核查入账依据。例如，期末由平时无须记账的人员录入的分录，就值得查明缘由。

## 关联

按凭证编号可以查到分录所依据的交易记录。要知道同一客户还有多少欠款，可以查这笔分录[[posting|过账]]后的应收账款明细账，再把各客户的余额合计与[[general-ledger|总账]]核对。

# journal entry

A Hong Kong trading company sells hardware for HKD 450,000. On 18 January the customer accepts delivery and takes control of the goods. It pays HKD 200,000 by bank transfer that day and agrees to pay the balance in 30 days.

The seller needs to record both the money in the bank and the amount the customer still owes. Two debit lines in a single **journal entry** show how much of the sale the company has collected.

## Definition

A **journal entry** records a transaction or adjustment by specifying the accounts to debit and credit and the amount for each. Accountants use [[source-document|supporting documents]] or calculations to select accounts from the [[chart-of-accounts|chart of accounts]]. An entry generally includes the date, a description and a reference number.

Let $\mathrm{Dr}_i$ and $\mathrm{Cr}_j$ denote the individual debit and credit amounts. In [[double-entry-bookkeeping|double-entry bookkeeping]], each entry satisfies

$$
\sum_i\mathrm{Dr}_i=\sum_j\mathrm{Cr}_j.
$$

A **simple entry** debits one account and credits one account. A **compound entry** involves more than one account on either side or on both sides.

## Examples

**A sale partly on credit.** The company reports under Hong Kong Financial Reporting Standards and uses a perpetual inventory system. Amounts in the entries are in units of HKD 10,000. Ignore taxes.

Once the customer accepts delivery, the seller has an unconditional right to the balance. It need only wait for payment to fall due, so it records the unpaid amount as a receivable.

$$
\small\begin{array}{lrr}
\text{Account}&\text{Debit}&\text{Credit}\\
\hline
\text{Bank}&20&\\
\text{Trade receivables}&25&\\
\text{Sales revenue}&&45
\end{array}
$$

The goods have a carrying amount of HKD 210,000. The seller transfers that amount from inventory to cost of sales on the same day.

$$
\small\begin{array}{lrr}
\text{Account}&\text{Debit}&\text{Credit}\\
\hline
\text{Cost of sales}&21&\\
\text{Inventory}&&21
\end{array}
$$

The first entry is compound and the second is simple. Together they total HKD 660,000 on each side. The sale generates gross profit of HKD 240,000 and a cash receipt of HKD 200,000 that day. When it collects the balance, the seller debits the bank account and credits trade receivables. It has already recognized the revenue.

**An advance for services.** Another customer pays HKD 160,000 on 12 January under a consulting contract. The first deliverable is a report the customer can use on its own. The promise to deliver the report is distinct from the subsequent services, so the company treats it as a separate performance obligation. The amount of the transaction price allocated to that obligation happens to equal the advance.

The customer benefits only from the completed report and does not control the draft. If the customer cancels for convenience before delivery, the company must refund the advance in full and has no enforceable right to payment for work completed to date. Revenue is therefore recognized at the point when the customer obtains control.

Here the company cannot objectively determine whether the report meets the specifications until the customer accepts it. Acceptance on 24 January establishes that control has passed.

$$
\small\begin{array}{clrr}
\text{Jan}&\text{Account}&\text{Debit}&\text{Credit}\\
\hline
12&\text{Bank}&16&\\
&\text{Contract liability}&&16\\
\hline
24&\text{Contract liability}&16&\\
&\text{Service revenue}&&16
\end{array}
$$

The liability for the report is now settled. The company recognizes revenue on 24 January without receiving any more cash. It will account for the remaining services as it performs them.

## Properties

**Adjusting and closing entries.** If the company has yet to record the month's depreciation on equipment, it makes an adjusting entry to recognize the expense. At year-end it can use closing entries to transfer revenue and expense balances to an income summary account. Revenue and expense accounts then start the new year at zero.

**A duplicate entry.** Suppose the company records an unpaid office bill twice in the same month. Each entry debits office expenses and credits accounts payable for HKD 40,000. Both entries balance, yet expenses and liabilities are each overstated by HKD 40,000. After confirming the duplication, the company can reverse one entry that month by debiting accounts payable and crediting office expenses. It retains the original records and documents the correction.

**Journal entry testing.** Auditors consider the risk of management override of controls. For example, if someone increases revenue directly on a draft of the consolidated statements, a review confined to general ledger entries will miss that adjustment.

Under the standards of the US Public Company Accounting Oversight Board (PCAOB), auditors need to understand the financial reporting process and identify sources of journal entries and other adjustments. When using a list supplied by the company, they test its accuracy and completeness or the relevant controls. They also use their assessment of fraud risk and controls to select entries and adjustments and examine the supporting evidence. A period-end entry made by someone who seldom records transactions might merit investigation.

## Connections

The reference number leads back to the records supporting an entry. To check what the customer still owes after [[posting|posting]], look up the customer in the receivables subledger. Reconcile the sum of all customer balances to the [[general-ledger|general ledger]].
