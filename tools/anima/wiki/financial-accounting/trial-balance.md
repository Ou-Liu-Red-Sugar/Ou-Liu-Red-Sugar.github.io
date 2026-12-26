+++
order = 23
catalog_order = 582
related = ["general-ledger", "double-entry-bookkeeping", "journal-entry", "reconciliation", "balance-sheet", "income-statement"]
aliases = ["试算表", "试算平衡"]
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

一家设计公司把部分制图工作交给了外包商。十二月，客户验收了全部图纸，外包商的账单却到年底也没寄来。公司还没把制图费记入账内。会计把[[general-ledger|总账]]里各账户的余额分借贷两栏列出来，发现两栏合计恰好相等。

这张表叫**试算平衡表**。为什么还有一笔成本没入账，借贷两栏就已经平了？

## 定义

**试算平衡表**（trial balance，TB）是把各账户的借方、贷方金额分别列出并加总，用来检查借贷是否平衡的表。比较同一时点各账户的借方余额合计和贷方余额合计，称为**余额试算平衡**。若比较的是同一期间的借贷发生额合计，称为**发生额试算平衡**。

## 例子

**调整前的余额.** 假设这家设计公司十二月刚成立，收到股东投入的 6 万元，存入银行。图纸交付并验收后，公司确认服务收入 12 万元和等额应收账款。客户随后汇来 5 万元。假设没有其他业务，不计税费，年底调整前的余额试算平衡表如下，单位为万元。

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

如果改看本月发生额，收回的 5 万元会分别计入银行存款的借方、应收账款的贷方。调整前，两栏发生额合计各为

$$
6+12+5=23\quad\text{（万元）}.
$$

余额表里的应收账款已经扣除了这笔回款，所以两栏合计各少了 5 万元。

外包商的制图费又在哪里？根据合同和验收记录，公司应付制图费 4 万元。这笔业务的成本和负债两边都还没记，因而上表看不出差额。

**调整和结转.** 编报前，公司借记服务成本 4 万元，贷记应付账款 4 万元。把这笔调整记入总账后，便可编制调整后的试算表。

![两栏各自的合计数在调整前为 18 万元，补记制图费后为 22 万元。调整后余额用来编报，年末结转损益后两栏又各为 18 万元。](#fig-1)
*左侧三个框列出试算表各栏合计，图中金额单位为万元。编制利润表时要用到结转前的收入和成本。*

年末结转时，服务收入和服务成本账户的余额都转为零，当年利润 8 万元转入未分配利润。结账后的借贷两栏合计又和调整前一样了，贷方却多了应付账款和未分配利润，少了服务收入。

## 性质

**只记反一边.** 假设手工过账时，制图费的借方记对了，应付账款却也记到了借方。与正确的试算表相比，借方多了 4 万元，贷方少了 4 万元。两栏差额为 8 万元，可以先找金额为差额一半的记录。

**整笔记反.** 再看客户汇来的 5 万元。假如误记为借记应收账款、贷记银行存款，试算仍然平衡。把下表与调整前的余额对照，金额单位为万元。

$$
\begin{array}{lrr}
&\text{正确余额}&\text{记反后}\\ \hline
\text{银行存款}&11&1\\
\text{应收账款}&7&17
\end{array}
$$

本应增加的银行存款被记成了减少，本应减少的应收账款反而增加。这两个余额各相差两倍的收款额。整笔漏记、重复入账、借贷双方同额记错或只记错科目，也都可能让两栏合计相等。几处不平的差错还可能恰好相抵。

**数字抄错.** 还可以统一以分为单位，检查两栏合计之差能否被 9 整除。十进制各位的位值 $1,10,100,\ldots$ 除以 9 都余 1，所以一个整数和它的各位数字之和除以 9，余数相同。调换两位数字或在末尾多写一个零都不改变数字之和。假如只有一边抄错，下面两种差额就都是 9 的倍数，单位为分。

$$
\begin{aligned}
72{,}000-27{,}000&=45{,}000,\\
180{,}000-18{,}000&=162{,}000.
\end{aligned}
$$

能整除只提供查错的线索。例如，漏记借方的 90 分，差额也能被 9 整除。

**费用漏记与少记.** 要核实一笔费用是否记足，还得看计提依据。Macy’s（`M`）在编制截至 2024 年 11 月 2 日的季度财务报表时，发现一项配送费计提异常。据公司 10-Q 季报附注 8，独立调查查明，一名员工故意错记应计费用并伪造佐证资料。从 2021 财年第四季度至 2024 财年第三季度，累计少计的配送费约为 1.51 亿美元。

## 关联

核实开头的制图费，可以把验收记录和合同单价与期后收到的账单[[reconciliation|核对]]。审计人员还可以按报表项目编制导引表（lead schedule），例如把试算表中几个固定资产账户的余额汇入固定资产导引表，并列明相应审计工作底稿的索引。

# trial balance

A design firm hires a subcontractor to do part of the drafting. The customer accepts all the drawings in December. By year-end the subcontractor's bill has yet to arrive and the firm has not recorded the cost. When the accountant lists the balances from the [[general-ledger|general ledger]] in debit and credit columns, the totals agree.

This list is a **trial balance**. Why do the columns balance when a cost is still missing?

## Definition

A **trial balance** (TB) lists amounts by account in debit and credit columns to check that the two totals agree. The columns may show the debit and credit balances at a given date or the total debits and credits posted during a period.

## Examples

**Unadjusted trial balance.** Suppose the firm started trading in December with CNY 60,000 paid into its bank account by the owners. On delivery and acceptance of the drawings, the firm recognized CNY 120,000 in service revenue and an equal receivable. The customer then paid CNY 50,000. Assume no other transactions and ignore taxes. The unadjusted balances at year-end are as follows, in CNY thousands.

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

Now compare total activity for the month. The collection appears as a debit to the bank account and a credit to receivables. Before adjustments, total debits and total credits, each in CNY thousands, are

$$
60+120+50=230.
$$

The receivables balance already reflects the deduction of the payment. That is why each column of balances totals CNY 50,000 less than its counterpart for activity.

Where is the subcontractor's fee? The contract and acceptance records establish a fee of CNY 40,000. Neither the cost nor the liability has been recorded, so their absence leaves the columns in balance.

**Adjusting and closing entries.** Before preparing the financial statements, the firm debits cost of services and credits accounts payable for CNY 40,000. The resulting balances appear in the adjusted trial balance.

![Each column totals CNY 180,000 before adjustment and CNY 220,000 after the drafting fee is accrued. The adjusted balances support financial reporting. Each column totals CNY 180,000 after closing.](#fig-1)
*The three boxes on the left show column totals. All amounts are in CNY thousands. The income statement uses revenue and costs before closing.*

Closing the revenue and cost accounts brings their balances to zero and transfers the CNY 80,000 profit to retained earnings. The post-closing totals match the unadjusted totals, but the credit column now includes accounts payable and retained earnings in place of service revenue.

## Properties

**One side reversed.** Suppose a bookkeeper posts the debit for the drafting fee correctly in a manual ledger but also debits accounts payable. Debits are CNY 40,000 too high and credits CNY 40,000 too low. With the columns CNY 80,000 apart, look for an entry equal to half the difference.

**Both sides reversed.** Suppose instead that the firm records the customer's CNY 50,000 payment as a debit to receivables and a credit to the bank account. The trial balance still balances. Compare the balances with the original table, in CNY thousands.

$$
\begin{array}{lrr}
&\text{Correct}&\text{Reversed}\\ \hline
\text{Bank}&110&10\\
\text{Receivables}&70&170
\end{array}
$$

A decrease replaces an increase, or vice versa, so each balance is off by twice the payment. Omitting or duplicating a whole entry, using the same wrong amount on both sides or posting to the wrong account on the correct side can also leave the totals equal. Several errors can offset one another.

**Transpositions and shifts.** Express the difference in fen (one fen is 0.01 yuan) and test whether it is divisible by 9. The place values $1,10,100,\ldots$ each leave a remainder of 1 when divided by 9. An integer and the sum of its digits therefore have the same remainder. Swapping digits or adding a zero at the end leaves this sum unchanged. When only one side is copied incorrectly, either error gives a difference divisible by 9.

$$
\begin{aligned}
72{,}000-27{,}000&=45{,}000,\\
180{,}000-18{,}000&=162{,}000.
\end{aligned}
$$

Divisibility is only a clue. Omitting a debit of 90 fen would also leave a difference divisible by 9.

**Understated expenses.** To test whether all costs have been recognized, examine the basis for each accrual. While preparing its financial statements for the quarter ended November 2, 2024, Macy’s (`M`) found a problem with delivery expenses in an accrual account. According to Note 8 to the Form 10-Q, an independent investigation found that an employee deliberately misstated accruals and falsified supporting documents. The employee concealed about USD 151 million of delivery expenses from the fourth quarter of fiscal 2021 through the third quarter of fiscal 2024.

## Connections

To check the drafting fee, [[reconciliation|reconcile]] the contract rates and acceptance records with the invoice received after year-end. Auditors can group trial balance amounts by financial statement line item on a lead schedule. A fixed asset lead schedule, for example, brings together balances from several asset accounts and cross-references the detailed working papers.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[>=Stealth, every node/.style={font=\small},stage/.style={draw=black!55,fill=black!3,rounded corners=3pt,minimum height=1.1cm,minimum width=3.55cm,align=center}]
\definecolor{sea}{HTML}{176455}
\definecolor{rust}{HTML}{92351D}
\node[stage] (b) at (0,2.35) {\textbf{调整前试算表}\\[2pt]借、贷各 18};
\node[stage,draw=sea,fill=teal!7] (a) at (0,0) {\textbf{调整后试算表}\\[2pt]借、贷各 22};
\node[stage] (c) at (0,-2.35) {\textbf{结账后试算表}\\[2pt]借、贷各 18};
\node[stage,minimum width=2.18cm,draw=rust,fill=orange!8] (f) at (4.6,0) {\textbf{利润表}\\[2pt]利润 8};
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
\node[stage,minimum width=2.18cm,draw=rust,fill=orange!8] (f) at (4.6,0) {\textbf{Income statement}\\[2pt]Profit 80};
\draw[->,sea,line width=.8pt] (b.south) -- node[right=3pt] {Accrue fee of 40} (a.north);
\draw[->,black!75,line width=.8pt] (a.south) -- node[right=3pt] {Close revenue and costs} (c.north);
\draw[->,rust,line width=.8pt] (a.east) -- node[above=1pt] {Report} (f.west);
\end{tikzpicture}
```
