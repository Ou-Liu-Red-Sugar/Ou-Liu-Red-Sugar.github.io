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

[[references]]
author = "Coca-Cola Consolidated, Inc."
title = "Form 10-Q for the quarter ended October 2, 2026"
url = "https://www.sec.gov/Archives/edgar/data/317540/000162828026070175/coke-20261002.htm"
lang = "en"
locators = [
  { locator = "Note 12, Supply Chain Finance Program" },
  { locator = "Item 2, MD&A, p. 41, supplier payment terms" },
]
+++

# 净负债

一家旅行预订平台账上有 40 亿美元现金，借款为 35 亿美元。单看这两个数，平台还清借款后似乎还能剩下 5 亿美元。可是这 40 亿美元中，有 30 亿美元是平台替酒店收的房款，还没转给酒店。算**净负债**时，这部分房款也能从借款中扣掉吗？

## 定义

从企业在某一时点的融资性债务总额中扣除当时可用的资金，所得的余额就是**净负债**。计入哪些债务、可以扣除哪些资金，取决于计算目的。

本文从偿债能力出发，按账面金额计入有息借款和[[lease-accounting|租赁负债]]。记有息借款的流动部分为 $D_s$，非流动部分为 $D_l$。一年内到期的长期借款计入 $D_s$。租赁负债单列为 $L$，不重复计入这两项借款。

债务和资金应取自同一报表范围。留足经营所需的资金后，把可用于偿债的现金和高流动性短期证券合计记为 $C$。因冻结、质押或代客户保管而不能用于偿债的资金不计入 $C$。净负债为
$$
\mathrm{ND}=D_s+D_l+L-C.
$$
若 $\mathrm{ND}<0$，就称公司持有净现金，金额为 $-\mathrm{ND}$。

## 例子

**集团净负债与母公司还款缺口.**

假设开头的数字来自平台的合并资产负债表。集团的融资性债务只有这 35 亿美元借款，账面金额等于到期应还的本金。以下两式以亿美元计。若从借款中扣掉全部现金，得到
$$
35-40=-5.
$$
这样算来，集团有 5 亿美元净现金。

但平台得留出 30 亿美元付给酒店。假设余下的 10 亿美元都能用于偿债，集团也没有其他可用资金。按本文的口径，集团的净负债为
$$
\mathrm{ND}=35-(40-30)=25.
$$
两次计算相差的 30 亿美元，正是平台为酒店预留的房款。这笔钱已经从可用现金中剔除。应付酒店的房款仍属于经营性应付款，计入[[working-capital|营运资本]]。若再把它加进借款，同一笔付款义务就算了两次。

**母公司的还款缺口.** 集团有 10 亿美元可用于偿债。假设母公司月底要还 8 亿美元本金，在此之前没有其他现金流入，也借不到新钱。到还款时，母公司能动用这 10 亿美元中的多少？

其中 4 亿美元在子公司账上。子公司自己也有至少 4 亿美元的借款。它能用这笔钱还自己的债，却来不及在月底前把钱转给母公司。

![集团可用于还债的 10 亿美元中，母公司持有 6 亿，子公司持有 4 亿。母公司月底要还 8 亿美元本金，缺口为 2 亿美元。](#fig-1)
*虚线标出母公司到还款日能动用的现金。上排虚线右侧是子公司持有的现金，下排红色部分是母公司届时的还款缺口。*

母公司月底还差 2 亿美元。由于子公司能用这 4 亿美元偿还自身借款，计算集团净负债时仍可扣除这笔钱，集团净负债还是 25 亿美元。判断一笔借款能否按期偿还，还得看哪家公司持有现金、能否及时调拨。

## 性质

**杠杆倍数与债务范围.**

**净负债与 EBITDA.** 除了看哪天要还多少钱，还可以把集团的净负债和经营收益作比较。假设截至报表日的十二个月内，集团的息税折旧摊销前利润（EBITDA）为 10 亿美元。用期末净负债计算，杠杆倍数为
$$
\frac{\mathrm{ND}}{\mathrm{EBITDA}}=\frac{25}{10}=2.5.
$$
集团还要缴税、购置设备，有时还得增加营运资本。这些支出都要占用现金，所以 2.5 倍并不表示集团能在两年半内还清借款。

**贷款契约.** 贷款协议可以给这个倍数设上限。要判断借款人是否达标，得按协议的约定重算分子和分母。例如，AT&T（`T`）于 2025 年 11 月 3 日签订的循环信贷协议规定，每个财季末，净借款与最近四个季度合并 EBITDA 之比不得超过 3.75 倍。

按这份协议计算净借款时，能从债务中扣掉多少资金，还要看资金存放在哪里。记美国境内符合协议条件的非受限现金、现金等价物和可随时支取的资金总额为 $U$，美国境外符合条件的非受限现金和现金等价物总额为 $F$。以下金额以亿美元计，可扣除的金额为
$$
C_T=\max\{0,U+0.65F-20\}.
$$

例如，假设符合条件的资金中有 15 亿美元在美国境内，20 亿美元在境外。按协议折算后，只有超过 20 亿美元的部分可以扣除。
$$
C_T=15+0.65\times20-20=8.
$$

分母也要按协议调整。例如，最近四个季度内若发生了协议所定义的重大收购或重大资产处置，计算合并 EBITDA 时就要假定交易在这四个季度的第一天已完成。

`T` 在年报中披露，公司在 2025 年末符合契约要求。仅凭财报列示的借款、现金和营业利润等项目，无法判断当时离 3.75 倍的上限还有多少余地。

**供应商提前收款与买方延期付款.** 做信用分析时，除了确定可以扣除哪些资金，还得判断哪些应付款属于借款。开头那家平台欠酒店的房款是经营性应付款，商店赊购时欠供应商的货款通常也是。假如银行先把钱付给供应商，买方就多借了一笔钱吗？

饮料装瓶商 Coca-Cola Consolidated（`COKE`）在 2026 年第三季度报告中披露，公司近几年曾与供应商协商延长账期。当时，公司与大多数供应商约定的账期为 90 天。

`COKE` 另有一项供应链融资计划。符合条件的供应商自行与金融机构谈妥费用等条款后，可以逐张发票决定是否转让相应的应收账款。转让后，供应商可以选择最迟在发票原到期日收足全款，也可以接受折价，提前拿到钱。供应商是否参加这项计划，不影响 `COKE` 已经约定的付款金额和付款日期。

截至 2026 年 10 月 2 日，`COKE` 在这项计划下已确认、尚未支付的货款为 9,300 万美元，列在应付账款中。仅凭这个余额，看不出金融机构已提前支付了多少，也不能判定这 9,300 万美元全是买方的借款。

再看商店的账期。假设商店通常在收货后第 30 天付款。采用反向保理后，银行在第 30 天向供应商付清货款，商店到第 120 天才向银行还本付息。供应商按期收款，商店却多用了 90 天资金，还要为此付息。

做信用分析时，我们把这 90 天内商店欠银行的本金计入借款。如果这笔款项原先列在经营性应付款中，就要同时从中扣除。判断其他安排的性质时，还可以看买方是否提供了平常赊购时无须提供的担保。

## 关联

**债务市值与到期本金.**

同一笔债务，估值和安排还本时用的金额也可能不同。一张到期偿还 100 美元本金的债券，今天可能只值 80 美元。从[[enterprise-value|企业价值]]推算[[enterprise-value-bridge|普通股价值]]时，可以用债务市值减去超额现金，得到估值口径的净负债。安排还本时，发行人仍要在到期日备足 100 美元本金。付息能力可另看[[interest-coverage|利息保障倍数]]。

# net debt

A travel booking platform has USD 4 billion in cash and USD 3.5 billion in borrowings. At first glance, it could repay its borrowings and still have USD 0.5 billion left. But USD 3 billion of that cash consists of room payments the platform collected from guests and has yet to pass on to hotels. When calculating **net debt**, can we also deduct the cash owed to the hotels?

## Definition

**Net debt** is the amount of a company’s financing obligations outstanding on a given date less the cash and other liquid assets eligible for deduction on that date. The purpose of the calculation determines which debts and assets to include.

For the credit analysis here, $D_s$ and $D_l$ denote the carrying amounts of current and noncurrent interest-bearing borrowings, respectively. The portion of long-term borrowings due within a year goes into $D_s$. We count the carrying amount of [[lease-accounting|lease liabilities]] separately as $L$ and exclude it from both borrowing balances.

Use the same reporting entity for debt and liquid assets. Let $C$ be the cash and liquid short-term securities available to repay these debts after allowing for operating needs. Exclude funds that cannot be used for repayment because they are frozen, pledged or held on behalf of customers. Then
$$
\mathrm{ND}=D_s+D_l+L-C.
$$
If $\mathrm{ND}<0$, the company has net cash of $-\mathrm{ND}$.

## Examples

**Group net debt and the parent’s cash shortfall.**

Assume the figures above come from the platform’s consolidated balance sheet. The group’s only financing obligations are USD 3.5 billion in borrowings, carried at the principal amount due. In billions of US dollars, deducting the entire cash balance gives
$$
3.5-4=-0.5.
$$
On that basis, the group has USD 0.5 billion in net cash.

The platform has to set aside USD 3 billion to pay the hotels. Assume all of the remaining USD 1 billion is available for debt repayment and no other funds qualify. In billions of US dollars, net debt on this basis is
$$
\mathrm{ND}=3.5-(4-3)=2.5.
$$
The USD 3 billion difference is the amount owed to hotels. These payables remain part of operating [[working-capital|working capital]]. Once we set aside the cash needed to pay the hotels, adding those payables to borrowings would count the same obligation twice.

**A shortfall at the parent company.** Suppose the parent owes USD 0.8 billion in principal at the end of the month. No other cash will come in before the payment falls due, and the parent cannot obtain new financing in time. How much of the group’s remaining USD 1 billion can the parent use by month-end?

A subsidiary holds USD 0.4 billion of that cash. It owes at least that much on its own borrowings. It can use the cash to repay those loans but cannot transfer the money to the parent in time.

![The group has USD 1 billion available. The parent holds USD 0.6 billion, the subsidiary USD 0.4 billion. The parent owes USD 0.8 billion by month-end and is short USD 0.2 billion.](#fig-1)
*The dashed line marks the cash available to the parent by month-end. The subsidiary cannot transfer its cash in time to cover the shortfall shown in red.*

The parent is USD 0.2 billion short. The subsidiary’s cash is still available to repay its own debt, so the group’s net debt remains USD 2.5 billion. To assess whether a payment can be made on time, we need to know who holds the cash and when it can be transferred.

## Properties

**Leverage and the scope of debt.**

**Net debt to EBITDA.** We can also compare the group’s net debt with its operating earnings. Suppose its earnings before interest, taxes, depreciation and amortization (EBITDA) were USD 1 billion for the twelve months ending on the balance sheet date. Using net debt at the end of that period gives a leverage ratio of
$$
\frac{\mathrm{ND}}{\mathrm{EBITDA}}=\frac{2.5}{1}=2.5.
$$
Taxes, capital spending and additional working capital can all absorb cash, so the ratio does not tell us whether the platform could repay its borrowings in two and a half years.

**Loan covenants.** A loan agreement may cap this ratio and specify how to calculate both the numerator and the denominator. For example, AT&T (`T`) signed a revolving credit agreement on November 3, 2025. At each fiscal quarter-end, its ratio of Net Debt for Borrowed Money to Consolidated EBITDA for the four quarters then ended must not exceed 3.75.

The amount AT&T can deduct from debt depends on where the group holds its cash. Let $U$ be the total of qualifying unrestricted cash, cash equivalents and funds available on demand in the United States. Let $F$ be the total of qualifying unrestricted cash and cash equivalents held outside the United States. In billions of US dollars, the permitted deduction is
$$
C_T=\max\{0,U+0.65F-2\}.
$$

For illustration, suppose the qualifying balances are USD 1.5 billion in the US and USD 2 billion elsewhere. After applying the agreement’s weights, only the amount above USD 2 billion can be deducted. In billions of US dollars,
$$
C_T=1.5+0.65\times2-2=0.8.
$$

The agreement also specifies how to adjust Consolidated EBITDA. If a transaction during the four quarters qualifies as a Material Acquisition or Material Disposition under the agreement, AT&T calculates Consolidated EBITDA as if the transaction had taken place on the first day of that period.

AT&T reported that it was in compliance as of December 31, 2025. A ratio calculated directly from reported borrowings, cash and operating earnings does not show how much headroom AT&T had under the covenant.

**Early payment to suppliers and longer terms for buyers.** In credit analysis, we need to decide which payables count as borrowings as well as which cash balances to deduct. The booking platform owes hotels money in the ordinary course of business, much as a retailer owes suppliers for goods bought on credit. If a bank pays the supplier early, has the buyer borrowed money?

In its third-quarter report for 2026, beverage bottler Coca-Cola Consolidated (`COKE`) said it had negotiated longer payment terms with suppliers in recent years. At the time of the report, its terms with most suppliers were 90 days.

Separately, `COKE` offers a supply chain finance program. Eligible suppliers negotiate fees and other terms directly with a financial institution, then decide invoice by invoice which receivables to sell. They can collect the full amount by the invoice’s original due date or accept a discount for earlier payment. A supplier’s participation in the program does not change the amount `COKE` owes or the agreed payment date.

As of October 2, 2026, `COKE` had USD 93 million in confirmed obligations outstanding under the program, recorded as trade payables. That balance neither reveals how much the financial institution has paid early nor justifies treating the full amount as borrowing by `COKE`.

Now consider a retailer that normally pays 30 days after delivery. Under a reverse factoring arrangement, a bank pays the supplier on day 30 and the retailer repays the bank with interest on day 120. The supplier is paid on time, while the retailer pays interest for 90 extra days of credit.

For those 90 days, our credit analysis counts the principal owed to the bank as borrowing. If the amount was previously included in operating payables, we remove it from that balance. For other arrangements, it can also help to check whether the buyer has provided collateral that the supplier would not normally require.

## Connections

**Market value and principal due.**

A valuation and a repayment schedule may use different amounts for the same debt. A bond with a face value of USD 100 might trade at USD 80 today. When [[enterprise-value-bridge|estimating common equity value]] from [[enterprise-value|enterprise value]], we can measure net debt as the market value of debt less excess cash. The issuer still needs the full USD 100 of principal at maturity. The [[interest-coverage|interest coverage ratio]] helps assess the borrower’s ability to pay interest.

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
