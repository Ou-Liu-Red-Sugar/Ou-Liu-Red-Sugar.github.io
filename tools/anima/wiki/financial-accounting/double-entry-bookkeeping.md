+++
order = 1
catalog_order = 510
related = ["journal-entry", "chart-of-accounts", "trial-balance", "accrual-accounting", "three-statement-linkage"]
aliases = ["借贷记账法", "复式记账"]
keywords = ["Debit and Credit", "有借必有贷"]
passages = [
  { url = "/zh/notebook/three-financial-statements/#nb-e01-walkthrough", order = 306 },
  { url = "/zh/accounting/double-entry-debits-credits-coa/#ac-02-conservation-debit-credit", order = 328 },
  { url = "/zh/accounting/source-documents-ledgers-trial-balance/#ac-03-posting-chain", order = 333 },
]

[[sources]]
collection = "accounting"
url = "/zh/accounting/double-entry-debits-credits-coa/"
zh = "会计学原理：复式记账的守恒结构"
en = "Accounting: Conservation Structure of Double-Entry"

[[sources]]
collection = "notebook"
url = "/zh/notebook/three-financial-statements/"
zh = "NB-E01 · 三张财报与经营活动"
en = "NB-E01 · Three Statements and Operations"
[[references]]
author = "HKICPA"
title = "HKFRS 15 Revenue from Contracts with Customers"
url = "https://www.hkicpa.org.hk/ebook/HKSA_Members_Handbook_Master/volumeII/hkfrs15.pdf"
lang = "en"
locators = [
  { locator = "31 · Transfer of control", page = 15 },
  { locator = "106 · Contract liabilities", page = 27 },
  { locator = "108 · Receivables", page = 28 },
]

[[references]]
author = "HKICPA"
title = "HKAS 2 Inventories"
url = "https://www.hkicpa.org.hk/ebook/HKSA_Members_Handbook_Master/volumeII/hkas02.pdf"
lang = "en"
locators = [{ locator = "34 · Recognition as an expense", page = 13 }]
+++

# 复式记账与会计恒等式

香港一家公司开业当月赊购了 30 万港元的硬件，准备转售。货一入库，公司就多了 30 万港元的[[inventory|存货]]，也多了一笔等额的[[accounts-payable|应付账款]]。等到下月付清货款，银行存款和应付账款又会同时减少 30 万港元。

两笔业务都要记应付账款。购货时欠款增加，公司记在贷方。付款时欠款减少，公司就记在借方。

## 定义

**借方和贷方.**

采用**复式记账**时，每笔业务都要同时记入两个或更多相互联系的账户。在**借贷记账法**下，账户左栏为借方（debit，`Dr`），右栏为贷方（credit，`Cr`）。同一笔[[journal-entry|会计分录]]可以借记或贷记多个账户。无论涉及多少个账户，都要满足
$$
\sum\mathrm{Dr}=\sum\mathrm{Cr}.
$$

资产增加通常记借方，负债和所有者权益增加通常记贷方。减少时方向相反。赊购这批硬件时，公司借记存货、贷记应付账款，**会计恒等式**两边各增加 30 万港元。
$$
\text{资产}=\text{负债}+\text{所有者权益}.
$$

## 例子

**开业当月的四笔业务.**

公司开业当月还收到了 100 万港元股款和客户预付的 16 万港元咨询费。咨询服务下月才开始，公司收到的这笔钱暂时列作[[deferred-revenue|合同负债]]。

月底前，公司又卖出一部分硬件，售价 45 万港元，成本 21 万港元。买方收货时取得了控制权，公司当即确认 45 万港元收入。买方只付了 20 万港元，余款 30 天后到期，收款不附其他条件。公司把这 25 万港元记作[[accounts-receivable|应收账款]]。

## 性质

**月末结账.**

到月底，公司已将收到的三笔款项存入银行。它还没向供应商付款，也没开始提供咨询服务。以下金额以万港元计，不考虑税费。
$$
\begin{aligned}
\text{银行存款}&=100+16+20=136,\\
\text{负债}&=30+16=46,\\
\text{资产}&=136+25+(30-21)=170.
\end{aligned}
$$

资产合计中的 $30-21$ 是余货的成本。售出部分的成本已转入[[cost-of-goods-sold|销售成本]]。本月只有这笔销售产生利润。结账时，公司将[[net-income|净利润]] $45-21=24$ 转入留存收益。

![结账前，借方有资产 170 和销售成本 21，贷方有负债 46、股本 100 和收入 45，两边都是 191。结账后，销售成本与收入账户余额为零，净利润 24 转入留存收益。资产 170 等于负债 46 加权益 124。单位为万港元。](#fig-1)
*结账前后的账户余额合计（万港元）。收入与销售成本结清后，两者的差额计入留存收益。*

结账后，借方余额合计为什么少了 21？结账前，借方除了资产，还有销售成本。结账时归零的是销售成本账户。那批货在售出时就已转出，资产不会再减少一次。

## 关联

**试算平衡的局限.**

如果赊购时只登记了存货，[[trial-balance|试算平衡表]]上借方合计就会多出一笔货款。若把两边同时记反，借记应付账款、贷记库存商品，账上看起来就像退了货，借贷却依然平衡。

借贷相等也不能告诉我们，咨询费该算在哪个月。假如公司本月就借记合同负债、贷记收入，借贷仍然平衡。这笔提前确认的收入会使[[income-statement|利润表]]上的利润和[[balance-sheet|资产负债表]]上的权益各多计 16 万港元，负债则少计同样的金额。钱在预收时已经到账，将合同负债转为收入不会改变[[cash-flow-statement|现金流量表]]上的收款额。

## 补充

### 现购与赊购

如果公司当场用银行存款付清货款，就借记存货、贷记银行存款各 30 万港元。两个账户都属于资产，一增一减，资产总额不变。若先赊购，下月偿付时才贷记银行存款，借方则记应付账款，冲销原来的欠款。

### 借贷方向的口诀

销售商品时，为什么收入记贷方，销售成本记借方？收入增加利润，费用减少利润，两者通过利润影响权益。分配股利也会减少权益，但不计入费用。设期初和期末权益分别为 $E_0$ 和 $E_t$，股东本期净投入为 $I$（不含股利）。如果权益的其余变动只有收入 $R$、费用 $C$ 和股利 $D$，就有
$$
E_t=E_0+I+R-C-D.
$$
记期末资产为 $A_t$、负债为 $L_t$。将上式代入会计恒等式，把费用和股利移到左边，得到
$$
D+C+A_t=L_t+(E_0+I)+R.
$$

按等式中各类账户的英文名称取首字母，就得到借贷方向的口诀 **`DEALER`**。左边的股利（Dividends）、费用（Expenses）和资产（Assets）增加时通常记借方，右边的负债（Liabilities）、权益（Equity）和收入（Revenue）增加时通常记贷方。这里的 Equity 对应 $E_0+I$。本期收入、费用和股利已经单列，不应再把期末权益代入这一项。

使用口诀时还要留意[[contra-account|备抵账户]]。例如，固定资产增加记借方，抵减固定资产账面价值的累计折旧增加却记贷方。

### 四笔业务的会计分录

这家公司按香港财务报告准则编报。以下金额以万港元计。

1. **股东注资.** 借记银行存款 100，贷记股本 100。

2. **赊购硬件.** 借记库存商品 30，贷记应付账款 30。

3. **预收咨询费.** 借记银行存款 16，贷记合同负债 16。

4. **销售硬件.** 借记银行存款 20、应收账款 25，贷记营业收入 45。同时借记销售成本 21，贷记库存商品 21。

收入和成本的处理分别见 `HKFRS 15` 第 31、106、108 段及 `HKAS 2` 第 34 段。

### 银行的入账通知

股款到账时，公司借记银行存款，为什么银行发来的通知却写着 `Account Credited`？这笔存款是公司的资产，也是银行欠公司的钱。银行在自己的账上贷记相应的存款负债。

### 从总账核查收入

核查[[earnings-quality|盈利质量]]时，可以从[[general-ledger|总账]]里的咨询收入查到合同和服务记录。公司在结账日前提供了哪些服务？如果一项都没提供，当月就不能[[revenue-recognition|确认收入]]。

整笔漏记、重复入账、记错明细账户或误将日常费用[[capitalization-expensing|资本化]]，也都可能不影响借贷平衡。这些差错还得对照凭证和明细账查找。

# double-entry bookkeeping

In its first month, a Hong Kong company buys HKD 300,000 of hardware on credit for resale. When the goods arrive, [[inventory|inventory]] and [[accounts-payable|accounts payable]] both rise by HKD 300,000. When the company pays next month, its bank balance and the amount it owes will fall by the same amount.

Both entries affect Accounts Payable. The company credits the account when it incurs the debt and debits it when it pays.

## Definition

**Debits and credits.**

**Double-entry bookkeeping** records each transaction in two or more related accounts. A debit (`Dr`) goes on the left of an account and a credit (`Cr`) on the right. A [[journal-entry|journal entry]] may have several debits or credits. Across all the accounts in the entry,
$$
\sum\mathrm{Dr}=\sum\mathrm{Cr}.
$$

A debit normally increases an asset account, and a credit normally increases a liability or equity account. Decreases go on the opposite side. By debiting Inventory and crediting Accounts Payable, the company adds HKD 300,000 to each side of the **accounting equation**.
$$
\text{Assets}=\text{Liabilities}+\text{Equity}.
$$

## Examples

**Four transactions in the first month.**

Besides buying the hardware, the company receives HKD 1 million from shareholders for newly issued shares. A client prepays HKD 160,000 for consulting services that will start next month. Until the company performs the work, it reports the advance as a [[deferred-revenue|contract liability]].

Finally, the company sells hardware costing HKD 210,000 for HKD 450,000. The buyer takes control on delivery, so the company recognizes the full HKD 450,000 as revenue. The buyer pays HKD 200,000 on delivery. The company has an unconditional right to the balance, due in 30 days, and records HKD 250,000 in [[accounts-receivable|accounts receivable]].

## Properties

**Month-end closing.**

At month-end, the company has yet to pay the supplier or provide the consulting services. It has deposited the share proceeds, the advance and the cash collected on the sale. The figures below are in units of HKD 10,000 and ignore taxes.
$$
\begin{aligned}
\text{Bank}&=100+16+20=136,\\
\text{Liabilities}&=30+16=46,\\
\text{Assets}&=136+25+(30-21)=170.
\end{aligned}
$$

The last term, $30-21$, is the cost of inventory still on hand. The company has already recorded the $21$ for the goods it sold as [[cost-of-goods-sold|cost of sales]]. Only the sale affects profit this month. At closing, the company transfers [[net-income|net income]] of $45-21=24$ to retained earnings.

![In tens of thousands of Hong Kong dollars, assets of 170 and cost of sales of 21 balance liabilities of 46, capital of 100 and revenue of 45. Both sides total 191. Closing clears the income and expense accounts and adds 24 to retained earnings. Assets of 170 balance liabilities of 46 and equity of 124.](#fig-1)
*Account balances before and after closing, in units of HKD 10,000. The difference between revenue and cost of sales goes to retained earnings.*

Why do total debit balances fall by 21 at closing? Before closing, the total includes cost of sales as well as assets. Closing clears the expense account. The goods were removed from inventory at the time of sale, so assets do not fall a second time.

## Connections

**Limits of a trial balance.**

Posting only the inventory debit for the purchase would leave excess debits on the [[trial-balance|trial balance]]. Reversing both sides would debit Accounts Payable and credit Inventory, much as a purchase return would. The entry still balances.

A balanced entry does not tell us when to recognize the consulting fee. Debiting Contract Liability and crediting Revenue in the month of receipt would balance. Recognizing the fee before any work has been done would overstate profit on the [[income-statement|income statement]] and equity on the [[balance-sheet|balance sheet]] by HKD 160,000 each and understate liabilities by the same amount. The cash came in when the company received the advance. The second entry changes neither assets nor the cash receipts on the [[cash-flow-statement|cash flow statement]].

## Supplements

### Paying on delivery or buying on credit

If the company pays on delivery, it debits Inventory and credits Bank for HKD 300,000. One asset rises and another falls, leaving total assets unchanged. If it buys on credit, it credits Bank only when it pays the following month. The corresponding debit clears the amount owed in Accounts Payable.

### The DEALER mnemonic

Why credit revenue and debit cost of sales? Revenue increases profit and expenses reduce it. Both affect equity through profit. Dividends also reduce equity, but they are distributions to shareholders and do not reduce profit. Let $E_0$ and $E_t$ be opening and closing equity and $I$ net owner contributions excluding dividends. If the only other changes in equity are revenue $R$, expenses $C$ and dividends $D$, then
$$
E_t=E_0+I+R-C-D.
$$
Write $A_t$ for closing assets and $L_t$ for closing liabilities. Substitute for equity in the accounting equation and move expenses and dividends to the left to obtain
$$
D+C+A_t=L_t+(E_0+I)+R.
$$

The initials of the account categories in this order spell **`DEALER`**. Dividends, expenses and assets normally increase with debits. Liabilities, equity and revenue normally increase with credits. Here Equity stands for $E_0+I$. Using closing equity in that position would count the effects of revenue, expenses and dividends twice.

A [[contra-account|contra account]] normally carries a balance on the opposite side from the account it offsets. For instance, a debit increases the cost recorded for equipment, but a credit increases accumulated depreciation.

### Journal entries for the four transactions

The company reports under Hong Kong Financial Reporting Standards. Amounts are in units of HKD 10,000. The sale requires two entries on delivery, one to recognize revenue and one to expense the carrying amount of the goods sold.

1. **Share issue.** Debit Bank 100 and credit Share Capital 100.

2. **Purchase on credit.** Debit Inventory 30 and credit Accounts Payable 30.

3. **Consulting advance.** Debit Bank 16 and credit Contract Liability 16.

4. **Sale.** Debit Bank 20 and Accounts Receivable 25, and credit Revenue 45. Debit Cost of Sales 21 and credit Inventory 21.

For revenue and the cost of inventory sold, see `HKFRS 15`, paragraphs 31, 106 and 108, and `HKAS 2`, paragraph 34.

### A credit on the bank statement

The company debits Bank when the share proceeds arrive. Why does the bank's notice say `Account Credited`? The deposit is an asset to the company but a liability to the bank. The bank credits the deposit liability on its own books.

### Tracing revenue back to the work performed

To assess [[earnings-quality|earnings quality]], trace consulting revenue in the [[general-ledger|general ledger]] to the contract and the records of work performed. What services had the company provided by month-end? If it had provided none, [[revenue-recognition|revenue recognition]] would be premature.

Omitted or duplicate entries, postings to the wrong account and improper [[capitalization-expensing|capitalization]] of routine expenses can also leave debits and credits equal. To find these errors, compare the entries with supporting documents and subsidiary ledgers.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[>=Stealth,every node/.style={font=\small,align=center},box/.style={draw=teal!70!black,fill=teal!5,rounded corners=3pt,minimum width=2.92cm,minimum height=2.36cm}]
  \node[box] (dr) at (0,0) {\textbf{借方} $191$\\[4pt]资产 $170$\\销售成本 $21$};
  \node[box] (cr) at (3.68,0) {\textbf{贷方} $191$\\[4pt]负债 $46$\\股本 $100$\\收入 $45$};
  \node[box,fill=teal!12,minimum height=1.54cm] (a) at (0,-4.3) {资产\\[2pt]$170$}; \node[box,fill=teal!12,minimum height=1.54cm] (le) at (3.68,-4.3) {负债 $46$\\权益 $124$\\[2pt]$46+124=170$};
  \node at (1.84,0) {$=$}; \node at (1.84,-4.3) {$=$};
  \draw[->,thick,teal!65!black] (dr.south) -- node[fill=white] {结转销售成本\\[1pt]$-21$} (a.north); \draw[->,thick,teal!65!black] (cr.south) -- node[fill=white] {结转收入\\[1pt]$-45$\\[1pt]转入利润 $+24$} (le.north);
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[>=Stealth,every node/.style={font=\small,align=center},box/.style={draw=teal!70!black,fill=teal!5,rounded corners=3pt,minimum width=2.92cm,minimum height=2.36cm}]
  \node[box] (dr) at (0,0) {\textbf{Debit} $191$\\[4pt]Assets $170$\\Cost of sales $21$};
  \node[box] (cr) at (3.68,0) {\textbf{Credit} $191$\\[4pt]Liabilities $46$\\Share capital $100$\\Revenue $45$};
  \node[box,fill=teal!12,minimum height=1.54cm] (a) at (0,-4.3) {Assets\\[2pt]$170$}; \node[box,fill=teal!12,minimum height=1.54cm] (le) at (3.68,-4.3) {Liabilities $46$\\Equity $124$\\[2pt]$46+124=170$};
  \node at (1.84,0) {$=$}; \node at (1.84,-4.3) {$=$};
  \draw[->,thick,teal!65!black] (dr.south) -- node[fill=white] {Close expense\\[1pt]$-21$} (a.north); \draw[->,thick,teal!65!black] (cr.south) -- node[fill=white] {Close revenue\\[1pt]$-45$\\[1pt]Add profit $+24$} (le.north);
\end{tikzpicture}
```
