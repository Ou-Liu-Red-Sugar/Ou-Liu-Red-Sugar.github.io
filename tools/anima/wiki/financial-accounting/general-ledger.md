+++
order = 21
catalog_order = 580
related = ["subsidiary-ledger", "chart-of-accounts", "posting", "trial-balance", "three-statement-linkage"]
aliases = ["总账", "GL"]
passages = [
  { url = "/zh/accounting/source-documents-ledgers-trial-balance/#ac-03-posting-chain", order = 336 },
]

[[sources]]
collection = "accounting"
url = "/zh/accounting/source-documents-ledgers-trial-balance/"
zh = "AC-03 · 原始凭证到试算平衡"
en = "AC-03 · From Source Documents to the Trial Balance"

[[references]]
author = "OpenStax"
title = "Principles of Accounting, Volume 1: Financial Accounting"
url = "https://openstax.org/books/principles-financial-accounting/pages/3-5-use-journal-entries-to-record-transactions-and-post-to-t-accounts"
lang = "en"
locators = [{ locator = "Section 3.5, Posting to the General Ledger" }]

[[references]]
author = "OpenStax"
title = "Principles of Accounting, Volume 1: Financial Accounting"
url = "https://openstax.org/books/principles-financial-accounting/pages/7-2-describe-and-explain-the-purpose-of-special-journals-and-their-importance-to-stakeholders"
lang = "en"
locators = [{ locator = "Section 7.2, accounts receivable control total and subsidiary ledger" }]

[[references]]
author = "Hong Kong Institute of Certified Public Accountants"
title = "HKFRS 15 Revenue from Contracts with Customers"
url = "https://www.hkicpa.org.hk/ebook/HKSA_Members_Handbook_Master/volumeII/hkfrs15.pdf"
lang = "en"
locators = [
  { locator = "31–38 · Timing of revenue recognition", page = 15 },
  { locator = "46 · Amount of revenue", page = 18 },
  { locator = "55 · Refund liabilities", page = 19 },
  { locator = "105–106 · Contract liabilities", page = 27 },
  { locator = "108 · Receivables", page = 28 },
  { locator = "Compare IFRS 15 Example 14, IE69–IE72 · Enforceable right to payment", page = 236 },
  { locator = "IFRS 15 Example 38, Case A, IE198 · Cancellable contract and advance payment", page = 256 },
]

[[references]]
author = "IFRS Community"
title = "Contract Assets and Contract Liabilities (IFRS 15)"
url = "https://ifrscommunity.com/knowledge-base/ifrs-15-contract-assets-and-contract-liabilities/"
lang = "en"
locators = [{ locator = "Contract liability and trade receivable, 21 June 2025" }]
+++

# 总分类账

12 月，一家香港顾问公司收到客户预付的 40 万港元。翻开公司的**总分类账**，在银行存款账户的借方和[[deferred-revenue|合同负债]]账户的贷方，都能找到这笔款。

## 定义

**从总账查到合同.**

**总分类账**（简称**总账**，general ledger，GL）是按总分类科目设置账户、分类登记经济业务的账簿。公司根据[[chart-of-accounts|会计科目表]]开设账户，每个账户分别列出期初余额、本期借贷发生额和期末余额。

从 12 月这笔预收款的[[journal-entry|分录]]可以看出，钱已经到账，公司还欠客户一项服务。要知道公司答应做什么、总共能收多少钱，还得查合同。

客户委托顾问公司出具一份报告，咨询费共 120 万港元。预付的 40 万港元抵扣总价，余款在交付报告时到期。公司预计会按约交付，无须退款。

## 例子

**三个月的借贷发生额.**

次年 1 月，顾问公司交付了报告。客户随即取得报告的控制权，顾问公司据此[[revenue-recognition|确认收入]] 120 万港元。客户到 2 月才付清余款。

下表只列这份合同的收款和收入确认记录，金额以万港元计。表中的 0 表示该账户当月没有与这两项业务有关的借贷发生额。

$$
\begin{array}{lccc}
 &\text{12 月}&\text{1 月}&\text{2 月}\\ \hline
\text{银行存款}&\text{借}\,40&0&\text{借}\,80\\
\text{合同负债}&\text{贷}\,40&\text{借}\,40&0\\
\text{应收账款}&0&\text{借}\,80&\text{贷}\,80\\
\text{服务收入}&0&\text{贷}\,120&0
\end{array}
$$

1 月这一列有两笔借方发生额，分别对应咨询费的两个部分。报告交付后，公司已经履行了承诺，预收的部分就从合同负债转入服务收入。余款也在当天到期，公司有了无条件收款权，于是把这部分款项记入[[accounts-receivable|应收账款]]。

## 性质

**应收账款的两个零余额.**

沿着应收账款这一行看，12 月没有发生额，2 月有一笔贷方发生额。可这份合同在这两个月末的应收账款余额都是零。12 月末，公司还没交付报告，尚无权要求客户支付余款。到了 2 月，客户付清余款，这笔收款正好冲销了 1 月确认的应收账款。

## 关联

**1 月的收入和收款.**

假设顾问公司按月编表。1 月的[[income-statement|利润表]]列入了这份合同的全部服务收入，相关收款却分列在 12 月和 2 月的[[cash-flow-statement|现金流量表]]里。

做[[three-statement-linkage|三表勾稽]]时，可以从总账查这份合同对[[balance-sheet|资产负债表]]上两项余额的影响。合同负债减少的部分，钱在上月就已经收了。应收账款增加的部分，到月末还没收到。顾问公司 1 月从这份合同收到的咨询费为

$$
120-40-80=0\quad\text{（万港元）}.
$$

## 补充

### 可退的预付款与合同负债

假设客户有权在交付前自行解约，届时公司须退还全部预付款。公司预计能按约履行合同，因而把收到的 40 万港元记为合同负债。按《香港财务报告准则》第 15 号第 55 段和第 106 段，如果预计会退回部分价款，公司应把预计退还的金额确认为退款负债。

### 交付时确认收入的条件

《香港财务报告准则》第 15 号第 35 段列出了三种在一段时间内确认收入的情形。假设客户拿到完整报告才能受益，在编写过程中也不控制初稿，前两种情形就都不适用。

再看第三种情形。假设这份报告专为该客户撰写，顾问公司无法把它另作他用。这时还要看公司是否有权就已完成的工作收取报酬。本例中，客户可以在顾问公司没有违约的情况下自行解约。按合同和适用法律，顾问公司此时无权就已完成的工作收取报酬。

三种情形都不适用，顾问公司就要等到客户取得报告的控制权时才确认收入。交付报告是合同中唯一的履约义务，届时就应确认全部咨询费。

准则随附的例 14 对解约作了不同的约定。客户若自行解约，顾问公司有权收回已发生的成本，另加相当于成本 15% 的合理利润。公司既有这项收款权，报告又没有其他用途，因而应按履约进度确认收入。

### 从发生额算到期末余额

要由当月发生额算出月末余额，还得知道月初余额。为了把借方余额和贷方余额写在同一式子里，约定借方余额为正，贷方余额为负。设期初和期末余额分别为 $B_0$ 和 $B_1$，本期借、贷方发生额分别为 $D$ 和 $C$，则

$$
B_1=B_0+D-C.
$$

以这份合同为例，12 月末合同负债的贷方余额结转到 1 月初，按上述约定取负号。交付报告时的借方发生额正好冲销了这笔负债，1 月末余额为

$$
-40+40-0=0\quad\text{（万港元）}.
$$

把同一时点各总账账户的余额按借贷方向列在一起，就可以编制[[trial-balance|余额试算平衡表]]。

### 应收账款总额和客户明细

如果多名客户都欠公司款项，应收账款总账账户显示的是欠款总额。要查其中某个客户还欠多少，可以看应收账款[[subsidiary-ledger|明细账]]。把截至同一日的业务全部[[posting|过账]]后，各客户的明细账户余额之和应与总账账户余额相符。这里的应收账款总账账户起着控制账户（control account，也称统驭账户）的作用。

# general ledger

In December a Hong Kong consultancy receives an advance of HKD 400,000 from a customer. The company’s **general ledger** shows the same amount twice, as a debit to the bank account and a credit to [[deferred-revenue|contract liabilities]].

## Definition

**From the ledger to the contract.**

The **general ledger** (GL) is the set of accounts in which a business records transactions by category. The business sets up its accounts using its [[chart-of-accounts|chart of accounts]]. Each account shows an opening balance, debit and credit activity for the period, and a closing balance.

The December [[journal-entry|entry]] for the advance tells us that the company has received payment and still owes the customer a service. To find the full fee and the due date for the balance, we need the contract.

The customer commissions a single report for HKD 1.2 million. The HKD 400,000 advance counts towards the fee, with the balance due on delivery. The consultancy expects to deliver the report and anticipates no refund.

## Examples

**Three months of activity.**

The consultancy delivers the report in January. The customer obtains control on delivery, and the consultancy [[revenue-recognition|recognises revenue]] for the full fee that day. The customer pays the outstanding balance in February.

The table shows only the entries for receipts and revenue on this contract, in HKD thousands. A zero indicates no debit or credit to that account for this contract that month.

$$
\small\begin{array}{lccc}
 &\text{Dec}&\text{Jan}&\text{Feb}\\ \hline
\text{Bank}&\text{Dr}\,400&0&\text{Dr}\,800\\
\text{Contract liability}&\text{Cr}\,400&\text{Dr}\,400&0\\
\text{Receivables}&0&\text{Dr}\,800&\text{Cr}\,800\\
\text{Revenue}&0&\text{Cr}\,1{,}200&0
\end{array}
$$

The two debits in the January column account for the full fee. Delivery fulfils the consultancy’s promise, so the advance moves from contract liabilities to service revenue. The rest of the fee is now due unconditionally. The consultancy records that amount as a [[accounts-receivable|receivable]].

## Properties

**Two zero balances.**

The receivables row shows no activity in December and a credit in February. Yet the receivable on this contract is zero at both month-ends. In December the consultancy still has to deliver the report before it can demand the balance. In February the customer pays in full, and the credit clears the receivable recorded in January.

## Connections

**January revenue and cash receipts.**

Suppose the consultancy prepares monthly statements. The full fee appears in the January [[income-statement|income statement]], but the cash receipts appear in the [[cash-flow-statement|cash flow statements]] for December and February.

To [[three-statement-linkage|reconcile January revenue to cash receipts]], use the ledger to isolate the changes in two [[balance-sheet|balance sheet]] accounts attributable to this contract. The fall in contract liabilities represents cash collected in December. The increase in receivables represents the amount still to be collected at the end of January. January receipts from this contract, in HKD thousands, are

$$
1{,}200-400-800=0.
$$

## Supplements

### A refundable advance and a contract liability

Suppose the customer can cancel before delivery and recover the entire advance. The consultancy expects to fulfil the contract and keeps the HKD 400,000 as a contract liability until delivery. If it expected to refund part of the price, it would recognise a refund liability for the amount it expected to return. See Hong Kong Financial Reporting Standard 15 (HKFRS 15), paragraphs 55 and 106.

### Why revenue is recognised on delivery

Paragraph 35 of Hong Kong Financial Reporting Standard 15 sets out three tests for recognising revenue over time. The customer benefits only from the finished report and does not control the work in progress. That rules out the first two tests.

Under the third test, the report has no alternative use to the consultancy because it is specific to this customer. To recognise revenue over time, the consultancy also needs an enforceable right to payment for work completed to date. Here the contract and applicable law give it no such right if the customer cancels for convenience before delivery.

With none of the three tests met, the consultancy recognises revenue when the customer obtains control of the report. Delivery is the only performance obligation, so the entire fee is recognised then.

Compare Example 14 accompanying the standard. On cancellation for convenience, the consultant is entitled to recover costs incurred plus a reasonable margin of 15% on those costs. With that right to payment and no alternative use for the work, the consultant recognises revenue over time.

### From activity to closing balance

To find the closing balance from the month's activity, we also need the opening balance. Treat debit balances as positive and credit balances as negative. For opening and closing balances $B_0$ and $B_1$, total debits $D$ and total credits $C$ for the period, we have

$$
B_1=B_0+D-C.
$$

For this contract, the December closing credit balance on the contract liability carries forward as a negative opening balance in January. The debit on delivery clears the liability. The January closing balance, in HKD thousands, is

$$
-400+400-0=0.
$$

A [[trial-balance|trial balance]] lists the debit and credit balances of the general ledger accounts as of the same date.

### Receivables and individual customer accounts

If several customers owe the company money, the trade receivables account in the general ledger shows the total due. Individual customer balances appear in the corresponding [[subsidiary-ledger|subledger]]. Once all transactions through the same date have been [[posting|posted]], those balances should add up to the general ledger balance. The general ledger account used to check that total is called a control account.
