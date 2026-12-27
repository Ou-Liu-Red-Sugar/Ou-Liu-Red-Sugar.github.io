+++
order = 23
catalog_order = 537
related = ["enterprise-value", "interest-coverage", "lease-accounting", "working-capital"]
aliases = ["净债务", "净有息负债"]
keywords = ["净现金", "净负债/EBITDA", "净债务/EBITDA", "net debt to EBITDA", "net cash", "net debt/EBITDA", "ND/EBITDA"]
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

一家旅行预订平台账上有 40 亿美元现金，借款为 35 亿美元。看起来，平台还清借款后还能剩下 5 亿美元。可是，账上有 30 亿美元是平台向住客收取、尚未转付给酒店的房款。算**净负债**时，这笔钱也能从借款中扣掉吗？

## 定义

**净负债**是某一时点的债务总额扣除当时可用于偿债的资金后的余额。计入哪些债务、可以扣除哪些资金，取决于计算目的。

本文从偿债能力出发，按账面金额计入有息借款和[[lease-accounting|租赁负债]]。记有息借款的流动部分为 $D_s$，非流动部分为 $D_l$。一年内到期的长期借款计入 $D_s$。租赁负债单列为 $L$，不重复计入这两项借款。

债务和资金应取自同一报表范围。留足经营所需的资金后，记可用于偿债的现金和高流动性短期证券的合计金额为 $C$。因冻结、质押或代客户保管而不能用于偿债的资金不计入 $C$。净负债为
$$
\mathrm{ND}=D_s+D_l+L-C.
$$
若 $\mathrm{ND}<0$，就称公司持有净现金，金额为 $-\mathrm{ND}$。

## 例子

假设开头的数字来自平台的合并资产负债表。集团的融资负债只有这 35 亿美元借款，账面金额等于到期应还的本金。以下两式以亿美元计。若从借款中扣掉全部现金，得到
$$
35-40=-5.
$$
这样算来，集团有 5 亿美元净现金。

可是，平台要留出 30 亿美元付给酒店。假设余下的 10 亿美元都能用于偿债，集团也没有其他可用资金。按本文的口径，集团的净负债为
$$
\mathrm{ND}=35-(40-30)=25.
$$
两次计算相差的 30 亿美元，恰好是平台代收的房款。计算[[working-capital|营运资本]]时，这笔款项仍列作经营性应付款。如果既把这笔钱从可用现金中扣除，又把应付酒店的钱计入借款，就把同一笔付款义务算了两次。

**母公司的还款缺口.** 留足房款后，集团还有 10 亿美元可以用来还债。假设母公司月底要还 8 亿美元本金，在此之前没有其他现金流入，也借不到新钱。到还款时，母公司能动用这 10 亿美元中的多少？

其中 4 亿美元在子公司账上。子公司自己借了至少 4 亿美元，可以用这笔钱还债，却来不及在月底前把钱转给母公司。

![集团可用于还债的 10 亿美元中，母公司持有 6 亿，子公司持有 4 亿。母公司月底要还 8 亿美元本金，缺口为 2 亿美元。](#fig-1)
*虚线标出母公司在还款日能动用的 6 亿美元。下排横条的右端对应到期本金 8 亿美元，两者之间的红色部分就是还款缺口。*

母公司月底还差 2 亿美元。子公司的 4 亿美元能用来偿还自身借款，计算集团净负债时仍可扣除，所以集团净负债还是 25 亿美元。要判断一笔借款能否按期偿还，还得看哪家公司持有现金、能否及时调拨。

## 性质

**净负债与 EBITDA.** 除了看哪天要还多少钱，还可以把集团的净负债和经营收益作比较。假设截至报表日的十二个月内，集团的息税折旧摊销前利润（EBITDA）为 10 亿美元。用期末净负债计算，杠杆倍数为
$$
\frac{\mathrm{ND}}{\mathrm{EBITDA}}=\frac{25}{10}=2.5.
$$
集团还要缴税、购置设备，有时还得增加营运资本。这些支出会占用现金。因此，杠杆倍数为 2.5，并不表示集团能在两年半内还清借款。

**贷款契约.** 贷款协议可以给这个倍数设上限。要判断借款人是否达标，得按协议的约定重算分子和分母。AT&T（`T`）于 2025 年 11 月 3 日签订的循环信贷协议规定，每个财季末，净借款与最近四个季度合并 EBITDA 之比不得超过 3.75 倍。

以协议允许从债务中扣除的资金为例。在美国境内，符合协议条件的非受限现金、现金等价物和可随时支取的资金合计记为 $U$。在美国境外，符合协议条件的非受限现金和现金等价物合计记为 $F$。以下金额以亿美元计，可扣除的金额为
$$
C_T=\max\{0,U+0.65F-20\}.
$$

假设符合协议条件的资金中，有 15 亿美元在美国境内，20 亿美元在境外。按协议折算后合计 28 亿美元，其中只有超过 20 亿美元的部分可以扣除。
$$
C_T=15+0.65\times20-20=8.
$$

分母也要按协议调整。例如，最近四个季度内若发生了协议所指的重大收购或资产处置，计算合并 EBITDA 时就要假定交易在这四个季度之初已经完成。

`T` 在年报中披露，公司在 2025 年末符合契约要求。仅凭财报列示的借款、现金和营业利润等项目，无法判断当时离 3.75 倍的上限还有多少余地。

**反向保理.** 开头那家平台欠酒店的房款属于经营性应付款。如果买方借助银行推迟付款，欠款的性质会变吗？

假设一家商店原应在收货后第 30 天向供应商付款。采用反向保理后，银行在第 30 天向供应商付清货款，商店到第 120 天才向银行还本付息。做信用分析时，要比较这种安排与商店平常赊购的付款条件，还要看商店是否另外提供了担保。若实质上属于借款，就把这笔余额从经营性应付款中转出，计入债务。

## 关联

同一笔债务，估值和安排还本时用的金额也可能不同。一张到期偿还 100 美元本金的债券，今天可能只值 80 美元。从[[enterprise-value|企业价值]]推算[[enterprise-value-bridge|普通股价值]]时，可以用债务市值减去超额现金，得到估值口径的净负债。安排还本时，发行人仍要在到期日备足 100 美元本金。付息能力可另看[[interest-coverage|利息保障倍数]]。

# net debt

A travel booking platform has USD 4 billion in cash and USD 3.5 billion in borrowings. At first glance, the platform could repay its borrowings and still have USD 0.5 billion left. But the platform collected USD 3 billion of that cash from guests on behalf of hotels and has yet to pay the hotels. Can we deduct the money owed to hotels from borrowings when calculating **net debt**?

## Definition

**Net debt** is the amount of debt outstanding on a given date less the liquid assets available to repay it on that date. The purpose of the calculation determines which debts and assets to include.

For the credit analysis here, $D_s$ and $D_l$ denote the carrying amounts of current and noncurrent interest-bearing borrowings. The current portion of long-term borrowings goes into $D_s$. We count the carrying amount of [[lease-accounting|lease liabilities]] separately as $L$, excluding it from both borrowing balances.

Use the same reporting entity for debt and liquid assets. Let $C$ be the cash and liquid short-term securities available to repay these debts after allowing for operating needs. Exclude funds that cannot be used for repayment because they are frozen, pledged or held on behalf of customers. Then
$$
\mathrm{ND}=D_s+D_l+L-C.
$$
If $\mathrm{ND}<0$, the company has net cash of $-\mathrm{ND}$.

## Examples

Assume the figures above come from the platform's consolidated balance sheet. The group's only financing liabilities are USD 3.5 billion in borrowings, carried at the principal amount due. In billions of US dollars, deducting the entire cash balance gives
$$
3.5-4=-0.5.
$$
On that basis, the group has USD 0.5 billion in net cash.

The platform has to set aside USD 3 billion to pay the hotels. Assume all of the remaining USD 1 billion is available for debt repayment and no other funds qualify. In billions of US dollars, net debt on this basis is
$$
\mathrm{ND}=3.5-(4-3)=2.5.
$$
The USD 3 billion difference is the amount owed to hotels. These payables remain part of operating [[working-capital|working capital]]. Once the cash set aside for hotels has been excluded, adding the payables to borrowings would count the same obligation twice.

**A shortfall at the parent company.** Suppose the parent owes USD 0.8 billion in principal at the end of the month. No other cash will come in before the payment falls due, and the parent cannot obtain new financing in time. How much of the group's remaining USD 1 billion can the parent use?

A subsidiary holds USD 0.4 billion. It has at least that much debt of its own and can use the cash to repay it, but it cannot transfer the money to the parent in time.

![The group has USD 1 billion available. The parent holds USD 0.6 billion, the subsidiary USD 0.4 billion. The parent owes USD 0.8 billion by month-end and is short USD 0.2 billion.](#fig-1)
*The dashed line marks the USD 0.6 billion the parent can use by month-end. The lower bar ends at USD 0.8 billion, the principal due. The red segment between them shows the shortfall.*

The parent is USD 0.2 billion short. The subsidiary's cash is still available to repay its own debt, so the group's net debt remains USD 2.5 billion. To assess whether a payment can be made on time, we need to know who holds the cash and when it can be transferred.

## Properties

**Net debt to EBITDA.** We can also compare the group's net debt with its operating earnings. Suppose its earnings before interest, taxes, depreciation and amortization (EBITDA) were USD 1 billion over the past twelve months. Using net debt at the end of that period gives a leverage ratio of
$$
\frac{\mathrm{ND}}{\mathrm{EBITDA}}=\frac{2.5}{1}=2.5.
$$
Taxes, capital spending and additional working capital can all absorb cash, so the ratio does not tell us whether the platform could repay its borrowings in two and a half years.

**Loan covenants.** A loan agreement may set a ceiling on this ratio. To test compliance, calculate both the numerator and the denominator as the agreement specifies. Under the revolving credit agreement AT&T (`T`) signed on November 3, 2025, the ratio of Net Debt for Borrowed Money to Consolidated EBITDA for the most recent four quarters must not exceed 3.75 at any fiscal quarter-end.

Consider the cash deduction in the numerator. Let $U$ be the total of qualifying unrestricted cash, cash equivalents and funds available on demand in the United States. Let $F$ be the total of qualifying unrestricted cash and cash equivalents held outside the United States. In billions of US dollars, the permitted deduction is
$$
C_T=\max\{0,U+0.65F-2\}.
$$

For illustration, suppose the qualifying balances are USD 1.5 billion in the US and USD 2 billion elsewhere. After applying the agreement's weights, only the amount above USD 2 billion can be deducted. In billions of US dollars,
$$
C_T=1.5+0.65\times2-2=0.8.
$$

The agreement also specifies how to adjust Consolidated EBITDA. For example, AT&T must treat any material acquisition or disposition during the four quarters as if it had taken place on the first day of that period.

AT&T reported that it was in compliance as of December 31, 2025. A ratio calculated directly from reported borrowings, cash and operating earnings does not show how much headroom AT&T had under the covenant.

**Reverse factoring.** The booking platform's obligations to hotels were operating payables. Does an amount owed to a supplier still qualify as a trade payable if a buyer uses a bank to extend its payment terms?

Suppose a retailer normally pays its supplier 30 days after delivery. Under a reverse factoring arrangement, a bank pays the supplier on day 30 and the retailer repays the bank with interest on day 120. A credit analyst would compare these terms with the retailer's usual trade credit terms and check for any additional collateral. If the arrangement amounts to borrowing, the analyst would reclassify the balance from operating payables to debt.

## Connections

A valuation and a repayment schedule may use different amounts for the same debt. A bond with a face value of USD 100 might trade at USD 80 today. When [[enterprise-value-bridge|estimating common equity value]] from [[enterprise-value|enterprise value]], a valuation analyst can use the market value of debt less excess cash as net debt. For repayment, the issuer still needs the full USD 100 of principal on the contractual maturity date. The [[interest-coverage|interest coverage ratio]] helps assess the borrower's ability to pay interest.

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
