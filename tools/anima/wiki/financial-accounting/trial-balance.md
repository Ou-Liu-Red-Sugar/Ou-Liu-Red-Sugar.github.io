+++
order = 23
catalog_order = 582
related = ["general-ledger", "double-entry-bookkeeping", "journal-entry", "reconciliation", "balance-sheet", "income-statement"]
aliases = ["试算表", "试算平衡", "TB"]
keywords = ["发生额试算平衡", "余额试算平衡", "调整后试算表", "lead schedule", "审计导引表"]
passages = [
  { url = "/zh/accounting/source-documents-ledgers-trial-balance/#ac-03-blind-spots-and-corrections", order = 339 },
]

[[sources]]
collection = "accounting"
url = "/zh/accounting/source-documents-ledgers-trial-balance/"
zh = "AC-03 · 原始凭证到试算平衡"
en = "AC-03 · From Source Documents to the Trial Balance"

[[references]]
author = "财政部"
title = "会计基础考试大纲（2014 年）"
url = "https://m.mof.gov.cn/czxw/201404/P020140421323840971505.pdf"
lang = "zh"
locators = [{ locator = "第四章，借贷记账法下的试算平衡，试算平衡的分类与编制", page = 49 }]

[[references]]
author = "OpenStax"
title = "Principles of Accounting, Volume 1: Financial Accounting"
url = "https://openstax.org/books/principles-financial-accounting/pages/3-6-prepare-a-trial-balance"
lang = "en"
locators = [{ locator = "Section 3.6, Prepare a Trial Balance, locating errors" }]

[[references]]
author = "OpenStax"
title = "Principles of Accounting, Volume 1: Financial Accounting"
url = "https://openstax.org/books/principles-financial-accounting/pages/4-2-discuss-the-adjustment-process-and-illustrate-common-types-of-adjusting-entries"
lang = "en"
locators = [{ locator = "Section 4.2, Accrued Expenses" }]

[[references]]
author = "OpenStax"
title = "Principles of Accounting, Volume 1: Financial Accounting"
url = "https://openstax.org/books/principles-financial-accounting/pages/5-2-prepare-a-post-closing-trial-balance"
lang = "en"
locators = [{ locator = "Section 5.2, Prepare a Post-Closing Trial Balance" }]

[[references]]
author = "ACCA"
title = "Suspense accounts and error correction"
url = "https://www.accaglobal.com/gb/en/student/exam-support-resources/foundation-level-study-resources/ffa/ffa-technical-articles/suspense-accounts-error-correction.html"
lang = "en"
locators = [{ locator = "Errors that do and do not affect the trial balance" }]

[[references]]
author = "Macy’s, Inc."
title = "Form 10-Q for the quarter ended November 2, 2024"
url = "https://www.sec.gov/Archives/edgar/data/794367/000162828024051058/m-20241102.htm"
lang = "en"
locators = [{ locator = "Note 8, Revision of Consolidated Financial Statements for Correction of Immaterial Misstatement, and Item 4, Controls and Procedures" }]

[[references]]
author = "South Florida Water Management District, Office of Inspector General"
title = "Operations Manual"
url = "https://www.sfwmd.gov/sites/default/files/documents/ig_operations_manual.pdf"
lang = "en"
locators = [{ locator = "Working papers, item 12, Use lead schedules", page = 52 }]
+++

# 试算平衡表

一家设计公司把部分制图工作交给了外包商。到 12 月底，外包商已经完工，客户也验收了整套图纸。外包商的账单还没到，公司漏记了应付的制图费。明明少记了一笔成本，为什么**试算平衡表**上的借贷两栏仍然相等？

## 定义

**调整前的余额.**

**试算平衡表**（trial balance，TB）是在[[double-entry-bookkeeping|借贷记账法]]下，按账户列出借贷金额，检查两栏合计是否相等的表。做**余额试算平衡**时，会计把[[general-ledger|总账]]各账户在同一时点的余额分借、贷两栏列示。

假设公司 12 月刚成立，股东投入的 6 万元已经存入银行。客户验收图纸后，公司确认服务收入 12 万元和等额[[accounts-receivable|应收账款]]，随后客户将其中的 5 万元汇入公司的银行账户。除制图费外，没有其他业务。年末调整前的试算表如下，金额以万元计，不计税费和信用减值。

$$
\begin{array}{lrr}
\text{总账账户}&\text{借方余额}&\text{贷方余额}\\ \hline
\text{银行存款}&11&\\
\text{应收账款}&7&\\
\text{实收资本}&&6\\
\text{服务收入}&&12\\ \hline
\text{合计}&18&18
\end{array}
$$

外包合同和验收记录表明，公司还欠外包商 4 万元。账上漏掉了这笔成本，也漏掉了这笔债务。服务成本的借方和[[accounts-payable|应付账款]]的贷方各少了 4 万元，两栏合计仍然相等。

## 例子

**制图费的计提与年末结转.**

制图工作已经完成，客户也在 12 月验收了成果。按[[accrual-accounting|权责发生制]]，公司应把制图费计入 12 月的服务成本。公司借记服务成本、贷记应付账款后，用调整后的余额编制[[income-statement|利润表]]，再结转当年损益。

![两栏各自的合计数在调整前为 18 万元，补记制图费后为 22 万元。按结转前收入 12 万元和成本 4 万元计算，利润为 8 万元。年末结转损益后两栏又各为 18 万元。](#fig-1)
*左侧三个框列出各阶段试算表的借、贷方余额合计，单位为万元。编制利润表用的是结转损益前的余额。*

调整前和结账后的两栏合计恰好相同，贷方的构成却变了。公司在结账时把服务收入和服务成本账户的余额都结转为零，将当年利润转入未分配利润。利润分配前，贷方留下的是实收资本 6 万元、应付账款 4 万元和未分配利润 8 万元。

## 性质

**同一笔收款的两种错法.**

整笔漏记，试算表的两栏仍然相等。如果把借贷方向记反呢？客户汇来 5 万元，公司本应借记银行存款、贷记应收账款。假设手工[[posting|过账]]时，只把应收账款记到了借方，或者把这笔收款的借贷方向全都记反。

下面对照三种记法下调整前的借方余额。实收资本和服务收入都没有动，贷方余额合计仍为 18 万元。金额以万元计。

$$
\small\begin{array}{lrrr}
&\text{正确}&\text{错一边}&\text{错两边}\\ \hline
\text{银行存款}&11&11&1\\
\text{应收账款}&7&17&17\\
\text{合计}&18&28&18
\end{array}
$$

应收账款本应减少 5 万元，错记到了借方就会增加 5 万元。仅这一处错误，借贷两栏便相差 10 万元。要是银行存款也记反了，账上的银行存款就恰好少了 10 万元，两栏又相等了。

## 关联

**从凭证查回账簿.**

要查这 5 万元有没有记反，可以把[[source-document|银行回单]]和银行存款账户的记录逐笔[[reconciliation|核对]]。回单显示款项已经到账，如果银行存款账户上记的却是贷方，就说明这一笔记反了。

要找出年末漏掉的制图费，则要从已完成的工作查起。把外包合同、验收记录和次年收到的账单放在一起，就能查明年底已经欠了多少钱，再看账上有没有计提这笔费用。

## 补充

### 发生额合计与余额合计

**发生额试算平衡**比较同一期间各账户的借方发生额合计与贷方发生额合计。股东出资、确认收入和收到客户回款这三笔[[journal-entry|分录]]都只有一借一贷。按发生额试算，调整前借贷两栏的合计数各为

$$
6+12+5=23\quad\text{（万元）}.
$$

为什么调整前余额试算表的两栏合计各少了 5 万元？应收账款账户本月借方记了 12 万元，贷方记了 5 万元。列余额时，这个账户的借贷发生额相抵，只列出借方余额 7 万元。与按发生额列示相比，借方少列了 5 万元，贷方的 5 万元也不再单列。

### 审计导引表

要从报表项目查到试算表中的具体账户，审计人员可以编制导引表（lead schedule）。例如，[[balance-sheet|资产负债表]]上只列一项固定资产，导引表可以把对应的多个账户余额列在一起，并注明各项审计工作底稿的索引。

### 借贷差额和抄写错误

一笔金额原应记贷方却记到借方，借方发生额就多了这笔金额，贷方发生额则少了同样的金额。如果怀疑只有一笔记反，可以先查金额等于差额一半的记录。

若怀疑有一边抄错了数字，可以统一用分表示金额，再看看两栏合计之差能否被 9 整除。

为什么查 9 的倍数？十进制的各个位值 $1,10,100,\ldots$ 除以 9 都余 1。因此，一个整数和它的各位数字之和除以 9，余数相同。调换两个数字或在末尾多写一个零，各位数字之和不变，抄错前后两数的差就是 9 的倍数。下面分别是这两种情形，单位为分。

$$
\begin{aligned}
72{,}000-27{,}000&=45{,}000,\\
180{,}000-18{,}000&=162{,}000.
\end{aligned}
$$

能整除只提供查错的线索。例如，漏记借方的 90 分，差额也能被 9 整除。

### 试算仍平衡的其他差错

除整笔漏记或记反外，整笔重复入账、借贷双方写成了同一个错误金额、方向正确却记错科目，都可能让试算表保持平衡。有时，几笔差错造成的借贷差额还会恰好相抵。

### Macy’s 的配送费计提

要判断成本记足了没有，还得核查计提依据。Macy’s（`M`）把配送费计入[[cost-of-goods-sold|销售成本]]。公司在编制截至 2024 年 11 月 2 日的季度财务报表时，发现配送费的一项计提有问题，随即展开独立调查。

据 `M` 的 10-Q 季报附注 8，一名负责小件包裹配送费核算的员工故意错记计提分录，并伪造了佐证资料。从 2021 财年第四季度至 2024 财年第三季度，累计少计的配送费约为 1.51 亿美元。公司在季报第 4 项披露了一项内部控制设计上的重大缺陷，涉及配送费等费用的手工分录，以及相关应计负债的核对。

# trial balance

A design firm hires a subcontractor to draft part of a set of drawings. By the end of December the subcontractor has finished the work and the customer has accepted the drawings. The bill has yet to arrive, and the firm has not recorded the fee it owes. Why do the debit and credit columns of the **trial balance** still agree when a cost is missing?

## Definition

**The unadjusted trial balance.**

In [[double-entry-bookkeeping|double-entry bookkeeping]], a **trial balance** (TB) lists amounts by account in debit and credit columns to check whether the two totals agree. Here the accountant uses the balances of all [[general-ledger|general ledger]] accounts before any year-end adjustments.

Suppose the firm started operating in December. Its owners deposited CNY 60,000 into the firm's bank account as capital. When the customer accepted the drawings, the firm recognized CNY 120,000 of service revenue and an equal [[accounts-receivable|receivable]]. The customer then transferred CNY 50,000 to the firm’s bank account. Apart from the drafting fee, assume no other transactions. Ignore taxes and credit losses. The amounts below are in CNY thousands.

$$
\begin{array}{lrr}
\text{Account}&\text{Debit}&\text{Credit}\\ \hline
\text{Bank}&110&\\
\text{Receivables}&70&\\
\text{Paid-in capital}&&60\\
\text{Service revenue}&&120\\ \hline
\text{Total}&180&180
\end{array}
$$

The contract and acceptance records establish that the firm owes the subcontractor CNY 40,000. The debit to cost of services and the credit to [[accounts-payable|accounts payable]] are both missing, so the two totals still agree.

## Examples

**Accruing the fee and closing the books.**

The subcontractor finished the work and the customer accepted the drawings in December. Under [[accrual-accounting|accrual accounting]], the drafting fee belongs in December’s cost of services. The firm debits cost of services and credits accounts payable for CNY 40,000. It prepares the [[income-statement|income statement]] from the adjusted balances before closing the revenue and expense accounts.

![Each column totals CNY 180,000 before adjustment and CNY 220,000 after the drafting fee is accrued. Profit is CNY 120,000 of revenue less CNY 40,000 of costs, or CNY 80,000. Each column totals CNY 180,000 after closing.](#fig-1)
*The boxes on the left show the column totals at each stage, in CNY thousands. The income statement uses the balances before closing.*

The credit column totals the same amount before adjustment and after closing, but it contains different accounts. Service revenue and cost of services now have zero balances. Before any distribution of profit, the credit balances are CNY 60,000 in paid-in capital, CNY 40,000 in accounts payable and CNY 80,000 in retained earnings.

## Properties

**Reversing one side or both.**

A missing entry can leave the totals equal. What happens if the bookkeeper [[posting|posts]] the payment from the customer on the wrong side? The correct entry debits the bank account and credits receivables for CNY 50,000. Suppose the bookkeeper reverses the posting to receivables alone, or reverses both sides.

The table compares the unadjusted debit balances, in CNY thousands. Neither error affects paid-in capital or revenue, so the credit balances still total CNY 180,000.

$$
\small\begin{array}{lrrr}
&\text{Correct}&\text{One side}&\text{Both}\\ \hline
\text{Bank}&110&110&10\\
\text{Receivables}&70&170&170\\
\text{Total}&180&280&180
\end{array}
$$

A debit to receivables increases the balance by CNY 50,000 when the payment should have reduced it by the same amount. Debits now exceed credits by CNY 100,000. Reversing both sides also understates the bank balance by CNY 100,000. The errors offset one another.

## Connections

**Checking the supporting records.**

To check how the firm recorded the receipt, [[reconciliation|reconcile]] the bank account to the [[source-document|bank’s payment records]]. A receipt that appears as an outgoing payment in the ledger warrants investigation.

To look for missing costs, start with the work completed by year-end. Compare the subcontract with the acceptance records and the bill that arrived after year-end, then check whether the firm accrued the amount it owed in December.

## Supplements

### Activity and closing balances

A trial balance can also compare total debits and credits recorded during a period. The firm has recorded three [[journal-entry|journal entries]], one each for the capital contribution, the sale and the receipt. Each has one debit and one credit. The unadjusted debit and credit totals for the month are therefore the same. In CNY thousands, each comes to

$$
60+120+50=230.
$$

Why is each column in the unadjusted trial balance CNY 50,000 lower? Receivables had a debit of CNY 120,000 for the sale and a credit of CNY 50,000 for the payment. Only the net debit of CNY 70,000 appears in the table. Netting the two amounts within that account removes CNY 50,000 from each column.

### Audit lead schedules

An audit lead schedule shows which trial balance accounts make up a financial statement line item. For example, if the [[balance-sheet|balance sheet]] has a single line for fixed assets, the lead schedule can list the balances of the individual asset accounts and cross-reference the detailed working papers.

### Clues in the difference between the totals

Posting a credit as a debit increases total debits and reduces total credits by the same amount. If just one posting is on the wrong side, look for a transaction equal to half the difference.

If you suspect an amount was copied incorrectly on one side, express the amounts in fen (one fen is 0.01 yuan) and check whether the difference between the column totals is divisible by 9.

Each place value in the decimal system, $1,10,100,\ldots$, leaves a remainder of 1 when divided by 9. A whole number and the sum of its digits therefore have the same remainder. Swapping two digits or adding a zero at the end leaves that sum unchanged. In either case, the difference is a multiple of 9. Here is an example of each error, in fen.

$$
\begin{aligned}
72{,}000-27{,}000&=45{,}000,\\
180{,}000-18{,}000&=162{,}000.
\end{aligned}
$$

Divisibility is only a clue. Omitting a debit of 90 fen would also leave a difference divisible by 9.

### Other errors that leave the totals equal

The columns can also balance if a whole entry is missing or duplicated, if the same incorrect amount appears on both sides or if a posting goes to the wrong account on the correct side. Several errors can cancel one another out.

### The delivery expense accrual at Macy’s

To check whether a cost has been recorded in full, examine the basis for the accrual. Macy’s (`M`) includes delivery expenses in [[cost-of-goods-sold|cost of sales]]. While preparing its financial statements for the quarter ended November 2, 2024, it found a problem with a delivery expense accrual and opened an independent investigation.

According to Note 8 to the Form 10-Q, an employee responsible for small-package delivery expenses deliberately misstated accruals and falsified supporting documents. The employee concealed about USD 151 million in delivery expenses from the fourth quarter of fiscal 2021 through the third quarter of fiscal 2024. In Item 4, Macy’s identified a material weakness in the design of controls over manual journal entries for delivery and certain other expenses and the reconciliation of the related accrued liabilities.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[>=Stealth, every node/.style={font=\small},stage/.style={draw=black!55,fill=black!3,rounded corners=3pt,minimum height=1.1cm,minimum width=3.55cm,align=center}]
\definecolor{sea}{HTML}{176455}
\definecolor{rust}{HTML}{92351D}
\node[stage] (b) at (0,2.35) {\textbf{调整前试算表}\\[2pt]借、贷各 18};
\node[stage,draw=sea,fill=teal!7] (a) at (0,0) {\textbf{调整后试算表}\\[2pt]借、贷各 22};
\node[stage] (c) at (0,-2.35) {\textbf{结账后试算表}\\[2pt]借、贷各 18};
\node[stage,minimum width=2.18cm,draw=rust,fill=orange!8] (f) at (4.6,0) {\textbf{利润表}\\[2pt]利润 $12-4=8$};
\draw[->,sea,line width=.8pt] (b.south) -- node[right=3pt] {计提制图费 4} (a.north);
\draw[->,black!75,line width=.8pt] (a.south) -- node[right=3pt] {结转收入与成本} (c.north);
\draw[->,rust,line width=.8pt] (a.east) -- node[above=1pt] {编报} (f.west);
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[>=Stealth, every node/.style={font=\small},stage/.style={draw=black!55,fill=black!3,rounded corners=3pt,minimum height=1.1cm,minimum width=3.55cm,align=center}]
\definecolor{sea}{HTML}{176455}
\definecolor{rust}{HTML}{92351D}
\node[stage] (b) at (0,2.35) {\textbf{Unadjusted TB}\\[2pt]Dr 180 = Cr 180};
\node[stage,draw=sea,fill=teal!7] (a) at (0,0) {\textbf{Adjusted TB}\\[2pt]Dr 220 = Cr 220};
\node[stage] (c) at (0,-2.35) {\textbf{Post-closing TB}\\[2pt]Dr 180 = Cr 180};
\node[stage,minimum width=2.18cm,draw=rust,fill=orange!8] (f) at (4.6,0) {\textbf{Income statement}\\[2pt]Profit $120-40=80$};
\draw[->,sea,line width=.8pt] (b.south) -- node[right=3pt] {Accrue fee of 40} (a.north);
\draw[->,black!75,line width=.8pt] (a.south) -- node[right=3pt] {Close revenue and costs} (c.north);
\draw[->,rust,line width=.8pt] (a.east) -- node[above=1pt] {Report} (f.west);
\end{tikzpicture}
```
