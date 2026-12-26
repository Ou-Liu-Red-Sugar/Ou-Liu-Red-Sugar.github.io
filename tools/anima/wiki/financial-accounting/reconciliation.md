+++
order = 24
catalog_order = 583
related = ["subsidiary-ledger", "source-document", "general-ledger", "trial-balance", "cross-company-triangulation"]
keywords = ["账账核对", "账实核对", "账证核对", "银行存款余额调节表", "银行对账", "未达账项", "bank reconciliation"]
passages = [
  { url = "/zh/accounting/source-documents-ledgers-trial-balance/#ac-03-posting-chain", order = 338 },
]

[[sources]]
collection = "accounting"
url = "/zh/accounting/source-documents-ledgers-trial-balance/"
zh = "AC-03 · 原始凭证到试算平衡"
en = "AC-03 · From Source Documents to the Trial Balance"

[[references]]
author = "财政部"
title = "会计基础工作规范（2019 年修订）"
url = "https://tfs.mof.gov.cn/caizhengbuling/201903/t20190315_3193919.htm"
lang = "zh"
locators = [{ locator = "第六十二条，对账" }]

[[references]]
author = "财政部"
title = "会计基础考试大纲（2014 年）"
url = "https://www.mof.gov.cn/gp/xxgkml/hjs/201404/P020140421323840971505.pdf"
lang = "zh"
locators = [{ locator = "银行存款余额调节表的编制和作用，PDF 第 142–144 页", page = 142 }]

[[references]]
author = "OpenStax"
title = "Principles of Accounting, Volume 1: Financial Accounting"
url = "https://openstax.org/books/principles-financial-accounting/pages/8-6-define-the-purpose-of-a-bank-reconciliation-and-prepare-a-bank-reconciliation-and-its-associated-journal-entries"
lang = "en"
locators = [{ locator = "Section 8.6, Bank Reconciliation and Associated Journal Entries" }]

[[references]]
author = "Utah Office of the State Auditor"
title = "Bank Reconciliation"
url = "https://auditor.utah.gov/local-government/explanations-checklists-and-templates/bank-reconciliation/"
lang = "en"
locators = [{ locator = "Review of reconciliations and segregation of duties" }]

[[references]]
author = "Florida Gulf Coast University"
title = "Auditing Investments and Cash Balances"
url = "https://ruby.fgcu.edu/courses/cpacini/courses/acg5655/ch18notes.pdf"
lang = "en"
locators = [{ locator = "Chapter 18, bank transfer schedule", page = 2 }]

[[references]]
author = "IFRS Interpretations Committee"
title = "Demand Deposits with Restrictions on Use arising from a Contract with a Third Party"
url = "https://www.ifrs.org/content/dam/ifrs/supporting-implementation/agenda-decisions/2022/demand-deposits-with-restrictions-on-use-arising-from-a-contract-with-a-third-party-apr-2022.pdf"
lang = "en"
locators = [{ locator = "IAS 7 agenda decision, April 2022, fact pattern and cash classification" }]

[[references]]
author = "IFRS Community"
title = "Identifying Cash and Cash Equivalents (IAS 7)"
url = "https://ifrscommunity.com/knowledge-base/cash-and-cash-equivalents/"
lang = "en"
locators = [{ locator = "Restricted cash, 10 August 2026" }]

[[references]]
author = "财政部"
title = "企业会计准则第 33 号——合并财务报表"
url = "https://www.mof.gov.cn/gkml/caizhengwengao/wg2014/wg201405/201412/t20141217_1168564.htm"
lang = "zh"
locators = [{ locator = "第三十条第二项" }]
+++

# 对账

季末，银行对账单上有一笔手续费，公司的银行存款日记账里却找不到。反过来，公司昨天存入的一笔款项已经记在日记账上，对账单上还没有。

只看两个余额相差多少，分不清哪几笔要补记。把收付款逐笔核对，找出差异并查明原因，就是**对账**。

## 定义

**对账**（account reconciliation）是把同一日期或期间、同一范围的账簿记录与有关凭证、其他账簿或实际结存等逐项核对，查明差异的过程。

核对账簿记录和[[source-document|原始凭证]]、记账凭证，称为**账证核对**。把[[general-ledger|总账]]和所属[[subsidiary-ledger|明细账]]核对，属于**账账核对**。将银行存款日记账与银行对账单核对，或将账上存货数量与实盘数量核对，属于**账实核对**。

## 例子

**银行存款余额调节表.** 假设一家美国企业季末收到银行对账单。银行和企业记账的时间有先后。因这一时间差，截至季末只有一方入账的收付款称为**未达账项**。对每笔未达账项，先找到已经记账的一方，再在调节表里调整另一方的余额。金额单位为 M 美元。

$$
\begin{array}{lrr}
&\text{对账单}&\text{日记账}\\ \hline
\text{原余额}&89.2&84.0\\
\text{在途存款}&+3.5&\\
\text{未兑现支票}&-9.1&\\
\text{存款利息}&&+0.2\\
\text{银行手续费}&&-0.1\\
\text{客户支票退票}&&-0.5\\ \hline
\text{调节后余额}&83.6&83.6
\end{array}
$$

**对账单一栏.** 在途存款已经交给银行，企业也记了收款，银行尚未入账。企业开出支票交给供应商时已记了付款，银行还没有兑付。这两笔在企业账上都不必再记一次，等下期银行入账时核对即可。

**日记账一栏.** 银行已计入利息、扣除手续费，还因客户账户余额不足退回了一张支票。企业此前存入这张支票时已冲减应收账款，现在要把这笔应收款恢复。两笔扣款中，只有手续费是企业的费用。企业应根据银行的计息、扣费和退票通知补记，不能只凭调节表入账。

## 性质

**余额与用途.** 调节后的 83.6 M 美元是这个账户在季末的存款余额。企业能拿出多少支付一笔新订单，还要看银行的支取条件和合同对用途的约定。例如，银行允许随时提款，企业却已向第三方承诺保留一笔资金专用于工程款，挪作他用就会违约。

**跨期核对.** 为减少收付款经办人隐瞒差错的机会，可以让另一位不经手收付款的人员直接向银行取得对账单，负责核对。若一笔在途存款迟迟没有出现在银行流水里，要追查存款回单、入账账号和期后流水。若查明银行记错了账，应请银行更正。

同一家公司在两个账户间划款，还要把两边的记账日与银行清算日分别核对。若公司在季末记了转入，直到下季度才记转出，同一笔钱就会同时算在两个账户里。

## 关联

漏记整笔手续费，[[trial-balance|试算平衡表]]的借贷两栏仍然相等，银行对账却能发现这笔扣款。

集团内部对账时，买卖双方可以按同一张订单核对发货、验收和合同约定的控制权转移时间，查清应收与应付的差额，再编制合并抵销分录。做[[cross-company-triangulation|跨公司三表印证]]时，公开财报通常只有汇总数，很难核实某一笔具体交易。

# account reconciliation

At quarter-end, a fee appears on the bank statement but is missing from the company's cash book. A deposit made yesterday appears in the cash book but is still missing from the bank statement.

The difference between the balances does not tell us which items the company needs to record. Matching the transactions and explaining the differences is **account reconciliation**.

## Definition

**Account reconciliation** compares accounting records with supporting evidence for the same scope and date or period and investigates differences.

The evidence may be [[source-document|source documents]] and journal vouchers, or another set of books, as when a [[general-ledger|general ledger]] balance is compared with the underlying [[subsidiary-ledger|subledger]]. An external statement or a physical count can also corroborate a recorded balance. Examples include comparing the cash book with the bank statement or comparing inventory records with a stock count.

## Examples

**Bank reconciliation.** A US company receives its quarterly bank statement. Timing differences arise when either the bank or the company has recorded an item by quarter-end and the other has not. For each such item, adjust the column for the side that has yet to record it. Amounts are in USD millions.

$$
\begin{array}{lrr}
&\text{Bank}&\text{Books}\\ \hline
\text{Balance}&89.2&84.0\\
\text{Deposit in transit}&+3.5&\\
\text{Outstanding check}&-9.1&\\
\text{Interest}&&+0.2\\
\text{Bank fee}&&-0.1\\
\text{Returned check}&&-0.5\\ \hline
\text{Adjusted balance}&83.6&83.6
\end{array}
$$

**Bank column.** The company recorded the deposit as soon as it delivered the funds to the bank. It also recorded the payment when it gave the supplier the check. Neither has cleared the bank. Check both against the next statement without recording them a second time.

**Books column.** The bank credited interest, charged a fee and returned a customer's check for insufficient funds. The company reduced the customer's receivable when it deposited the check, so it now needs to reinstate that receivable. Of the two deductions, only the fee is an expense. Record the three items using the bank's notices as supporting evidence. The reconciliation alone is insufficient.

## Properties

**Balance and availability.** The reconciled balance at quarter-end is USD 83.6 million. How much can be used to pay for a new order depends on both the terms of withdrawal and contractual restrictions. A bank might allow immediate withdrawal while a contract with a third party requires the company to reserve a specified sum for construction costs. Spending it on anything else would breach that agreement.

**Cutoff.** Having someone independent of cash receipts and payments obtain statements directly from the bank and reconcile them makes errors harder to conceal. For a deposit in transit that remains outstanding, check the deposit slip, account number and subsequent bank activity. Ask the bank to correct any errors it made.

For transfers between the company's own accounts, compare the recording and clearing dates on both sides. If the company records the incoming transfer this quarter but the outgoing transfer next quarter, it counts the same cash in both accounts at quarter-end.

## Connections

If the company omits the entire entry for a bank fee, both columns of the [[trial-balance|trial balance]] still agree. The bank reconciliation reveals the charge.

Within a group, buyer and seller can use the same order to check dispatch, acceptance and transfer of control under the contract. They can investigate discrepancies between payables and receivables before preparing consolidation eliminations. [[cross-company-triangulation|Cross-company comparisons]] using public filings usually rely on aggregate amounts, which seldom establish what happened in an individual transaction.
