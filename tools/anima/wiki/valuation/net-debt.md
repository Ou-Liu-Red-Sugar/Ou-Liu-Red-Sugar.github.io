+++
order = 23
catalog_order = 537
related = ["enterprise-value", "interest-coverage", "lease-accounting", "working-capital"]
aliases = ["净债务", "净有息负债"]
keywords = ["净现金", "净债务/EBITDA", "net debt to EBITDA", "net cash"]
passages = [
  { url = "/zh/notebook/debt-financing-cash-troughs/#nb-e05-solvency-ratios", order = 202 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/debt-financing-cash-troughs/"
zh = "NB-E05 · 债务、融资与现金低谷"
en = "NB-E05 · Debt, Financing and Cash Troughs"

[[references]]
author = "IFRS Foundation"
title = "Changes in financing liabilities—what does good disclosure look like?"
url = "https://www.ifrs.org/news-and-events/news/2019/02/feature-changes-in-financing-liabilities/"
lang = "en"
locators = [
  { locator = "Net debt reconciliation and IAS 7" },
]

[[references]]
author = "AT&T"
title = "Second Amended and Restated Credit Agreement, November 3, 2025"
url = "https://www.sec.gov/Archives/edgar/data/732717/000119312525262515/d935272dex101.htm"
lang = "en"
locators = [
  { locator = "§§ 1.01 and 5.03, Net Debt for Borrowed Money and Consolidated EBITDA" },
]

[[references]]
author = "AT&T"
title = "2025 Form 10-K"
url = "https://www.sec.gov/Archives/edgar/data/732717/000073271726000120/t-20251231.htm"
lang = "en"
locators = [
  { locator = "Item 7 and Note 11, Credit Facilities" },
]

[[references]]
author = "IFRS Interpretations Committee"
title = "Supply Chain Financing Arrangements—Reverse Factoring, December 2020"
url = "https://www.ifrs.org/content/dam/ifrs/supporting-implementation/agenda-decisions/2020/supply-chain-financing-arrangements-reverse-factoring-december-2020.pdf"
lang = "en"
locators = [
  { page = 1, locator = "Trade payables and other liabilities" },
  { page = 2, locator = "Terms and derecognition" },
]
+++

# 净负债

一家旅行预订平台账上有 40 亿美元现金，借款只有 35 亿美元。看起来，平台还清借款后还能剩下 5 亿美元。不过，账上有 30 亿美元是平台向住客代收、尚未付给酒店的房款。算**净负债**时，能把这笔钱也扣掉吗？

## 定义

**净负债**是某一时点的债务减去可抵扣资金后的余额。哪些项目可以相抵，取决于计算目的。

本文从偿债能力出发，按账面金额计算有息借款。流动部分记为 $D_s$，非流动部分记为 $D_l$。一年内到期的长期借款计入 $D_s$。[[lease-accounting|租赁负债]]另记作 $L$，不重复计入这两项借款。

留足经营所需的资金后，能用于偿还上述债务的现金与高流动性短期证券合计为 $C$。因冻结、质押或代客户保管而不能用于偿债的资金不计入 $C$。净负债为
$$
\mathrm{ND}=D_s+D_l+L-C.
$$
若 $\mathrm{ND}<0$，就称公司持有净现金，金额为 $-\mathrm{ND}$。

## 例子

假设开头的数字来自这家平台的合并资产负债表。集团除 35 亿美元借款外没有其他融资负债，借款的账面金额等于应还本金。若把账上的现金全部扣掉，按亿美元计，算出的净负债是 $35-40=-5$，相当于净现金 5 亿美元。

但平台要先留出应付酒店的 30 亿美元。假设余下的 10 亿美元都能用来偿债，平台也没有其他可抵扣的资金。按本文的口径，净负债为
$$
\mathrm{ND}=35-(40-30)=25.
$$
两次计算相差的 30 亿美元，正是平台代收的房款。计算[[working-capital|营运资本]]时，这笔款项仍列作经营性应付款。既然已经从可用现金中扣除了这笔钱，就不能再把同一笔应付款加进借款。

**母公司的还款缺口.** 再看这 10 亿美元分别在哪家公司手里。假设母公司月底有 8 亿美元本金到期，在此之前没有其他现金流入，也借不到新钱。集团可用的 10 亿美元中有 4 亿美元在子公司账上。子公司的借款余额不低于 4 亿美元。这笔现金可以用来还子公司的借款，却来不及转给母公司用于月底还款。

![集团可用于还债的 10 亿美元中，母公司持有 6 亿，子公司持有 4 亿。母公司月底要还 8 亿美元本金，缺口为 2 亿美元。](#fig-1)
*上排是整个集团可用于还债的现金，下排是母公司月底要还的本金。到还款时，母公司只能动用虚线左边的现金。*

计算集团净负债时，这 4 亿美元仍可扣除，所以集团净负债还是 25 亿美元。但只看这个数字，无法判断母公司能否在还款日拿到足够的现金。

## 性质

**净负债与 EBITDA.** 假设这家平台过去十二个月的息税折旧摊销前利润（EBITDA）为 10 亿美元。用期末净负债和这十二个月的 EBITDA 计算，得到的杠杆倍数为
$$
\frac{\mathrm{ND}}{\mathrm{EBITDA}}=\frac{25}{10}=2.5.
$$
这表示净负债相当于一年 EBITDA 的 2.5 倍。税款、资本开支和新增营运资本还会占用现金，因此不能据此推断平台能在两年半内还清借款。

**贷款契约.** 要用这个倍数判断企业是否符合贷款契约的要求，得先查协议怎样定义净负债和 EBITDA。AT&T（`T`）在 2025 年 11 月 3 日签订的循环信贷协议就规定，每个财季末，按协议计算的净借款与最近四个季度合并 EBITDA 之比不得超过 3.75 倍。

可以抵扣多少资金，也要按协议计算。以亿美元计，记符合协议条件的美国境内资金为 $U$，符合条件的美国境外非受限现金和现金等价物为 $F$。可从债务中扣除的金额为
$$
C_T=\max\{0,U+0.65F-20\}.
$$

重大收购和资产处置等事项对 EBITDA 的影响，也要按协议调整。据 T 的年报，公司在 2025 年末符合契约要求。仅凭报表中的借款、现金和营业利润等项目算出的倍数，无法判断公司距离契约上限还有多少余地。

**反向保理.** 做信用分析时，除了要看哪些资金能扣除，还要判断哪些应付款要计入债务。假设买方原应在第 30 天向供应商付货款，后来改由银行先付给供应商，买方到第 120 天才向银行还本付息。判断这笔应付款的性质时，要比较付款期限等条款与正常商业信用有何不同，还要看买方是否另行提供了担保。若实质上属于借款，分析时就把这笔应付款从经营性应付款中转出，计入债务。

## 关联

一张到期偿还 100 美元本金的债券，今天可能只值 80 美元。从[[enterprise-value|企业价值]]推算[[enterprise-value-bridge|普通股价值]]时，可以用债务市值减去超额现金，得到估值口径的净负债。评估还本压力时，仍要按合同约定，在到期日备足 100 美元本金。付息能力可另看[[interest-coverage|利息保障倍数]]。

# net debt

A travel booking platform reports USD 4 billion in cash against USD 3.5 billion in borrowings. That looks like enough cash to pay off the debt with USD 0.5 billion to spare. But USD 3 billion of that cash came from guests and is owed to hotels. Can we deduct that money too when calculating **net debt**?

## Definition

**Net debt** is debt less the liquid assets eligible to offset it on the same date. What qualifies depends on the purpose of the calculation.

For the credit analysis here, $D_s$ and $D_l$ denote the carrying amounts of current and noncurrent interest-bearing borrowings. The current portion of long-term borrowings goes into $D_s$. Count [[lease-accounting|lease liabilities]] separately as $L$, excluding them from both borrowing balances.

Let $C$ be the cash and liquid short-term securities available to repay these debts after allowing for operating needs. Exclude amounts frozen, pledged or held for customers to the extent that they are unavailable for repayment. Then
$$
\mathrm{ND}=D_s+D_l+L-C.
$$
If $\mathrm{ND}<0$, the company has net cash of $-\mathrm{ND}$.

## Examples

Assume the figures above come from the platform's consolidated balance sheet. The group's only financing liabilities are the USD 3.5 billion in borrowings, carried at the principal amount due. Deducting the entire cash balance gives $3.5-4=-0.5$ billion dollars, or USD 0.5 billion in net cash.

The platform has to set aside USD 3 billion to pay the hotels. Assume all of the remaining USD 1 billion is available for debt repayment and no other funds qualify. In billions of US dollars, net debt on this basis is
$$
\mathrm{ND}=3.5-(4-3)=2.5.
$$
The USD 3 billion difference is the amount owed to hotels. These payables remain part of operating [[working-capital|working capital]]. Once the cash set aside for hotels has been excluded, adding the payables to borrowings would count the same obligation twice.

**A shortfall at the parent company.** Suppose the parent owes USD 0.8 billion in principal at the end of the month. No other cash will come in before the payment falls due, and the parent cannot obtain new financing in time. Of the USD 1 billion available to the group, a subsidiary holds USD 0.4 billion. The subsidiary has at least that much debt of its own. It can pay down that debt with the cash but cannot transfer the funds to the parent in time for the payment.

![The group has USD 1 billion available. The parent holds USD 0.6 billion, the subsidiary USD 0.4 billion. The parent owes USD 0.8 billion by month-end and is short USD 0.2 billion.](#fig-1)
*The upper bar shows the group's available cash. The lower bar shows the principal the parent must repay at month-end. Only the cash to the left of the dashed line is available to the parent in time.*

The subsidiary's cash still counts toward the group's available funds, leaving group net debt at USD 2.5 billion. That figure alone cannot tell us whether the parent will have enough cash on the payment date.

## Properties

**Net debt to EBITDA.** Assume the group's earnings before interest, taxes, depreciation and amortization (EBITDA) were USD 1 billion over the past twelve months. Using net debt at the end of that period gives a leverage ratio of
$$
\frac{\mathrm{ND}}{\mathrm{EBITDA}}=\frac{2.5}{1}=2.5.
$$
Net debt is 2.5 times the past year's EBITDA. Taxes, capital spending and additional working capital can all absorb cash, so the ratio does not tell us whether the platform could repay its borrowings in two and a half years.

**Loan covenants.** To test compliance with a leverage covenant, use the agreement's definitions of net debt and EBITDA. Under the revolving credit agreement AT&T (`T`) signed on November 3, 2025, the ratio of Net Debt for Borrowed Money to Consolidated EBITDA for the most recent four quarters must not exceed 3.75 at any fiscal quarter-end.

The agreement limits the amount that can be deducted from debt. In billions of US dollars, let $U$ denote eligible funds held in the US and $F$ eligible unrestricted cash and cash equivalents held outside the US, both as defined by the agreement. The permitted deduction is
$$
C_T=\max\{0,U+0.65F-2\}.
$$

The agreement also specifies how to adjust EBITDA for material acquisitions, disposals and other items. AT&T reported that it was in compliance as of December 31, 2025. A ratio calculated directly from reported borrowings, cash and operating earnings does not show how much headroom AT&T had under the covenant.

**Reverse factoring.** A credit analyst also has to decide which payables to treat as debt. Suppose a buyer would normally pay a supplier on day 30. Instead, a bank pays the supplier, and the buyer repays the bank with interest on day 120. Compare the terms with ordinary trade credit and check whether the buyer has pledged additional collateral. If the arrangement amounts to borrowing, reclassify the balance from operating payables to debt for the analysis.

## Connections

A bond with a face value of USD 100 might trade at USD 80 today. When [[enterprise-value-bridge|estimating common equity value]] from [[enterprise-value|enterprise value]], a valuation analyst can use the market value of debt less excess cash as net debt. To assess repayment needs, allow for the full USD 100 of principal on the contractual maturity date. The [[interest-coverage|interest coverage ratio]] helps assess the borrower's ability to pay interest.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=.88cm,y=1cm,every node/.style={font=\large,inner sep=1pt}]
  \definecolor{sea}{HTML}{126453}
  \definecolor{rust}{HTML}{943B27}
  \definecolor{ink}{HTML}{385169}
  \node[anchor=south west] at (0,3.34) {集团可偿债资金 $10$};
  \node[anchor=south east,text=black!75,font=\normalsize] at (10,3.34) {亿美元};
  \filldraw[draw=sea,fill=sea!9] (0,2.18) rectangle (6,3.22);
  \filldraw[draw=ink,fill=ink!8] (6,2.18) rectangle (10,3.22);
  \node[text=sea] at (3,2.70) {母公司 $6$};
  \node[text=ink] at (8,2.70) {子公司 $4$};
  \draw[densely dashed,sea] (6,2.18)--(6,1.22);
  \filldraw[draw=sea,fill=sea!9] (0,.18) rectangle (6,1.22);
  \filldraw[draw=rust,fill=rust!13] (6,.18) rectangle (8,1.22);
  \node[text=sea] at (3,.7) {可还本金 $6$};
  \node[text=rust,align=center] at (7,.7) {缺口 $2$};
  \node[anchor=north west] at (0,.06) {母公司月底到期本金 $8$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=.88cm,y=1cm,every node/.style={font=\large,inner sep=1pt}]
  \definecolor{sea}{HTML}{126453}
  \definecolor{rust}{HTML}{943B27}
  \definecolor{ink}{HTML}{385169}
  \node[anchor=south west] at (0,3.34) {Group cash available $1.0$};
  \node[anchor=south east,text=black!75,font=\normalsize] at (10,3.34) {USD billions};
  \filldraw[draw=sea,fill=sea!9] (0,2.18) rectangle (6,3.22);
  \filldraw[draw=ink,fill=ink!8] (6,2.18) rectangle (10,3.22);
  \node[text=sea] at (3,2.70) {Parent $0.6$};
  \node[text=ink] at (8,2.70) {Subsidiary $0.4$};
  \draw[densely dashed,sea] (6,2.18)--(6,1.22);
  \filldraw[draw=sea,fill=sea!9] (0,.18) rectangle (6,1.22);
  \filldraw[draw=rust,fill=rust!13] (6,.18) rectangle (8,1.22);
  \node[text=sea] at (3,.7) {Cash on hand $0.6$};
  \node[text=rust,align=center] at (7,.7) {Gap\\$0.2$};
  \node[anchor=north west] at (0,.06) {Parent's principal due at month-end $0.8$};
\end{tikzpicture}
```
