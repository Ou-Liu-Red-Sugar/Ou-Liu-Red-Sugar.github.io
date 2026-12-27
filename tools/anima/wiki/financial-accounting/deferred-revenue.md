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

客户开通一年的订阅服务，当天就付清了年费。服务商收到了钱，还欠客户一整年的服务，所以先把这笔年费列为**递延收入**（deferred revenue），随后按月提供服务，逐月[[revenue-recognition|确认收入]]。

如果合同规定年费在开通当天到期，客户却没按时付款，服务商的账上还有递延收入吗？

## 定义

**服务商的承诺与客户的欠款.**

服务商承诺向客户提供一年的订阅服务，这项承诺是它的**履约义务**。只要年费已经收到或已经到期，服务商就要把尚未提供的服务对应的金额列为**合同负债**。这就是上面说的递延收入。

客户即使逾期未付，服务商仍有合同负债。按合同约定，开通当天服务商就取得了无条件收取全年费用的权利，所以账上还会多一笔[[accounts-receivable|应收账款]]。判断这笔钱是否已经到期，要看合同约定，单凭发票还看不出来。

## 例子

**季末的应收账款与合同负债.**

假设客户在第四季度第一天开通服务，合同不可撤销。服务商当天开票，全年费用 120 美元也在当天到期。各月的服务相同，收入按月等额确认。

如果客户拖到下季才付，第四季度的报表会有哪些不同？假设年费能全额收回，不计利息、税费和减值。

![季初全年费用 120 到期，季内确认收入 30，期末合同负债 90。当日付清则收款 120，应收为零。下季才付款则本季收款为零，期末应收 120。单位为美元。](#fig-1)
*同一份订阅合同，只有付款日期不同。两栏分别列示当季收款额和期末应收账款余额（单位为美元）。*

为什么右栏的应收账款有 120 美元，合同负债却只有 90 美元？客户还欠着全年的费用，服务商已经提供了三个月的服务，余下的义务只对应九个月的费用。

## 性质

**开票额与收款额.**

两种情形下，服务商本季都开出了 120 美元的账单，确认的收入也都是 30 美元。要判断客户到底付了多少钱，还得查应收账款的变动或收款记录。

## 关联

**尚未开票的服务费.**

把这份不可撤销的订阅合同延长到三年，每年的服务费仍是 120 美元。服务商在每年服务开始时开票，年费当天到期。第一年的账单上只有 120 美元，后两年的 240 美元在哪里能看到？

可以查附注中披露的**剩余履约义务**（remaining performance obligations，`RPO`）。这项金额是分摊给期末尚未履行或尚未履行完毕的履约义务的交易价格。

假设整份合同都在披露范围内。服务开始三个月后，合同负债只包括第一年剩下的 90 美元，`RPO` 还包括后两年未开票的服务费。

$$
\mathrm{RPO}=90+2\times120=330\ \text{美元}.
$$

## 补充

### 履约义务的认定与准则依据

**履约义务**是企业在合同中向客户转让一项可明确区分的商品、服务或其组合的承诺。一系列实质相同、转让模式相同的可明确区分的商品或服务，作为一项履约义务处理。

见《企业会计准则第 14 号——收入》第九、四十一条、[[accounting-standards|`IFRS 15`]] 第 22、106 段及 `ASC 606-10-25-14`、`606-10-45-2`。

### 付款日期怎样影响经营净营运资本

如果应收账款和合同负债都是流动项目，按不含现金的口径计算[[working-capital|经营净营运资本]]，可以看出付款时间对季末余额的影响。以下金额以美元计。

$$
\begin{aligned}
\text{当天付清}&:\quad 0-90=-90,\\
\text{下季才付}&:\quad 120-90=30.
\end{aligned}
$$

第一种情形下，客户已经为未来九个月的服务付了钱。第二种情形下，服务商已经提供了价值 30 美元的服务，却还没收到钱。

### 从收入和合同负债倒算开票额

假设服务商总在履约前开票，款项当天到期，客户不会在开票前预付。这样，每笔开票额都会先增加合同负债，服务商每确认一笔收入就相应冲减合同负债。这里不考虑汇率变动、并购、退款等其他影响。

设当期开票额为 $B_t$，当期收入为 $R_t$，期末合同负债为 $L_t$。则
$$
B_t=R_t+(L_t-L_{t-1}).
$$

以一年期订阅为例，合同生效前，服务商还没有这笔合同负债。因此，当季开票额为

$$
B_t=30+(90-0)=120\ \text{美元}.
$$

### 开票额增长较慢，合同负债仍会增加

假设一家订阅服务商上年同期的开票额和收入分别为 120 M 美元和 100 M 美元，本期分别增长 $3\%$ 和 $18\%$。服务商在履约前开票，款项当天到期，客户也都等到开票才付款。若合同负债只随开票和收入确认而变动，本季的变动额如下（单位为 M 美元）。
$$
\Delta L_t=120\times1.03-100\times1.18=5.6.
$$
开票额原本就比收入高。虽然这两个数的差距缩小了，本季开票额仍比收入多 560 万美元，合同负债也就比季初增加了 560 万美元。

### Verisign 与 Salesforce 的年报

Verisign（`VRSN`）要求客户预付域名注册和续期费用，在注册期内均匀确认收入。其 2025 年 `10-K` 的递延收入附注说明，年末递延收入余额就是剩余履约义务总额。

Salesforce（`CRM`）在 2026 财年 `10-K` 中说明，公司通常按年开票，客户一般须在开票后 30 天内付款。对于已经开票但还没有提供的服务，公司同时确认应收账款和递延收入。`CRM` 披露的 `RPO` 除了递延收入，还包括尚未开票的金额。公司把全部 `RPO` 中预计在未来十二个月内确认为收入的部分称为 current RPO（`cRPO`）。

### 在手订单、续约和年度经常性收入

把 `RPO` 与[[order-backlog|在手订单]]比较时，要核对取消条款、交易价格和披露豁免。判断续约是否放缓，还要查合同期限和汇率变化。上面那份三年合同的剩余价款跨越多个年度，不能直接当作[[annual-recurring-revenue|年度经常性收入]]。

# deferred revenue

A customer pays for a year’s subscription on the day the service starts. The provider has the cash but still owes a full year of service. It records the fee as **deferred revenue** and [[revenue-recognition|recognizes revenue]] each month as it provides the service.

What if the annual fee is due on day one but the customer misses the payment? Does the provider still have deferred revenue?

## Definition

**What each party owes.**

The provider’s promise to supply a year of service is its **performance obligation**. Once the fee is paid or falls due, whichever comes first, the provider records a **contract liability** for the service it still owes. Subscription providers often call that liability deferred revenue.

The liability therefore exists even if the customer pays late. The contract also gives the provider an unconditional right to collect the fee, so it records a [[accounts-receivable|receivable]] for the unpaid amount. The contract terms determine when payment is due. An invoice alone cannot settle that question.

## Examples

**Two balances at quarter-end.**

Suppose a noncancellable one-year subscription starts on the first day of the fourth quarter. The provider bills the full USD 120 that day, and payment is due immediately. It supplies the same service each month and recognizes revenue evenly over the year.

How do the fourth-quarter statements differ if the customer waits until next quarter to pay? Assume full collection and ignore interest, taxes and impairment.

![The full 120 falls due at the start of the quarter. Revenue is 30 and the closing contract liability is 90. Immediate payment gives collections of 120 and zero receivables. Payment next quarter leaves collections at zero and receivables at 120. Amounts in US dollars.](#fig-1)
*One subscription with two payment dates. The figures show quarterly collections and closing receivables in US dollars.*

In the right-hand column, the customer still owes the full USD 120. The provider has already supplied three months of service. Only nine months remain, so the contract liability is down to USD 90.

## Properties

**Billings and collections.**

In both cases the provider billed USD 120 and recognized USD 30 of revenue. To find out how much cash it collected, we need to check the change in receivables or the payment records.

## Connections

**Services yet to be billed.**

Now suppose the customer signs a noncancellable three-year contract at the same USD 120 a year. The provider bills at the start of each year, with payment due then. Only USD 120 appears on the first bill. Where can we find the other USD 240?

Look in the notes for **remaining performance obligations** (`RPO`). The amount disclosed is the transaction price allocated to obligations that are wholly or partly unsatisfied at the reporting date.

Suppose the disclosure covers the entire agreement. Three months into the contract, the liability covers only the remaining USD 90 of the first year. RPO also includes the two unbilled years. In US dollars,

$$
\mathrm{RPO}=90+2\times120=330.
$$

## Supplements

### Identifying a performance obligation

A **performance obligation** is a promise in a contract to transfer a distinct good or service, or a distinct bundle of goods or services, to a customer. A series of distinct goods or services that are substantially the same and have the same pattern of transfer is treated as one performance obligation.

See China's Accounting Standard for Business Enterprises No. 14, articles 9 and 41, [[accounting-standards|`IFRS 15`]], paragraphs 22 and 106, and `ASC 606-10-25-14` and `606-10-45-2`.

### How payment dates affect working capital

Assume the receivable and the contract liability are both current. Excluding cash, the contract contributes the following amounts to [[working-capital|operating net working capital]] at quarter-end, in US dollars.

$$
\begin{aligned}
\text{On time}&:\quad 0-90=-90,\\
\text{Overdue}&:\quad 120-90=30.
\end{aligned}
$$

In the first case, the customer has financed nine months of future service. In the second, the provider has supplied three months of service on credit.

### Estimating billings from revenue and contract liabilities

Suppose the provider always bills before service begins. Payment is due on the invoice date, and no customer pays before then. Billing increases the contract liability, and recognizing revenue reduces it. Set aside currency effects, acquisitions, refunds and other changes.

Let $B_t$ denote billings, $R_t$ revenue and $L_t$ the closing contract liability. Then
$$
B_t=R_t+(L_t-L_{t-1}).
$$

For the one-year contract, the opening liability was zero. The billings for the quarter, in US dollars, were

$$
B_t=30+(90-0)=120.
$$

### When billings grow more slowly than revenue

Suppose a provider bills before service, requires immediate payment and receives no earlier advances. Its billings and revenue were USD 120 million and USD 100 million in the same quarter last year and rose by $3\%$ and $18\%$, respectively. Assuming no other changes, the contract liability increased this quarter by the following amount (in millions of US dollars).

$$
\Delta L_t=120\times1.03-100\times1.18=5.6.
$$
Billings started from a higher base and still exceed revenue this quarter. The excess of 5.6 is the increase in the liability since the start of the quarter.

### What Verisign and Salesforce disclose

At Verisign (`VRSN`), fees for domain registrations and renewals are due in advance. The company recognizes revenue evenly over the registration term. Its 2025 Form 10-K states in the deferred revenues note that its year-end deferred revenue balance represented its aggregate remaining performance obligations.

Salesforce (`CRM`) explains in its fiscal 2026 Form 10-K that it typically bills annually and requires payment within 30 days of invoicing. Billing before service gives rise to accounts receivable and unearned revenue. Its RPO includes unbilled amounts as well. The portion of total RPO expected to become revenue in the next twelve months is current RPO (`cRPO`).

### Backlog, renewals and annual recurring revenue

Comparing RPO with [[order-backlog|order backlog]] requires checking cancellation terms, transaction prices and disclosure exemptions. To assess renewal trends, also look at contract duration and currency movements. RPO can span several years of service, so it cannot be used directly as [[annual-recurring-revenue|annual recurring revenue]].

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
