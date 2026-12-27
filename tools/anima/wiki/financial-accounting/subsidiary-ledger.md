+++
order = 22
catalog_order = 581
related = ["general-ledger", "chart-of-accounts", "reconciliation", "accounts-receivable", "accounts-payable", "inventory"]
aliases = ["明细账", "明细分类账簿", "Subledger"]
keywords = ["客户明细账", "账龄", "aging report", "GR/IR", "应收账款函证"]
passages = [
  { url = "/zh/accounting/source-documents-ledgers-trial-balance/#ac-03-posting-chain", order = 337 },
]

[[sources]]
collection = "accounting"
url = "/zh/accounting/source-documents-ledgers-trial-balance/"
zh = "AC-03 · 原始凭证到试算平衡"
en = "AC-03 · From Source Documents to the Trial Balance"

[[references]]
author = "OpenStax"
title = "Principles of Accounting, Volume 1: Financial Accounting"
url = "https://openstax.org/books/principles-financial-accounting/pages/7-2-describe-and-explain-the-purpose-of-special-journals-and-their-importance-to-stakeholders"
lang = "en"
locators = [{ locator = "Section 7.2, Figures 7.13–7.14" }]

[[references]]
author = "Microsoft"
title = "Dynamics 365 Finance: Customer aging report"
url = "https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/customer-aging"
lang = "en"
locators = [{ locator = "Criteria, Aging as of and Balance as of" }]

[[references]]
author = "SAP"
title = "Reconcile GR/IR Accounts: Business Background"
url = "https://help.sap.com/docs/sap_s4hana_cloud_pe/651d8af3ea974ad1a4d74449122c620e/14bfe1818e1b4fec9f3e873599e2b754.html"
lang = "en"
locators = [{ locator = "Open items by purchase order item" }]

[[references]]
author = "财政部"
title = "企业会计准则第 14 号——收入"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/201709/t20170907_2694006.htm"
lang = "zh"
locators = [{ locator = "第四十一条" }]

[[references]]
author = "财政部"
title = "企业会计准则第 30 号——财务报表列报（2014 年修订）"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46218.htm"
lang = "zh"
locators = [{ locator = "第十一条，适用于例中 2025 年报表" }]

[[references]]
author = "Archer-Daniels-Midland Company"
title = "2023 Form 10-K/A"
url = "https://www.sec.gov/Archives/edgar/data/7084/000000708424000051/adm-20231231.htm"
lang = "en"
locators = [{ locator = "Note 17, pp. 107–108, segment operating profit as originally reported and as restated, 2021" }]

[[references]]
author = "US Securities and Exchange Commission"
title = "In the Matter of Archer-Daniels-Midland Company, Vince Macciocchi, and Ray Young"
url = "https://www.sec.gov/files/litigation/admin/2026/33-11403.pdf"
lang = "en"
locators = [{ locator = "Release No. 33-11403, January 27, 2026, II · Settlement", page = 1 }, { locator = "III, paragraphs 30–31 · Negotiations", page = 6 }, { locator = "III, paragraphs 32–35 · Amount and terms of the rebate", page = 7 }, { locator = "IV.E · Company penalty", page = 11 }]

[[references]]
author = "中国注册会计师协会"
title = "《中国注册会计师审计准则第 1312 号——函证》应用指南（2023 年 4 月 4 日修订）"
url = "https://cicpa.org.cn/xxfb/tzgg/202304/W020230410260829914284.pdf"
lang = "zh"
locators = [{ locator = "第 1–2 段，函证内容和被询证者", page = 1 }, { locator = "第 5 段，积极式函证", page = 2 }, { locator = "第 18–19 段，未回函时的替代程序", page = 5 }, { locator = "第 20 段，需要取得积极式询证函回函的情形", page = 6 }]
+++

# 明细分类账

公司向客户甲催收货款，甲说 10 月已经汇过一笔钱。那笔钱付的是哪张发票上的货款？还差多少？

## 定义

**按客户分户.**

**明细分类账**（简称**明细账**，subsidiary ledger 或 subledger）是按客户、供应商、存货品种等对象设置明细账户，分别记录各项增减和余额的账簿。同一个[[general-ledger|总账]]账户可以对应多个明细账户。比如[[accounts-receivable|应收账款]]可以按客户分户，[[accounts-payable|应付账款]]可以按供应商分户。

要查甲的这笔汇款，先在应收账款明细账里找到甲的账户，再核对付款说明和账上所列的发票号。

## 例子

**第 618 号发票的未付余额.**

2025 年 6 月 30 日，这家内地企业向甲赊销货物，当天交货，取得无条件收款权并登记入账。企业开出第 618 号发票，约定 7 月 31 日付款。甲 10 月汇款时，在付款说明上写的正是这个发票号。

假设甲期初没有欠款，年内也没有其他交易。下面是甲的明细账摘录，金额以万元计，不计税费和减值。

$$
\small\begin{array}{lrrr}
\text{618 号}&\text{借方}&\text{贷方}&\text{借方余额}\\ \hline
\text{6 月赊销}&120&0&120\\
\text{10 月收款}&0&30&90
\end{array}
$$

甲在 10 月付的是第 618 号发票的部分货款，到年末还欠 90 万元。双方没有改过付款期限，余款仍从原到期日算逾期天数。

## 性质

**年末的总账余额.**

甲欠企业的钱，在甲的明细账户上是借方余额。另一名客户乙也汇来一笔钱，入账后，乙的明细账户却有了 15 万元的贷方余额。假设年末重分类前，只有甲、乙两个账户有余额。

[[reconciliation|对账]]时，两本账的业务范围、币种和截止日要一致。把借方余额记作正数、贷方余额记作负数。有关业务全部[[posting|过账]]后，应收账款总账账户的余额 $G$ 应与各客户明细账户余额 $b_i$ 的合计数相符。本例中

$$
G=\sum_i b_i=90-15=75\quad\text{（万元）}.
$$

## 关联

**乙的贷方余额.**

75 万元是重分类前的总账余额。要确定[[balance-sheet|资产负债表]]上该列多少应收账款，还得查清乙为什么汇来这 15 万元。

乙的订单和汇款说明表明，这笔款是按合同预付的货款，企业尚未交货。向乙交货的义务不能抵减向甲收款的权利。按中国企业会计准则，企业编制 2025 年报表时应将乙的贷方余额重分类，分别列示应收账款 90 万元和[[deferred-revenue|合同负债]] 15 万元。

假如乙只是汇错了款，企业就没有向乙交货的义务。这 15 万元是应退给乙的款项。

## 补充

### 按仓库查存货，按订单核对收货和收票

同一种货物可能存放在几个仓库。要查每个仓库还剩多少，可以看按品种和仓库登记的[[inventory|存货]]明细账。

如果货物已经入库，要核实采购发票是否也已入账，就要换个查法。在 SAP 系统中，可以按采购订单逐行核对收货（goods receipt，GR）和收到发票（invoice receipt，IR）的记录。如果 GR/IR 清算科目下还有未清项目，可以再查收货单和发票等[[source-document|原始凭证]]，分清是发票尚未收到、已收到但未入账，还是两边入账的数量或金额有出入。

### 账龄和逾期天数

截至 2025 年 12 月 31 日，从 6 月 30 日入账日算起，第 618 号发票的未付余额已有 184 天账龄。从 7 月 31 日到期日算起，这笔钱已逾期 153 天。10 月的部分付款并未让余款的账龄从头算起。

### 应收账款函证

注册会计师可以按应收账款明细账选取客户，向客户发出积极式询证函，要求对方无论是否同意所列余额都直接回函。如果客户没有回函，注册会计师可以查验期后收款、货运单据和临近年末的销售记录。但若必要的证据只能从客户处取得，这些检查就不能代替回函。

### ADM 的分部利润调整

应收账款总账上的净额看不出乙为什么汇款。读[[segment-reporting|分部报告]]时，也会遇到只看合计数难以察觉的变动。两个分部之间的结算价变了，一个分部增加的利润可能正好抵掉另一个分部减少的利润。

Archer-Daniels-Midland Company（`ADM`）在 2023 财年年报修订版中列出了分部间定价调整对 2021 年各分部营业利润的影响。AS&O 和 CarbSol 分别指 Ag Services and Oilseeds 和 Carbohydrate Solutions，金额以 M 美元计。

$$
\small\begin{array}{lrrr}
\text{分部}&\text{原报数}&\text{调整额}&\text{重述数}\\ \hline
\text{AS\&O}&2{,}775&+24&2{,}799\\
\text{CarbSol}&1{,}283&+35&1{,}318\\
\text{Nutrition}&691&-59&632\\ \hline
\text{合计}&4{,}749&0&4{,}749
\end{array}
$$

要查 Nutrition 的营业利润为什么调减 5,900 万美元，得把分部间每笔结算的明细同合同核对。美国证券交易委员会（SEC）在 2026 年 1 月的和解令中列举了其中一笔。

SEC 认定，2021 年 AS&O 给了 Nutrition 一笔 2,070 万美元的返利。双方原有的销售合同并无这项约定，`ADM` 也没能举证说明独立第三方按市场条件交易时会作出类似调整。

`ADM` 曾披露，分部间销售按接近市价的金额入账。SEC 认定这笔交易的结算条件与披露不符。`ADM` 在未承认也未否认这些认定的情况下达成和解，和解令要求公司就全案支付 4,000 万美元民事罚款。

# subsidiary ledger

A company asks Customer A to settle an invoice. A says it made a payment in October. Which invoice was the payment applied to? How much is still due?

## Definition

**A separate account for each customer.**

A **subsidiary ledger**, or **subledger**, records transactions and balances in individual accounts for customers, suppliers or inventory items. Several accounts in a subledger can correspond to a single control account in the [[general-ledger|general ledger]]. For example, a business can keep separate customer accounts in the receivables subledger and separate supplier accounts in the [[accounts-payable|accounts payable]] subledger.

To trace the payment, find A’s account in the [[accounts-receivable|trade receivables]] subledger and match the invoice number on the remittance advice to the entry in the account.

## Examples

**The unpaid balance on invoice 618.**

On June 30, 2025, the company, based in mainland China, sold goods to A on credit. The company delivered the goods, obtained an unconditional right to payment and recorded the sale that day. Invoice 618 was due on July 31. A’s remittance advice in October identified invoice 618.

Suppose A had no opening balance and there were no other transactions with A that year. Both balances in the table are debits. Amounts are in CNY thousands. Ignore taxes and impairment.

$$
\small\begin{array}{lrrr}
\text{Invoice 618}&\text{Debit}&\text{Credit}&\text{Balance}\\ \hline
\text{June sale}&1{,}200&0&1{,}200\\
\text{Oct. receipt}&0&300&900
\end{array}
$$

A’s October payment covered only part of invoice 618, leaving CNY 900,000 unpaid at year-end. The parties did not change the due date, so the overdue period still runs from July 31.

## Properties

**The year-end control account balance.**

A’s account has a debit balance. A payment from Customer B has left a credit balance of CNY 150,000 in B’s account. Suppose A and B have the only nonzero balances in the receivables subledger before year-end reclassification.

To [[reconciliation|reconcile]] the two ledgers, use the same set of accounts, currency and cutoff date. Count debit balances as positive and credit balances as negative. Once all relevant entries have been [[posting|posted]], the control account balance $G$ should equal the sum of the individual balances $b_i$. In CNY thousands,

$$
G=\sum_i b_i=900-150=750.
$$

## Connections

**The credit in B’s account.**

The two ledgers agree. Can the company report the net balance of CNY 750,000 as trade receivables on the [[balance-sheet|balance sheet]]? The accountant first needs to establish what the company owes B.

The order and remittance advice show that B paid in advance for goods the company has yet to deliver. The obligation to deliver goods to B does not reduce the amount due from A. Under the Chinese Accounting Standards for Business Enterprises applicable to its 2025 financial statements, the company reclassifies B's credit balance and separately reports trade receivables of CNY 900,000 and a [[deferred-revenue|contract liability]] of CNY 150,000.

If B had transferred the money by mistake, the company's only obligation would be to return it. The company would then record a payable to B.

## Supplements

### Inventory by location and receipts by order line

The same item may be held at several locations. An [[inventory|inventory]] subledger that records receipts and issues by item and warehouse shows how much remains at each location.

In SAP, the accountant can check the goods receipt/invoice receipt (GR/IR) clearing account by purchase order line. An open item may reflect an invoice that has yet to arrive, an invoice received but not yet recorded, or a discrepancy in quantity or amount. Check the receiving report and invoice, if available, against the postings to see what the [[source-document|source documents]] support.

### Age and days past due

At December 31, 2025, the unpaid balance on invoice 618 was 184 days old, counting from the June 30 posting date. Counting from the July 31 due date, it was 153 days past due. The age of the remaining balance is still measured from June, even after the partial payment in October.

### Confirming a receivable with a customer

Auditors can select customers from the receivables subledger and send positive confirmation requests. These ask customers to reply directly to the auditor whether or not they agree with the balance. If a customer does not respond, the auditor can examine subsequent receipts, shipping documents and sales near year-end. Where essential evidence can come only from the customer, those checks cannot replace a response.

### Intersegment pricing at ADM

The control account balance alone cannot explain the credit in B’s account. A similar problem arises in [[segment-reporting|segment reporting]]. A change in the price charged by one segment to another can alter each segment’s profit without affecting their combined profit.

The amended 2023 Form 10-K of Archer-Daniels-Midland Company (`ADM`) shows how intersegment pricing adjustments affected 2021 segment operating profit. AS&O stands for Ag Services and Oilseeds, and CarbSol for Carbohydrate Solutions. Amounts are in USD millions.

$$
\small\begin{array}{lrrr}
\text{Segment}&\text{Original}&\text{Change}&\text{Restated}\\ \hline
\text{AS\&O}&2{,}775&+24&2{,}799\\
\text{CarbSol}&1{,}283&+35&1{,}318\\
\text{Nutrition}&691&-59&632\\ \hline
\text{Total}&4{,}749&0&4{,}749
\end{array}
$$

To investigate the USD 59 million reduction in Nutrition’s operating profit, an analyst would need to compare individual settlement records with the underlying agreements. A January 2026 settlement order from the US Securities and Exchange Commission (SEC) describes one such adjustment.

The SEC found that Nutrition received a USD 20.7 million rebate from AS&O in 2021. The original sales contracts did not provide for it, and `ADM` supplied no evidence that independent parties trading on market terms would have made a similar adjustment.

The SEC found that the transaction did not conform to `ADM`’s stated policy of recording intersegment sales at prices approximating market levels. `ADM` settled without admitting or denying those findings. The order imposed a USD 40 million civil penalty on the company for the case as a whole.
