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

周一，客户甲汇来 30 M 美元货款。财务人员在第 07 号分录里记下了这笔收款。到了周末，银行存款的账面余额是多少？甲还欠公司多少钱？

## 定义

**收款分录与分类账.**

查银行存款，要把一周里通过银行收付的款项归在一起。查甲的欠款，则要把公司和甲的往来单独列出来。把[[journal-entry|会计分录]]中各行的金额按科目和借贷方向登记到相应账户，就叫**过账**（posting）。

第 07 号分录涉及[[general-ledger|总账]]里的银行存款和[[accounts-receivable|应收账款]]两个账户。要看这笔收款冲减了谁的欠款，还得看应收账款[[subsidiary-ledger|明细账]]。

![第 07 号分录过账后，银行存款总账借方登记 30，应收账款总账贷方登记 30。客户甲明细账贷方的 30 是同一笔收款。金额单位为 M 美元。](#fig-1)
*实线表示分录过入总账。虚线连接同一笔收款在应收账款总账和客户明细账上的记录。金额单位为 M 美元。*

## 例子

**一周的收付与余额.**

假设周初公司有银行存款 50 M 美元，甲还欠公司 45 M 美元。除甲的还款外，公司本周只有两笔业务，分别是通过银行支付 18 M 美元材料款和 7 M 美元工资。

这两笔付款都记在银行存款账户的贷方，甲的明细账户里则只有周一的还款。过账后，两个账户的周末借方余额如下，金额以 M 美元计。

$$
\begin{aligned}
\text{银行存款}&=50+30-18-7=55,\\
\text{客户甲欠款}&=45-30=15.
\end{aligned}
$$

## 性质

**过账延迟与漏记.**

甲的明细账已经登记了收款，应收账款总账的余额怎么还没变？第 07 号分录可能还在等候传送，也可能已经传到了总账系统，等着过账。只有过了账，总账余额才会更新。

等到本周各批分录都处理完了，如果总账和明细账还对不上，就得查第 07 号有没有漏传。少了这笔收款，银行存款总账只记了两笔付款，周末余额就只有 25 M 美元，比实际少了 30 M 美元。应收账款总账也漏记了这次还款，余额反倒比各客户明细合计多出 30 M 美元。

总账里借贷双方各少记了 30 M 美元，[[trial-balance|试算平衡表]]上的两方合计仍然相等。拿银行对账单和银行存款账户逐笔[[reconciliation|对账]]，就能找出银行已经入账、公司总账却没记的收款。

## 关联

**记错客户.**

即使应收账款总账与明细合计相符，也可能记错了客户。假设乙原本欠公司 35 M 美元。第 07 号分录在总账里记对了，明细账却把甲的还款记在了乙的名下。

把两种记法下的周末余额放在一起，就能看出为什么只核对合计数查不出这笔错账。金额以 M 美元计。

$$
\begin{array}{lrrr}
&\text{甲}&\text{乙}&\text{合计}\\
\hline
\text{冲减甲的欠款}&15&35&50\\
\text{误冲乙的欠款}&45&5&50
\end{array}
$$

要查这笔收款该冲减谁的欠款，得核对汇款人、付款附言和相应的发票。

## 补充

### 定时传送和异步传送

Microsoft Dynamics 365 Finance 可以在指定时间成批传送明细分录。即使选择异步传送，系统也要等到有可用的服务器资源才会处理。Oracle Fusion Cloud Financials 可以先把分录传入总账系统，留待稍后过账。在这段时间里，分录已经查得到，账户余额却还没更新。

### 汇总过账的批次号

过账记录通常载有日期和凭证号。多笔收款汇总过账时，总账上的记录条数可能少于明细账。要查第 07 号分录有没有算在其中，可以按批次号调出这批收款的明细，再核对合计金额和对应科目。

### 过账日期与会计期间

财务系统可以限制向已结账的月份过账，但一笔业务应归入哪个[[accounting-period|会计期间]]，还得看业务本身。比如工厂上月验收材料时就取得了控制权，本月才收到发票。此时应按合同和[[source-document|收货单]]核实验收日期，再看上月是否已经暂估入账。

# posting to the ledger

On Monday Customer A pays the company USD 30 million toward an outstanding balance. The accountant records the receipt in entry 07. At the end of the week, what bank balance will the company’s books show? How much will A still owe?

## Definition

**From the journal to the ledger.**

The bank balance reflects all the week’s bank transactions. The amount due from A depends only on transactions with that customer. **Posting** is the process of recording the debits and credits from a [[journal-entry|journal entry]] in the corresponding ledger accounts.

Entry 07 affects two accounts in the [[general-ledger|general ledger]], the bank account and [[accounts-receivable|trade receivables]]. The receivables [[subsidiary-ledger|subledger]] shows whose balance the payment reduces.

![Entry 07 debits the bank account and credits trade receivables for USD 30 million. The credit of USD 30 million to A's subledger account represents the same receipt.](#fig-1)
*Solid arrows show postings to the general ledger. The dashed line links two records of the same receipt, one in the receivables account and one in A's account. Amounts in USD millions.*

## Examples

**Balances at the end of the week.**

The company starts the week with USD 50 million in the bank, and A owes the company USD 45 million. The company makes two payments from its bank account, USD 18 million for materials and USD 7 million for wages. There are no other transactions that week.

Both payments are credits to the bank account. Neither affects A’s balance. The closing debit balances, in USD millions, are

$$
\begin{aligned}
\text{Bank}&=50+30-18-7=55,\\
\text{Due from A}&=45-30=15.
\end{aligned}
$$

## Properties

**A delay or a missing entry.**

Suppose A’s payment already appears in the subledger but the general ledger still shows the old receivables balance. Entry 07 may be waiting for transfer to the general ledger, or it may have arrived and be awaiting posting. Only posting updates the general ledger balance.

If the difference persists after all the week’s batches have been posted, check for missing entries. Suppose entry 07 was left out of the transfer. The bank account in the general ledger shows just the two outgoing payments and a closing balance of USD 25 million. The missing credit leaves trade receivables USD 30 million higher than the sum of the customer balances.

Both debits and credits are short by USD 30 million, so the totals on the [[trial-balance|trial balance]] still agree. When the accountant [[reconciliation|reconciles]] the bank account to the bank statement, the deposit appears on the statement with no corresponding entry in the ledger.

## Connections

**A credit to the wrong customer.**

The general ledger can agree with the subledger total even when the payment has been credited to the wrong customer. Suppose Customer B originally owed the company USD 35 million. The accountant posts entry 07 correctly to the general ledger but credits B instead of A in the subledger.

Compare the closing balances under the two postings, in USD millions.

$$
\begin{array}{lrrr}
&\text{A}&\text{B}&\text{Total}\\
\hline
\text{Credit A}&15&35&50\\
\text{Credit B}&45&5&50
\end{array}
$$

To identify the account to credit, check the payer’s name and the remittance advice against the invoices.

## Supplements

### Scheduled and asynchronous transfers

Microsoft Dynamics 365 Finance can transfer subledger entries in scheduled batches. With asynchronous transfer, the system schedules the transfer immediately but may have to wait for server resources. Oracle Fusion Cloud Financials can transfer entries to the general ledger for posting later. An entry can be visible there before it affects balances.

### Tracing a summary posting to a batch

Posting records typically include a date and a document reference. If several receipts are posted in summary, the general ledger may have fewer lines than the subledger. To see whether entry 07 was included, call up the receipts by batch identifier and check the amounts and accounts against the posting.

### Posting dates and accounting periods

The system may restrict postings to a closed month. To determine which [[accounting-period|accounting period]] a purchase belongs to, consider when the buyer gained control of the goods. If a factory accepted delivery and gained control last month but received the invoice this month, check the contract and the [[source-document|receiving report]] for the acceptance date and look for an accrual last month.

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
