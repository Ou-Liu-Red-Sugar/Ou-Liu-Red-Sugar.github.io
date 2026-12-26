+++
order = 20
catalog_order = 579
related = ["journal-entry", "general-ledger", "subsidiary-ledger", "trial-balance"]
aliases = ["账簿登记", "Posting"]
passages = [
  { url = "/zh/accounting/source-documents-ledgers-trial-balance/#ac-03-posting-chain", order = 335 },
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
locators = [{ locator = "Section 3.5, Posting to the General Ledger and Posting to the T-Accounts" }]

[[references]]
author = "Oracle"
title = "Oracle Fusion Cloud Financials 26B: Post Subledger Transactions to the General Ledger"
url = "https://docs.oracle.com/en/cloud/saas/financials/26b/faiac/post-subledger-transactions-to-the-general-ledger.html"
lang = "en"
locators = [{ locator = "Transfer to General Ledger, Post in General Ledger and summarization" }]

[[references]]
author = "Microsoft"
title = "Dynamics 365 Finance: Subledger transfer to the general ledger"
url = "https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/subledger-transfer"
lang = "en"
locators = [{ locator = "Asynchronous transfer and scheduled batch processing" }]

[[references]]
author = "Microsoft"
title = "Dynamics 365 Finance: Year-end close"
url = "https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/year-end-close"
lang = "en"
locators = [{ locator = "On-hold and permanently closed periods" }]

[[references]]
author = "财政部"
title = "会计基础考试大纲（2014 年）"
url = "https://m.mof.gov.cn/czxw/201404/P020140421323840971505.pdf"
lang = "zh"
locators = [{ locator = "材料采购业务的账务处理，已入库未收到发票的示例", page = 68 }]
+++

# 过账

客户甲汇来一笔钱，偿还先前的欠款。翻开日记账，能在同一笔分录里看到银行存款增加、应收账款减少。要从周初余额算出周末还剩多少钱，还得把本周付出去的材料款和工资也算进去。

把这三笔分录中涉及银行收付的金额分别记入银行存款账户的借方或贷方，就是**过账**。

## 定义

**过账**（posting）是把[[journal-entry|会计分录]]中各行的金额，按科目和借贷方向登记到相应分类账户的过程。过账记录通常载有日期和凭证号。汇总登记时，可以通过批次号查回明细。

## 例子

**一笔收款.** 假设甲在周一汇来 30 M 美元。财务人员编制第 07 号收款分录。过账后，在[[general-ledger|总账]]里能查到哪两个账户发生了变动？在应收账款[[subsidiary-ledger|明细账]]里又能查到谁还了款？

![第 07 号分录过账后，银行存款总账借方增加 30，应收账款总账贷方增加 30。客户甲明细账贷方的 30 是同一笔收款。金额单位为 M 美元。](#fig-1)
*实线表示分录过入总账，虚线连接总账和对应明细。右边两处的金额只代表一笔收款。金额单位为 M 美元。*

**一周的银行存款.** 假设周初银行存款有 50 M 美元。除了甲的汇款，本周只有两笔付款，材料款 18 M 美元，工资 7 M 美元。三笔收付款过账后，银行存款账户的周末借方余额为

$$
50+30-(18+7)=55\ \text{M 美元}.
$$

要查甲还欠多少，则应翻到甲的明细账户。两笔付款都不会出现在那里。

## 性质

**传送与过账.** 核对总账和明细账之前，要先弄清两边记到了哪一笔。例如，Microsoft Dynamics 365 Finance 可以在指定时间成批传送明细分录。Oracle Fusion Cloud Financials 还可以把分录传入总账系统，留待稍后过账。这时，即使已经查到分录，总账余额也可能尚未更新。

**整笔漏记.** 假设甲的明细账户已经登记了这笔还款。周末最后一批分录过账时，第 07 号分录的借贷两行都漏了。银行存款总账只剩 25 M 美元，比实际少 30 M 美元。应收账款总账则比各客户明细合计多 30 M 美元。借贷各少记同一笔金额，试算依然平衡。

**记错客户.** 假设另一名客户乙也欠货款。若分录已正确过入总账，却把甲的还款记在乙的名下，应收账款总额仍与明细合计相符。查出这个差错要看汇款人、付款附言和结清的发票。若多笔收款汇总过账，核对笔数时要把汇总记录展开，查这一批包括了哪些收款，再核对合计金额和对应科目。

**会计期间.** 财务系统通常会限制向已结账的月份过账。如果材料在上月已经验收入库，发票本月才到，就要核对合同约定的控制权转移时间和上月的暂估记录。系统允许本月录入分录，不能据此断定这批材料是本月购入的。

## 关联

按总账各账户在同一时点的余额可以编制余额[[trial-balance|试算平衡表]]。要核实银行存款，还得把银行存款账户同银行对账单逐笔核对。

# posting to the ledger

Customer A sends money to pay down an outstanding balance. The journal shows both sides of the transaction in one entry. The bank balance increases and trade receivables decrease. To work out the closing balance, the accountant also needs the opening balance and the amounts paid for materials and wages that week.

Recording the receipt as a debit and the two payments as credits in the bank account is an example of **posting**.

## Definition

**Posting** transfers each debit and credit in a [[journal-entry|journal entry]] to the corresponding ledger account. Posting records typically include a date and a document reference. A batch identifier can link a summary posting to its underlying transactions.

## Examples

**One receipt.** On Monday A transfers USD 30 million to the company. The accountant records the receipt in entry 07. Which two accounts in the [[general-ledger|general ledger]] change when it is posted? Where in the receivables [[subsidiary-ledger|subledger]] can we see who paid?

![Entry 07 debits the bank account and credits trade receivables for USD 30 million. The credit of USD 30 million to A's subledger account represents the same receipt.](#fig-1)
*Solid arrows show postings to the general ledger. The dashed line links the receivables account to the customer detail for the same receipt. Amounts in USD millions.*

**One week's bank activity.** The bank account opens the week with USD 50 million. Apart from A's payment, the only movements are payments of USD 18 million for materials and USD 7 million for wages. The lines posted to the bank account give a closing debit balance, in USD millions, of

$$
50+30-(18+7)=55.
$$

To find out how much A still owes, look at A's subledger account. Neither outgoing payment appears there.

## Properties

**Transfer and posting.** Before reconciling a subledger and the general ledger, check how far each has been updated. Microsoft Dynamics 365 Finance, for example, can transfer subledger entries in scheduled batches. Oracle Fusion Cloud Financials can transfer entries to the general ledger for posting later. An entry can be visible there before it affects balances.

**An omitted entry.** Suppose the company credits A's subledger account but the final batch of the week omits both sides of entry 07 from the general ledger. The bank account in the ledger shows only USD 25 million, understating cash by USD 30 million. Trade receivables exceed the sum of customer balances by USD 30 million. Total debits and credits still agree because the missing amounts are equal.

**A credit to the wrong customer.** Suppose B also owes the company money. If the company posts the receipt correctly to the general ledger but credits B instead of A in the subledger, the two totals still agree. To detect this error, check the payer, remittance advice and invoices marked as paid. For a summary posting, expand the batch to check which receipts it includes, then reconcile the total and the accounts used.

**Posting periods.** Accounting systems generally restrict postings to closed periods. Suppose the company accepted materials into stock last month and the invoice arrived this month. Check when control passed under the contract and whether the company accrued the purchase last month. The period open for posting does not determine when the purchase took place.

## Connections

Balances from the general ledger at a common date form a [[trial-balance|trial balance]]. To verify the bank balance, compare the entries in the bank account with the transactions on the bank statement.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[>=Stealth,every node/.style={font=\small},acctbox/.style={draw=black!55,rounded corners=3pt,minimum width=3.68cm,minimum height=1.05cm,align=center,fill=black!3},go/.style={->,line width=.8pt}]
\definecolor{sea}{HTML}{176455}
\definecolor{rust}{HTML}{92351D}
\node[acctbox,draw=sea,fill=teal!6] (j) at (0,2.1) {\textbf{收款分录 07}\\[2pt]客户甲还款 30};
\node[acctbox] (bank) at (-2.15,0) {\textbf{总账 · 银行存款}\\[2pt]借方 30};
\node[acctbox] (ar) at (2.15,0) {\textbf{总账 · 应收账款}\\[2pt]贷方 30};
\node[acctbox,draw=rust,fill=orange!9] (cust) at (2.15,-1.98) {\textbf{明细账 · 客户甲}\\[2pt]贷方 30};
\draw[go,sea] ([xshift=-1.0cm]j.south) -- node[left=2pt]{过账} (bank.north);
\draw[go,sea] ([xshift=1.0cm]j.south) -- node[right=2pt]{过账} (ar.north);
\draw[<->,dashed,rust,line width=.7pt] (ar.south) -- (cust.north);
\node[align=right,rust,anchor=east] at (1.93,-.98) {同一笔收款的明细};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[>=Stealth,every node/.style={font=\small},acctbox/.style={draw=black!55,rounded corners=3pt,minimum width=3.68cm,minimum height=1.05cm,align=center,fill=black!3},go/.style={->,line width=.8pt}]
\definecolor{sea}{HTML}{176455}
\definecolor{rust}{HTML}{92351D}
\node[acctbox,draw=sea,fill=teal!6] (j) at (0,2.1) {\textbf{Entry 07}\\[2pt]A pays 30};
\node[acctbox] (bank) at (-2.15,0) {\textbf{Bank account}\\[2pt]Debit 30};
\node[acctbox] (ar) at (2.15,0) {\textbf{Trade receivables}\\[2pt]Credit 30};
\node[acctbox,draw=rust,fill=orange!9] (cust) at (2.15,-1.98) {\textbf{Subledger: A}\\[2pt]Credit 30};
\draw[go,sea] ([xshift=-1.0cm]j.south) -- node[left=2pt]{Post} (bank.north);
\draw[go,sea] ([xshift=1.0cm]j.south) -- node[right=2pt]{Post} (ar.north);
\draw[<->,dashed,rust,line width=.7pt] (ar.south) -- (cust.north);
\node[align=right,rust,anchor=east] at (1.93,-.98) {Same receipt, by customer};
\end{tikzpicture}
```
