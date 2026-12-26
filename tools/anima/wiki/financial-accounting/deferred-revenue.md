+++
order = 5
catalog_order = 514
related = ["revenue-recognition", "annual-recurring-revenue", "accrual-accounting", "working-capital", "negative-working-capital", "free-cash-flow", "earnings-quality"]
aliases = ["合同负债", "Contract Liability"]
keywords = ["预收账款", "RPO"]
passages = [
  { url = "/zh/notebook/customers-products-pricing/#nb-d01-software-contracts", order = 193 },
  { url = "/zh/notebook/revenue-collections-working-capital/#nb-e02-real-10k", order = 265 },
  { url = "/zh/notebook/value-chain-profit-allocation/#nb-d05-advances-ocf", order = 315 },
  { url = "/fieldnotes/register/#VRSN", order = 363 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/revenue-collections-working-capital/"
zh = "NB-E02 · 收入、回款与营运资本"
en = "NB-E02 · Revenue, Collections and Working Capital"

[[references]]
author = "财政部"
title = "企业会计准则第 14 号——收入"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/201709/t20170907_2694006.htm"
lang = "zh"
locators = [{ locator = "第九、四十一、四十二条" }]

[[references]]
author = "VeriSign, Inc."
title = "Form 10-K, 2025"
url = "https://www.sec.gov/Archives/edgar/data/1014473/000101447326000006/vrsn-20251231.htm"
lang = "en"
locators = [{ locator = "Deferred Revenues" }]

[[references]]
author = "Salesforce, Inc."
title = "Form 10-K, fiscal 2026"
url = "https://www.sec.gov/Archives/edgar/data/1108524/000110852426000060/crm-20260131.htm"
lang = "en"
locators = [{ locator = "Unearned Revenue and Remaining Performance Obligation" }]
+++

# 递延收入与履约义务

订阅服务商预收了一年的费用，收款当天能确认多少收入？假如合同只约定从明天起提供一年的服务，今天就还没有收入。钱虽已收到，服务商还欠客户一整年的服务。许多公司把这笔负债列作**递延收入**（deferred revenue）。

那么，账上有了递延收入，是否说明客户已经付款？这要看合同约定的付款条件。

## 定义

**履约义务**是企业在合同中向客户转让一项可明确区分的商品、服务或其组合的承诺。一系列实质相同、转让模式相同的可明确区分的商品或服务，作为一项履约义务处理。

企业已收或应收客户对价，尚须向客户提供相应的商品或服务，这项义务在账上确认为**合同负债**。订阅服务商常把预先收取或已到期应收、尚未确认为收入的部分列作**递延收入**。如果企业在履约前已经取得无条件收款权，客户还未付款，账上就同时有应收账款和合同负债。判断收款权是否成立，要看合同条款，单凭一张发票还不够。

见《企业会计准则第 14 号——收入》第九、四十一条、`IFRS 15` 第 22、106 段及 `ASC 606-10-25-14`、`606-10-45-2`。

## 例子

假设一年期订阅从第四季度第一天开始，当天开票，全年费用 120 M 美元立即到期。服务商每月提供等量的服务。到季末，已经提供了三个月的服务，还欠客户九个月。

如果客户当天付清，或拖到下季才付款，第四季度的报表会有哪些不同？假设款项均可收回，忽略融资及税费影响。

![季初全年费用 120 到期，季内确认收入 30，期末合同负债 90。当日付清则收款 120，应收为零。下季才付款则本季收款为零，期末应收 120。单位为 M 美元。](#fig-1)
*同一份订阅合同，只有付款日期不同。两栏分别列示当季收款额和期末应收账款余额（单位为 M 美元）。*

履约进度相同，确认的收入和剩下的合同负债就相同。客户什么时候付钱，决定了期末是现金还是应收账款。

假设应收账款和合同负债都属于流动项目。开票当日，在收款和提供服务之前，两项同时增加，对[[working-capital|经营净营运资本]]的影响正好抵消。收款使应收账款减少，经营净营运资本随之下降。履约的影响恰好相反。每提供一个月的服务，合同负债就减少一个月的服务费，经营净营运资本相应增加。

## 性质

**开票额与收入.** 假设所有合同都在履约前开票，款项开票时即到期，收入全从合同负债转出，且没有汇率、并购或退款等其他影响。设当期开票额为 $B_t$，当期收入为 $R_t$，期末合同负债为 $L_t$。则
$$
L_t-L_{t-1}=B_t-R_t.
$$
在这些条件下，可以用收入和负债变动倒推开票额。

即使开票额增长慢于收入，合同负债也可能增加。例如，上年同期的开票额和收入分别为 120 和 100，本期分别增长 $3\%$ 和 $18\%$。金额以 M 美元计，
$$
\Delta L_t=120\times1.03-100\times1.18=5.6.
$$
开票额上年同期就比收入高，增速虽慢，本期的金额仍然较大。

**开票频率.** 一份三年期合同，原先在签约时一次开出全部账单。如果改为分三年等额开票，即使合同总价不变，首年的开票额也会下降。此时还要看已经签约而尚未开票的服务。

## 关联

**剩余履约义务.** 企业披露的剩余履约义务（remaining performance obligations，`RPO`）金额，是分摊给期末尚未履行或尚未履行完毕的履约义务的交易价格。尚未开票的部分也可能包括在内。

Verisign（`VRSN`）在域名注册期内均匀确认注册服务收入。其 2025 年 `10-K` 的递延收入附注说明，年末递延收入余额就是剩余履约义务总额。

Salesforce（`CRM`）在 2026 财年 `10-K` 中说明，对已开票、尚未提供的服务，公司确认应收账款和递延收入。`CRM` 披露的 `RPO` 除了递延收入，还包括尚未开票的金额。公司把全部 `RPO` 中预计在未来十二个月内确认为收入的部分称为 current RPO（`cRPO`）。

把 `RPO` 与[[order-backlog|在手订单]]比较时，要核对取消条款、交易价格和披露豁免。判断续约是否放缓，还要查合同期限和汇率变化。

# deferred revenue

A subscription provider collects a year's fee in advance. How much revenue has it earned that day? If the contract promises only a year of service starting tomorrow, none. The provider still owes a full year of service. Many companies report this liability as **deferred revenue**.

Does a deferred revenue balance then mean the customer has already paid? That depends on the payment terms.

## Definition

A **performance obligation** is a promise in a contract to transfer a distinct good or service, or a distinct bundle of goods or services, to a customer. A series of distinct goods or services that are substantially the same and have the same pattern of transfer is treated as one performance obligation.

A **contract liability** arises when a seller has received payment or is entitled to it but still owes the customer the corresponding goods or services. Subscription providers often label the portion billed in advance or prepaid but not yet earned **deferred revenue**. If the seller has an unconditional right to payment before performance, it records both a receivable and a contract liability before collecting any cash. The contract terms determine that right. An invoice alone does not establish it.

See China's Accounting Standard for Business Enterprises No. 14, articles 9 and 41, `IFRS 15`, paragraphs 22 and 106, and `ASC 606-10-25-14` and `606-10-45-2`.

## Examples

Suppose a one-year subscription starts on the first day of the fourth quarter. The entire USD 120 million fee is invoiced and due that day. The customer receives the same service each month. At quarter-end, the provider has delivered three months of service and still owes nine.

How do the fourth-quarter statements differ if the customer pays immediately or waits until next quarter? Assume full collection and ignore financing effects and taxes.

![The full 120 falls due at the start of the quarter. Revenue is 30 and the closing contract liability is 90. Immediate payment gives collections of 120 and zero receivables. Payment next quarter leaves collections at zero and receivables at 120. Amounts in USD millions.](#fig-1)
*One subscription with two payment dates. The figures show quarterly collections and closing receivables in millions of US dollars.*

The same service has been provided in both cases, so revenue and the closing contract liability are identical. The payment date determines whether the seller holds cash or a receivable at quarter-end.

Assume both the receivable and the contract liability are current. On billing, before collection or performance, their effects on [[working-capital|operating working capital]] cancel out. Collection reduces the receivable and operating working capital. Each month of service reduces the liability by one month's fee, increasing operating working capital by the same amount.

## Properties

**Billings and revenue.** Assume every contract is billed before performance, invoices are due on issue and all revenue is released from contract liabilities. Set aside currency effects, acquisitions, refunds and other changes. Let $B_t$ denote billings, $R_t$ revenue and $L_t$ the closing contract liability. Then
$$
L_t-L_{t-1}=B_t-R_t.
$$
Under these assumptions, revenue and the change in the liability allow us to infer billings.

The liability can grow even when billings grow more slowly than revenue. Suppose billings and revenue were 120 and 100 in the same quarter last year and rose by $3\%$ and $18\%$, respectively. In millions of US dollars,
$$
\Delta L_t=120\times1.03-100\times1.18=5.6.
$$
Billings started from a higher base and still exceed revenue this quarter.

**Billing frequency.** Switching from a single upfront invoice for a three-year contract to annual invoices reduces first-year billings even if the contract value stays the same. What services are already under contract but still unbilled?

## Connections

**Remaining performance obligations.** The amount disclosed for remaining performance obligations (`RPO`) is the transaction price allocated to obligations unsatisfied or partially unsatisfied at the reporting date. It may include unbilled amounts.

Verisign (`VRSN`) recognizes domain registration revenue evenly over the registration term. Its 2025 Form 10-K states in the deferred revenues note that its year-end deferred revenue balance represented its aggregate remaining performance obligations.

Salesforce (`CRM`) explains in its fiscal 2026 Form 10-K that billing before service gives rise to accounts receivable and unearned revenue. Its RPO includes unbilled amounts as well. The portion of total RPO expected to become revenue in the next twelve months is current RPO (`cRPO`).

Comparing RPO with [[order-backlog|order backlog]] requires checking cancellation terms, transaction prices and disclosure exemptions. To assess renewal trends, also look at contract duration and currency movements.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[>=Stealth,every node/.style={font=\small,align=center},box/.style={draw=teal!65!black,fill=teal!6,rounded corners=3pt,minimum width=3.15cm,minimum height=1.55cm}]
  \node[box,minimum width=5.8cm] (bill) at (0,0) {\textbf{季初到期} $120$\\[3pt]当季收入 $120\times3/12=30$\\[1pt]期末合同负债 $120-30=90$};
  \node[box,fill=black!3] (pay) at (-1.84,-3.12) {\textbf{当天付清}\\[3pt]本季收款 $120$\\[2pt]期末应收 $0$};
  \node[box,fill=black!3] (late) at (1.84,-3.12) {\textbf{下季才付}\\[3pt]本季收款 $0$\\[2pt]期末应收 $120$};
  \draw[->,teal!65!black,thick]
    (pay.north |- bill.south) -- (pay.north);
  \draw[->,teal!65!black,thick]
    (late.north |- bill.south) -- (late.north);
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[>=Stealth,every node/.style={font=\small,align=center},box/.style={draw=teal!65!black,fill=teal!6,rounded corners=3pt,minimum width=3.15cm,minimum height=1.55cm}]
  \node[box,minimum width=5.8cm] (bill) at (0,0) {\textbf{Due at start of quarter} $120$\\[3pt]Revenue $120\times3/12=30$\\[1pt]Closing liability $120-30=90$};
  \node[box,fill=black!3] (pay) at (-1.84,-3.12) {\textbf{Paid on day one}\\[3pt]Collected $120$\\[2pt]Receivable $0$};
  \node[box,fill=black!3] (late) at (1.84,-3.12) {\textbf{Paid next quarter}\\[3pt]Collected $0$\\[2pt]Receivable $120$};
  \draw[->,teal!65!black,thick]
    (pay.north |- bill.south) -- (pay.north);
  \draw[->,teal!65!black,thick]
    (late.north |- bill.south) -- (late.north);
\end{tikzpicture}
```
