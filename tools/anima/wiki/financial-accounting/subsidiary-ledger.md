+++
order = 22
catalog_order = 581
related = ["general-ledger", "chart-of-accounts", "reconciliation", "accounts-receivable", "accounts-payable", "inventory"]
aliases = ["明细账", "明细分类账簿", "Subledger"]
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
locators = [{ locator = "Explanatory Note and Item 7, pp. 34–35, 2021 segment operating profit adjustments" }]

[[references]]
author = "US Securities and Exchange Commission"
title = "In the Matter of Archer-Daniels-Midland Company, Vince Macciocchi, and Ray Young"
url = "https://www.sec.gov/files/litigation/admin/2026/33-11403.pdf"
lang = "en"
locators = [{ locator = "Release No. 33-11403, January 27, 2026, Sections II, III (paragraphs 30–35) and IV.E" }]

[[references]]
author = "中国注册会计师协会"
title = "《中国注册会计师审计准则第 1312 号——函证》应用指南（2023 年 4 月 4 日修订）"
url = "https://cicpa.org.cn/xxfb/tzgg/202304/W020230410260829914284.pdf"
lang = "zh"
locators = [{ locator = "第 1–2、18 段" }]
+++

# 明细分类账

公司向客户甲催收货款，甲说十月已经付过一笔。那笔钱抵了哪张发票？还有多少没付？翻开应收账款的**明细分类账**，找到甲的账户，就能逐笔核对原来的货款和后来的回款。

## 定义

**明细分类账**（简称**明细账**，subsidiary ledger 或 subledger）是按客户、供应商、存货品种等核算对象设置明细账户，记录各项增减和余额的账簿。同一个[[general-ledger|总账]]账户可以对应多个明细账户。

## 例子

**客户明细.** 假设一家中国内地企业在 2025 年 6 月向甲赊销货物，交货时已取得无条件收款权。合同约定货款于 7 月 31 日到期。甲在十月汇款时指明了要冲抵的发票。下表是甲的明细账摘录，金额单位为万元，不计税费和减值。

$$
\begin{array}{lrrr}
\text{摘要}&\text{借方}&\text{贷方}&\text{借方余额}\\ \hline
\text{六月赊销}&120&0&120\\
\text{十月收款}&0&30&90
\end{array}
$$

这笔回款只抵了一部分货款。双方没有改变付款期限，到 12 月 31 日，余款按原到期日计算，已逾期五个月。账龄表若从六月的交易日算起，列出的就是这笔账挂了多久。

## 性质

**总账与明细账核对.** 假设企业把另一位客户乙汇来的 15 万元也先贷记应收账款。年末重分类前，客户往来明细中只有甲和乙有余额。把借方余额记作正数，贷方余额记作负数。待相关业务全部过账，按同一范围、币种和截止日[[reconciliation|对账]]时，总账控制账户余额 $G$ 应等于所属各明细账户余额 $b_i$ 之和。本例中

$$
G=\sum_i b_i=90-15=75\quad\text{（万元）}.
$$

**报表列示.** 企业能据此把应收账款列为 75 万元吗？查阅乙的订单和付款说明，得知这笔钱是预付货款，企业尚未交货。企业有权向甲收取 90 万元，同时还要向乙交货。按中国企业会计准则，编表时应把乙的贷方余额重分类，分别列示[[accounts-receivable|应收账款]] 90 万元和[[deferred-revenue|合同负债]] 15 万元。若经核实是乙误汇了款，企业无须交货，就应把这笔钱记为应退给乙的款项。

**分部间交易.** 核对客户往来时，要查每笔收款记在谁的名下。核对分部利润时，也要查分部间的结算价如何影响买卖双方的利润。Archer-Daniels-Midland Company（`ADM`）在 2023 财年年报修订版中列出了各分部营业利润的更正数。以下为 2021 年的调整，单位为 M 美元。

$$
\begin{array}{lr}
\text{Ag Services and Oilseeds}&+24\\
\text{Carbohydrate Solutions}&+35\\
\text{Nutrition}&-59\\ \hline
\text{合计}&0
\end{array}
$$

三个分部合计数没变，Nutrition 的营业利润却调减了 5,900 万美元。要查其中一笔调整的来由，可以把返利明细与原合同对照。

美国证券交易委员会（SEC）在 2026 年 1 月的和解令中指出，Nutrition 在 2021 年获得一笔 2,070 万美元的返利。原合同没有这项约定，`ADM` 也未举证说明独立第三方会按相同条件成交。`ADM` 曾披露，分部间销售按接近市价的金额入账。这笔返利使实际结算价偏离了市价。和解令要求 `ADM` 支付 4,000 万美元民事罚款。

## 关联

**应收账款函证.** 注册会计师可以从应收账款明细账中选取客户，向对方函证年末余额。客户没有回函时，可以检查期后收款、货运单据和临近年末的销售记录，再与明细账核对。

**存货明细.** 同一个品种可能分放在几个仓库。要查哪个仓库还有货，[[inventory|存货]]明细账就得按仓库记录收发数量和结存数量。若要查已收货、尚未收到发票的采购项目，可以查看收货与发票清算账户（goods receipt/invoice receipt，GR/IR），逐项比对采购订单下的收货和收票记录。

# subsidiary ledger

A company asks Customer A to settle an invoice. A says it already made a payment in October. Which invoice did that payment cover, and how much is still due? A's account in the receivables **subsidiary ledger** shows the charges and the payments applied to them.

## Definition

A **subsidiary ledger**, or **subledger**, records movements and balances in individual accounts for customers, suppliers, inventory items or other units of record. Several such accounts can relate to a single control account in the [[general-ledger|general ledger]].

## Examples

**Customer accounts.** A mainland Chinese company sold goods to A on credit in June 2025. It obtained an unconditional right to payment on delivery. The invoice was due on July 31. A's remittance advice in October identified this invoice. The following extract from A's account is in CNY thousands. Ignore taxes and impairment.

$$
\begin{array}{lrrr}
&\text{Debit}&\text{Credit}&\text{Balance}\\ \hline
\text{June sale}&1{,}200&0&1{,}200\\
\text{Oct. receipt}&0&300&900
\end{array}
$$

Both balances are debits. The payment settled only part of the invoice, and the original due date still applied. On December 31 the remainder was five months overdue. An aging report based on transaction dates would instead show the time since the sale in June.

## Properties

**Reconciliation.** Suppose the company initially credits a payment of CNY 150,000 from Customer B to trade receivables. Only A and B have outstanding balances before year-end reclassification. Use positive signs for debit balances and negative signs for credit balances. To [[reconciliation|reconcile the accounts]], first check that all transactions have been posted. The control balance $G$ should equal the sum of the individual balances $b_i$ for the same accounts, currency and cutoff. In CNY thousands,

$$
G=\sum_i b_i=900-150=750.
$$

**Presentation.** Can the company report CNY 750,000 in receivables? The order and remittance advice show that B paid in advance for goods the company has yet to deliver. The company has a right to cash from A and owes goods to B. Under Chinese Accounting Standards for Business Enterprises, it reclassifies B's credit balance and reports [[accounts-receivable|receivables]] of CNY 900,000 and a [[deferred-revenue|contract liability]] of CNY 150,000 separately. If B transferred the money by mistake and the company's only obligation is to return it, the company records a payable to B.

**Intersegment transactions.** Just as collections staff check which customer a payment belongs to, segment analysts check how internal prices affect the profits of the buying and selling segments. In its amended 2023 Form 10-K, Archer-Daniels-Midland Company (`ADM`) reported the following adjustments to segment operating profit for 2021, in USD millions.

$$
\begin{array}{lr}
\text{Ag Services and Oilseeds}&+24\\
\text{Carbohydrate Solutions}&+35\\
\text{Nutrition}&-59\\ \hline
\text{Total}&0
\end{array}
$$

Total segment operating profit was unchanged, yet Nutrition's fell by USD 59 million. To investigate an individual adjustment, compare the rebate records with the original agreements.

In its January 2026 settlement order, the US Securities and Exchange Commission (SEC) identified a rebate of USD 20.7 million to Nutrition in 2021. The sales contracts made no provision for it, and `ADM` supplied no evidence of comparable terms between independent parties. The adjustment was inconsistent with the company's disclosure that it recorded intersegment sales at amounts approximating market prices. The order imposed a USD 40 million civil penalty on `ADM`.

## Connections

**External confirmations.** Auditors can use the receivables subledger to select customer balances for external confirmation at year-end. If a customer does not respond, the auditor can compare subsequent receipts, shipping documents and sales near year-end with the ledger entries.

**Inventory records.** When several warehouses hold the same item, an [[inventory|inventory]] subledger can track receipts, issues and quantities on hand at each location. To identify purchases for which goods have arrived but invoices have not, compare the entries in the goods receipt/invoice receipt (GR/IR) clearing account by purchase order line.
