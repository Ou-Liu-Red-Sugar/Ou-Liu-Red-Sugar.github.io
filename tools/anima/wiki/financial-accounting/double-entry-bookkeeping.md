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
+++

# 复式记账与会计恒等式

公司赊购一批商品，货已验收入库，货款下月才付。入库的商品增加了公司的资产，尚未付清的货款也使负债增加了相同的金额。要把这笔业务记全，就得同时登记库存商品和[[accounts-payable|应付账款]]。

到了下月，公司用银行存款付清货款。这次减少的是银行存款和应付账款。同一个应付账款账户，赊购时记在贷方，付款时记在借方。

## 定义

采用**复式记账**，每笔经济业务都要同时记入两个或更多相互联系的账户。在**借贷记账法**下，账户左栏为借方（debit，`Dr`），右栏为贷方（credit，`Cr`）。同一笔[[journal-entry|会计分录]]可以涉及多个借方或贷方账户，两方的金额合计满足
$$
\sum\mathrm{Dr}=\sum\mathrm{Cr}.
$$

**会计恒等式.** 在同一时点 $t$，企业的资产 $A_t$、负债 $L_t$ 和所有者权益 $E_t$ 满足
$$
A_t=L_t+E_t.
$$
资产增加通常记借方，负债和所有者权益增加通常记贷方。减少时方向相反。

## 例子

香港一家新公司首月发生下列四笔业务，金额以万港元计。假设公司按香港财务报告准则编报，不计税费。

1. **股东注资.** 股东把认购股份的款项汇入公司账户。公司借记银行存款 $100$，贷记股本 $100$。银行通知上写的 `Account Credited` 指银行自己的账。存款是公司的资产，也是银行欠公司的钱，所以银行贷记相应的存款负债。

2. **赊购商品.** 公司购进一批待售的硬件，验收入库，约定下月付款。借记库存商品 $30$，贷记应付账款 $30$。

3. **预收咨询费.** 客户按合同预付 $16$，咨询服务下月才开始。公司还欠客户这项服务，借记银行存款 $16$，贷记[[deferred-revenue|合同负债]] $16$。

4. **销售商品.** 公司售出部分硬件，交货时客户取得控制权。售价 $45$，当场收到 $20$，余款 30 天后到期，收款不附其他条件。公司借记银行存款 $20$、[[accounts-receivable|应收账款]] $25$，贷记营业收入 $45$。售出的硬件也要从库存中转出，借记销售成本 $21$，贷记库存商品 $21$。

月末还剩下哪些资产？
$$
\underbrace{136}_{\text{银行存款}}+\underbrace{25}_{\text{应收账款}}+\underbrace{(30-21)}_{\text{库存商品}}=170.
$$
假设没有其他收入和费用，月末结账时公司将利润 $45-21=24$ 转入留存收益。

![结账前，借方有资产 170 和销售成本 21，贷方有负债 46、股本 100 和收入 45，两边都是 191。结账后，销售成本与收入账户余额为零，净利润 24 转入留存收益。资产 170 等于负债 46 加权益 124。单位为万港元。](#fig-1)
*结账前后的账户余额合计（万港元）。收入与销售成本结清后，两者的差额计入留存收益。*

结账前，借方余额中还包括本月的销售成本。结账时，销售成本账户的余额归零。库存商品在售出时就已转出，资产不会再减少一次。

收入和成本的处理分别见 `HKFRS 15` 第 31、106、108 段及 `HKAS 2` 第 34 段。

## 性质

**收入和费用的借贷方向.** 收入增加利润，因而增加权益。费用和分配给股东的股利都会减少权益，但只有费用扣减利润。设期初权益为 $E_0$，股东本期净投入为 $I$（不含股利）。如果权益的其余变动只有收入 $R$、费用 $C$ 和股利 $D$，就有
$$
E_t=E_0+I+R-C-D.
$$
代入会计恒等式，把费用和股利移到左边，得到
$$
D+C+A_t=L_t+(E_0+I)+R.
$$

借贷方向的口诀 **`DEALER`** 就按这个次序排列。左边的股利（Dividends）、费用（Expenses）和资产（Assets）通常借记增加，右边的负债（Liabilities）、权益（Equity）和收入（Revenue）通常贷记增加。累计折旧等[[contra-account|备抵账户]]的记账方向与所抵减的账户相反。

**试算平衡的局限.** 如果赊购时只登记了存货，[[trial-balance|试算平衡表]]上借方合计就会多出一笔货款。若把两边同时记反，借记应付账款、贷记库存商品，账上看起来就像退了货，借贷却依然平衡。整笔漏记、重复入账、串户或误将日常费用[[capitalization-expensing|资本化]]也可能通过试算。

## 关联

核查[[earnings-quality|盈利质量]]时，可以从[[general-ledger|总账]]里查一笔收入对应的借方。假如公司收到咨询费当月就借记合同负债、贷记收入，分录也能平衡。公司还没开始提供服务，这样记账会使[[income-statement|利润表]]上的利润和[[balance-sheet|资产负债表]]上的权益各多计 16 万港元，负债则少计同样的金额。这笔钱只在预收时流入，提前确认收入既不增加资产，也不改变[[cash-flow-statement|现金流量表]]上的收款额。

# double-entry bookkeeping

A company takes delivery of merchandise and agrees to pay the supplier next month. Inventory increases by the purchase price, and the amount owed to the supplier increases by the same amount. Recording the purchase requires an entry in both Inventory and [[accounts-payable|Accounts Payable]].

When the company pays by bank transfer the following month, its bank balance and the amount it owes both fall. The company credits Accounts Payable on purchase and debits the same account on payment.

## Definition

**Double-entry bookkeeping** records each transaction in two or more related accounts. A debit (`Dr`) goes on the left of an account and a credit (`Cr`) on the right. A [[journal-entry|journal entry]] may have several debits or credits, provided that
$$
\sum\mathrm{Dr}=\sum\mathrm{Cr}.
$$

**Accounting equation.** At any date $t$, a company's assets $A_t$, liabilities $L_t$ and equity $E_t$ satisfy
$$
A_t=L_t+E_t.
$$
An increase in assets normally takes a debit. Increases in liabilities and equity normally take credits. Decreases go on the opposite side.

## Examples

A new Hong Kong company applies Hong Kong Financial Reporting Standards. It has four transactions in its first month. Amounts are in units of HKD 10,000. Ignore taxes.

1. **Share issue.** A shareholder wires the subscription money. The company debits Bank $100$ and credits Share Capital $100$. Why does the bank's notice say `Account Credited`? The deposit is an asset to the company but a liability to the bank. The bank credits that liability on its own books.

2. **Credit purchase.** The company takes delivery of hardware for resale, payable next month. It debits Inventory $30$ and credits Accounts Payable $30$.

3. **Advance payment.** A client prepays $16$ for consulting services due to start next month. The company still owes the service, so it debits Bank $16$ and credits [[deferred-revenue|Contract Liability]] $16$.

4. **Sale.** A customer takes control of some of the hardware on delivery. Of the price of $45$, the customer pays $20$ immediately. The balance is due in 30 days with no further conditions. The company debits Bank $20$ and [[accounts-receivable|Accounts Receivable]] $25$ and credits Revenue $45$. To remove the goods sold from inventory, it debits Cost of Sales $21$ and credits Inventory $21$.

What assets remain at month-end?
$$
\underbrace{136}_{\text{Bank}}+\underbrace{25}_{\text{Receivables}}+\underbrace{(30-21)}_{\text{Inventory}}=170.
$$
With no other income or expenses, the company closes the accounts and transfers profit of $45-21=24$ to retained earnings.

![In tens of thousands of Hong Kong dollars, assets of 170 and cost of sales of 21 balance liabilities of 46, capital of 100 and revenue of 45. Both sides total 191. Closing clears the income and expense accounts and adds 24 to retained earnings. Assets of 170 balance liabilities of 46 and equity of 124.](#fig-1)
*Account balances before and after closing, in units of HKD 10,000. The difference between revenue and cost of sales goes to retained earnings.*

Before closing, the debit balances include cost of sales. Closing clears that expense account. The goods left inventory at the time of sale, so assets do not fall a second time.

For revenue and the cost of inventory sold, see `HKFRS 15`, paragraphs 31, 106 and 108, and `HKAS 2`, paragraph 34.

## Properties

**Debits and credits for income and expenses.** Revenue increases profit and hence equity. Expenses and dividends both reduce equity, but only expenses reduce profit. Let $E_0$ be opening equity and $I$ net owner contributions excluding dividends. If the only other changes in equity are revenue $R$, expenses $C$ and dividends $D$, then
$$
E_t=E_0+I+R-C-D.
$$
Substitute into the accounting equation and move expenses and dividends to the left to obtain
$$
D+C+A_t=L_t+(E_0+I)+R.
$$

The mnemonic **`DEALER`** follows this order. Dividends, expenses and assets normally increase with debits. Liabilities, equity and revenue normally increase with credits. A [[contra-account|contra account]] such as accumulated depreciation has the opposite normal balance to the account it offsets.

**Limits of a trial balance.** Posting only the inventory debit for the purchase would leave excess debits on the [[trial-balance|trial balance]]. Reversing both sides would debit Accounts Payable and credit Inventory, much as a purchase return would. The entry still balances. Omissions of entire entries, duplicates, postings to the wrong account and improper [[capitalization-expensing|capitalization]] of routine expenses can also escape detection.

## Connections

To assess [[earnings-quality|earnings quality]], trace a revenue credit in the [[general-ledger|general ledger]] to its corresponding debit. Suppose the company debits Contract Liability and credits Revenue in the month it receives the consulting fee. The entry balances, yet the work has not begun. Profit on the [[income-statement|income statement]] and equity on the [[balance-sheet|balance sheet]] are each overstated by HKD 160,000, and liabilities are understated by the same amount. Cash came in once, on receipt of the advance. Recognizing revenue early changes neither assets nor the receipts on the [[cash-flow-statement|cash flow statement]].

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
