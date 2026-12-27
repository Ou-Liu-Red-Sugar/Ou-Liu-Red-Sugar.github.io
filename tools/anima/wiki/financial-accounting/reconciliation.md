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

季末，一家美国企业在银行对账单上看到一笔手续费，自己的银行存款日记账里却没有这笔记录。昨天存入的一笔款项恰好相反，日记账里有，对账单上还没有。企业该补记哪一笔？

## 定义

**银行和企业入账的时间差.**

**对账**（account reconciliation）就是把账簿记录与有关凭证、其他账簿记录或实际结存等逐项核对，查明差异及其原因。核对余额时要对准同一日期，核对发生额时要取同一期间。

银行和企业记账有先后。到季末，一方已经入账、另一方尚未入账的收付款，称为**未达账项**。企业核实银行扣费无误，就要补记手续费。昨天的存款已经记过了，等银行入账后再核对即可。

## 例子

**银行存款余额调节表.**

这家企业把季末所有未达账项列在一张表上。填表时，先看哪一方已经记了这笔账，再在另一栏调增或调减余额。例如，企业已把交给供应商的支票记作付款，银行还没兑付，就从对账单余额中减去这笔款。表中金额以 M 美元计。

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

日记账一栏有两笔扣款，只有手续费是费用。另一笔扣款与客户开来的一张支票有关。企业存入这张支票时，已经冲减了[[accounts-receivable|应收账款]]。后来银行因客户账户余额不足退了票，客户仍欠着这笔钱，企业就得恢复这笔应收款。

调节表列出了企业要补记的项目。做这三笔[[journal-entry|分录]]时，企业还要取得银行的计息、扣费和退票通知作为凭证。

## 性质

**未达账项的追查.**

两栏的余额调平了，昨天的存款到账了吗？还得查下季度的银行流水。若迟迟没有到账，就要对照存款回单核实收款账号。查明是银行记错了账，就请银行更正。

为减少经办人隐瞒差错的机会，可以由不经手收付款的人直接向银行取得对账单并负责核对。企业要是把一笔手续费的借贷双方都漏记了，[[trial-balance|试算平衡表]]仍然平衡，对账的人却能从银行记录里发现这笔扣款。

## 关联

**调节后余额与可用金额.**

调节后余额为 83.6 M 美元，企业能拿出多少来支付一笔新订单？这要看银行的提款限制，还要看企业有没有向他人承诺把其中一部分钱用于别处。

## 补充

### 账证、账账与账实核对

中国内地《会计基础工作规范》（2019 年修订）第六十二条把对账分为三类。核对账簿记录与[[source-document|原始凭证]]、记账凭证，属于**账证核对**。把[[general-ledger|总账]]余额与所属[[subsidiary-ledger|明细账]]余额的合计数核对，属于**账账核对**。将银行存款日记账与银行对账单核对，或将账上[[inventory|存货]]数量与实盘数量核对，都属于**账实核对**。

### 计息、扣费与退票的分录

这三项都已经记在银行对账单上。对照银行通知，企业分别补记以下三笔业务，金额以 M 美元计。

$$
\small\begin{array}{llr}
\text{借记}&\text{贷记}&\text{金额}\\ \hline
\text{银行存款}&\text{利息收入}&0.2\\
\text{手续费}&\text{银行存款}&0.1\\
\text{应收账款}&\text{银行存款}&0.5
\end{array}
$$

### 企业自有账户间的跨期转账

公司在自己的两个账户间划款，要分别核对两个账户的记账日和银行清算日。若公司季末记了转入，下季度才记转出，同一笔钱就会同时计入两个账户的季末余额。

### 集团内部的往来核对

纳入同一合并范围的两家公司之间赊销商品时，如果卖方的应收账款和买方的[[accounts-payable|应付账款]]对不上，双方可以对照合同、发货单和验收记录，查明货物的控制权何时转移，再核对各自的入账日期。更正差错后，集团在编制[[consolidated-statements|合并财务报表]]时[[intercompany-eliminations|抵销内部债权债务]]。

外部读者通常只能从公开财报中看到汇总数。即使做了[[cross-company-triangulation|跨公司三表印证]]，也很难核实某一笔交易。

### 按合同限定用途的活期存款

假设另一家按 IFRS 编报的公司向第三方承诺，在专户里留一笔钱，专门用来付工程款。银行允许公司随时支取，合同约定也没有改变这笔活期存款的性质。按 IAS 7，公司仍将这笔存款计入[[cash-flow-statement|现金流量表]]中的现金及现金等价物，可一旦挪作他用，公司就会违约。

# account reconciliation

At quarter-end, a US company spots a fee on its bank statement that it has yet to record. Yesterday’s deposit appears in the company’s books but is missing from the statement. Which item calls for a journal entry?

## Definition

**Timing differences.**

**Account reconciliation** involves checking the books against supporting documents, other accounting records or evidence of the assets on hand and investigating any discrepancies. Compare balances as of the same date and transactions over the same period.

A payment or receipt can appear in one set of records before it appears in the other. Once the company verifies the fee, it needs to record the charge. It has already recorded the deposit, so it only needs to check that the bank credits the account.

## Examples

**Bank reconciliation.**

For each item outstanding at quarter-end, the company adjusts the balance in the column where the transaction is missing. For instance, the company recorded a payment when it delivered a check to a supplier. The bank has yet to pay the check, so the company subtracts it from the statement balance on the reconciliation. Amounts are in millions of US dollars.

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

Of the two deductions in the books column, only the fee is an expense. The other reverses an earlier deposit because the bank returned a customer’s check for insufficient funds. The company had reduced [[accounts-receivable|accounts receivable]] when it deposited the check. Since the customer still owes the money, the company reinstates the receivable.

The reconciliation identifies the items missing from the books. The bank’s notices of interest, fees and the returned check support the three [[journal-entry|journal entries]].

## Properties

**Following up on outstanding items.**

Even after the two columns agree, the company needs to check that the deposit in transit clears. If it takes longer than expected, check the account number on the deposit slip and review subsequent bank activity. Ask the bank to correct any errors it made.

To make errors harder to conceal, a company can assign the reconciliation to someone who handles neither receipts nor payments and gets the statement directly from the bank. If the entire entry for the fee is missing, the debit and credit totals on the [[trial-balance|trial balance]] still agree, but the reviewer can spot the charge on the statement.

## Connections

**Funds available for a new order.**

The reconciliation puts the adjusted balance at USD 83.6 million. How much of that can the company spend on a new order? That depends on how much the bank allows it to withdraw and whether the company has promised to use any of the money for a specific purpose.

## Supplements

### Three ways to check the books

Article 62 of mainland China’s basic accounting rules (2019 revision) distinguishes three types of checks. The first compares book entries with [[source-document|source documents]] and journal vouchers. The second compares two sets of records, such as a [[general-ledger|general ledger]] balance and the sum of the corresponding [[subsidiary-ledger|subledger]] balances. The third checks book balances against external or physical evidence, such as a bank statement or a count of [[inventory|inventory]] on hand.

### Entries for interest, fees and a returned check

The company records the three items shown on the bank’s notices as follows. Amounts are in millions of US dollars.

$$
\small\begin{array}{llr}
\text{Debit}&\text{Credit}&\text{Amount}\\ \hline
\text{Cash}&\text{Interest income}&0.2\\
\text{Bank fees}&\text{Cash}&0.1\\
\text{Receivables}&\text{Cash}&0.5
\end{array}
$$

### Cutoff for bank transfers

For transfers between the company’s own accounts, compare the recording and clearing dates on both sides. If the company records the incoming transfer this quarter but the outgoing transfer next quarter, it counts the same cash in both accounts at quarter-end.

### Intercompany balances

On a credit sale between two companies in the same consolidated group, the seller’s receivable may differ from the buyer’s [[accounts-payable|payable]]. The companies can check the contract, shipping documents and acceptance records to see when each recorded the transaction and when control of the goods passed to the buyer. After correcting any errors, the group [[intercompany-eliminations|eliminates the intercompany balances]] when preparing its [[consolidated-statements|consolidated financial statements]].

An outside reader making [[cross-company-triangulation|cross-company comparisons]] usually has only aggregate figures from public filings. Those figures seldom establish what happened in an individual transaction.

### Restrictions on a demand deposit

Consider a second company that reports under IFRS. It has agreed with a third party to keep a specified amount in a separate account for construction payments. The bank allows immediate withdrawals. The agreement leaves the nature of the demand deposit unchanged, so under IAS 7 the company includes it in cash and cash equivalents in the [[cash-flow-statement|statement of cash flows]]. Using the money for any other purpose would breach the agreement.
