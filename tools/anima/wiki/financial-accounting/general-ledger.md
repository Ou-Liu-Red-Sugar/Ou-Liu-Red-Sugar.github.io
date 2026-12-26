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
locators = [{ locator = "Paragraphs 31–38 and 105–108. Compare Example 14, IE69–IE72, where there is a right to payment." }]

[[references]]
author = "IFRS Community"
title = "Contract Assets and Contract Liabilities (IFRS 15)"
url = "https://ifrscommunity.com/knowledge-base/ifrs-15-contract-assets-and-contract-liabilities/"
lang = "en"
locators = [{ locator = "Contract liability and trade receivable, 21 June 2025" }]
+++

# 总分类账

一家香港顾问公司十二月预收了一笔咨询费。翻开公司的**总分类账**，在银行存款账户的借方和合同负债账户的贷方，各能找到这笔 40 万港元的记录。

这两行记录表明，钱已经到账，约定的服务还有待提供。至于咨询费总计多少，余款什么时候到期，单看这笔分录还不知道。

## 定义

**总分类账**（简称**总账**，general ledger，GL）是按总分类科目设置账户，分类登记经济业务的账簿。企业根据[[chart-of-accounts|会计科目表]]开设账户。每个账户分别列示期初余额、本期借方和贷方发生额、期末余额。

## 例子

**合同约定.** 查阅合同可知，客户以 120 万港元委托顾问公司出具一份报告。预付款抵扣总价，公司交付报告时，余款 80 万港元到期。

假设客户在收到报告前还不能从顾问的工作中受益，也不控制编写中的报告。再假设根据合同和适用法律，顾问公司在此期间无权就已完成的工作收取报酬。依照《香港财务报告准则》第 15 号，公司要等到客户取得报告的控制权才确认收入。

**三个月的记录.** 公司在次年一月交付报告，客户当天取得控制权，二月付清余款。下表只列总账中与这份合同的收款和收入确认有关的发生额，单位为万港元。

$$
\begin{array}{lccc}
 &\text{十二月}&\text{一月}&\text{二月}\\ \hline
\text{银行存款}&\text{借}\,40&0&\text{借}\,80\\
\text{合同负债}&\text{贷}\,40&\text{借}\,40&0\\
\text{应收账款}&0&\text{借}\,80&\text{贷}\,80\\
\text{服务收入}&0&\text{贷}\,120&0
\end{array}
$$

顺着应收账款这一行看，这份合同在十二月底和二月底的应收余额都是零。十二月底，公司尚未交付报告，还不能无条件地向客户收取余款。到了二月底，客户已经结清了这笔应收款。

## 性质

**账户余额.** 为了用同一个式子核对借方余额和贷方余额，记借方余额为正数，贷方余额为负数。设某账户期初和期末的余额分别为 $B_0$、$B_1$，本期借、贷方发生额分别为 $D$、$C$，则

$$
B_1=B_0+D-C.
$$

假设公司没有其他合同负债。十二月末的贷方余额结转到次年一月，成为一月的期初余额。交付报告后，这项义务已经履行。一月末，合同负债余额为

$$
-40+40-0=0\quad\text{（万港元）}.
$$

**总账与明细账.** 公司为每个客户分别记账时，应收账款总账账户汇总各客户的欠款，起着控制账户（control account，也称统驭账户）的作用。把截至同一天的业务全部[[posting|过账]]后，所属[[subsidiary-ledger|明细账]]中各客户的余额合计应与控制账户余额相符。

## 关联

把同一时点各总账账户的余额按借贷方向列在一起，就可以编制[[trial-balance|余额试算平衡表]]。若要核对[[three-statement-linkage|利润表和现金流量表]]，还得查各月的发生额。例中的一月有服务收入，却没有收到这份合同的款项。

# general ledger

In December a Hong Kong consultancy receives an advance on a consulting fee. Its **general ledger** shows a debit of HKD 400,000 to the bank account and a credit of the same amount to contract liabilities.

The two amounts tell us how much the company received and that it still owes the customer a service. They do not tell us the full contract price or when the balance falls due.

## Definition

The **general ledger** (GL) is the set of accounts in which a business records transactions by category. The business sets up its accounts using its [[chart-of-accounts|chart of accounts]]. Each account shows an opening balance, debit and credit activity for the period, and a closing balance.

## Examples

**Contract terms.** The contract calls for a single report for HKD 1.2 million. The advance counts towards the price. The remaining HKD 800,000 falls due on delivery.

Assume the customer receives no benefit from the work until it receives the report and does not control the report in progress. Neither the contract nor applicable law gives the consultancy an enforceable right to payment for work completed to date as it prepares the report. Under HKFRS 15, the company recognises revenue when the customer obtains control of the report.

**Three months of ledger activity.** The company delivers the report in January of the following year. The customer takes control on delivery and pays in February. The table shows only the ledger activity relating to receipts and revenue recognition for this contract, in HKD thousands. The liability is the advance received from the customer.

$$
\begin{array}{lccc}
 &\text{Dec}&\text{Jan}&\text{Feb}\\ \hline
\text{Bank}&\text{Dr}\,400&0&\text{Dr}\,800\\
\text{Liability}&\text{Cr}\,400&\text{Dr}\,400&0\\
\text{Receivables}&0&\text{Dr}\,800&\text{Cr}\,800\\
\text{Revenue}&0&\text{Cr}\,1{,}200&0
\end{array}
$$

Read across the receivables row. The amount receivable under this contract is zero at both the end of December and the end of February. In December the company still has to deliver the report to earn the right to the balance. By the end of February the customer has settled the receivable.

## Properties

**Account balances.** Give debit balances a positive sign and credit balances a negative sign. For an account with opening and closing balances $B_0$ and $B_1$, total debits $D$ and total credits $C$ for the period,

$$
B_1=B_0+D-C.
$$

Assume the company has no other contract liabilities. December's closing credit balance carries forward as January's opening balance. Delivery of the report fulfils the obligation. In HKD thousands, the closing balance in January is

$$
-400+400-0=0.
$$

**Control accounts.** When the company keeps individual customer accounts, the trade receivables account in the general ledger serves as a control account for them. Once all transactions through the same date have been [[posting|posted]], the customer balances in the corresponding [[subsidiary-ledger|subledger]] should add up to the control account balance.

## Connections

A [[trial-balance|trial balance]] lists the debit and credit balances of the general ledger accounts at a common date. To [[three-statement-linkage|reconcile profit with cash flow]], examine the activity during each period. In January the consulting contract generated revenue but no cash receipts.
