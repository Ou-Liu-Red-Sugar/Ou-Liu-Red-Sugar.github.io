+++
order = 52
catalog_order = 611
related = ["ebit", "net-debt", "ebitda", "credit-spread-and-repo-funding", "going-concern", "working-capital", "cash-flow-statement"]
aliases = ["利息覆盖倍数", "已获利息倍数", "ICR", "times interest earned"]
keywords = ["利息备付率", "DSCR", "偿债备付率", "CFADS", "debt service coverage ratio", "固定支出保障倍数", "fixed-charge coverage", "AT&T", "AT&T Inc.", "T", "DIRECTV"]
passages = [
  { url = "/zh/notebook/debt-financing-cash-troughs/#nb-e05-solvency-ratios", order = 203 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/debt-financing-cash-troughs/"
zh = "NB-E05 · 债务、融资与现金低谷"
en = "NB-E05 · Debt, Financing and Cash Troughs"

[[references]]
author = "Aswath Damodaran"
title = "Understanding Financial Statements"
url = "https://pages.stern.nyu.edu/~adamodar/pdfiles/papers/finstate.pdf"
lang = "en"
locators = [{ locator = "Interest Coverage Ratios", page = 58 }]

[[references]]
author = "中国证监会宁夏监管局"
title = "读懂定期报告｜什么是利息保障倍数？"
url = "https://www.csrc.gov.cn/ningxia/c105510/c7398729/content.shtml"
lang = "zh"
locators = [{ locator = "利息保障倍数的定义及别名" }]

[[references]]
author = "US Securities and Exchange Commission, Division of Corporation Finance"
title = "Non-GAAP Financial Measures, Compliance and Disclosure Interpretations"
url = "https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures"
lang = "en"
locators = [{ locator = "Questions 103.01–103.02, earnings and operating income" }]

[[references]]
author = "AT&T Inc."
title = "Form 10-K for the year ended December 31, 2025"
url = "https://www.sec.gov/Archives/edgar/data/732717/000073271726000120/t-20251231.htm"
lang = "en"
locators = [{ locator = "Consolidated Statements of Income, 2025 column" }, { locator = "Note 10, Equity Method Investments — sale of DIRECTV" }, { locator = "Note 11, Debt — Credit Agreements" }, { locator = "Note 23, Consolidated Statements of Income — interest expense incurred and capitalized interest" }, { locator = "Note 23, Cash and Cash Flows — interest and investing outflows" }]

[[references]]
author = "US Securities and Exchange Commission"
title = "AT&T Inc. — Interest Paid, Excluding Capitalized Interest, Operating Activities"
url = "https://data.sec.gov/api/xbrl/companyconcept/CIK0000732717/us-gaap/InterestPaidNet.json"
lang = "en"
locators = [{ locator = "us-gaap:InterestPaidNet, CY2025, accession 0000732717-26-000120" }]

[[references]]
author = "AT&T Inc."
title = "Second Amended and Restated Credit Agreement, November 3, 2025"
url = "https://www.sec.gov/Archives/edgar/data/732717/000119312525262515/d935272dex101.htm"
lang = "en"
locators = [{ locator = "Section 1.01, Consolidated EBITDA and Net Debt for Borrowed Money" }, { locator = "Section 5.03, Financial Covenant" }]

[[references]]
author = "Public-Private Infrastructure Advisory Facility and International Finance Corporation"
title = "Fostering the Development of Greenfield Mining-Related Transport Infrastructure Through Project Financing"
url = "https://ppp.worldbank.org/sites/default/files/2025-03/Greenfield-mining-related-transport-infrastructure.pdf"
lang = "en"
locators = [{ locator = "Debt service coverage ratio for the period", page = 38 }]

[[references]]
author = "British Business Bank"
title = "What is cash flow available for debt servicing (CFADS)?"
url = "https://www.british-business-bank.co.uk/businesses/business-guidance/guidance-articles/finance/what-is-cfads"
lang = "en"
locators = [{ locator = "Calculating CFADS — Starting with EBITDA" }]

[[references]]
author = "Egan-Jones Ratings Company"
title = "NRSRO Exhibit #1, Performance Measurement Statistics (September 30, 2015)"
url = "https://www.sec.gov/Archives/edgar/data/1651331/000165133115000003/NRSRO_Exhibit_1_093015.pdf"
lang = "en"
locators = [{ locator = "R5a, Adjusted Fixed Charge Coverage", page = 10 }]
+++

# 利息保障倍数

一家公司去年的息税前利润是同期利息费用的 3 倍。今年 6 月底，一笔债券到期，公司为什么还可能缺钱还本？

## 定义

**盈利与利息费用.**

**利息保障倍数**（interest coverage ratio，ICR，又称已获利息倍数）衡量企业当期的盈利是同期利息费用的多少倍。本文用[[ebit|息税前利润]]（EBIT）衡量盈利。设 $I$ 为计算当期税前利润时已扣除的利息费用总额，不抵减利息收入。把这笔费用加回税前利润，就得到 EBIT。

$$
\mathrm{ICR}=\frac{\mathrm{EBIT}}{I},\qquad I>0.
$$

有些公司在[[income-statement|利润表]]上只列财务费用净额。这个净额可能已经扣除了利息收入，还可能包含汇兑损益。要找出 $I$，就得查附注中单列的利息费用。到期应还的本金不在这笔费用里。

## 例子

**年中借新还旧.**

回到开头的例子。假设这家公司发行了两笔债券，每笔本金 600 M 美元，票面年利率都是 $5\%$。两笔债券去年全年都在计息，每年 6 月底和 12 月底各付半年的利息。所有债券都按面值发行，没有发行费用。公司没有其他借款，也没有利息资本化，每年的 EBIT 都是 180 M 美元。

在这些条件下，全年利息费用与当年付息额相等。去年的利息费用和利息保障倍数如下，金额以 M 美元计。

$$
\begin{aligned}
I&=1{,}200\times5\%=60,\\
\mathrm{ICR}&=180/60=3.
\end{aligned}
$$

今年 6 月 30 日，其中一笔债券到期。公司当天付清两笔债券上半年的利息，另发行一笔本金同为 600 M 美元的新债，用收到的钱偿还到期本金。新债从 7 月 1 日起按 $10.5\%$ 的年利率计息，付息日不变。另一笔旧债仍按 $5\%$ 计息。

![单位为 M 美元。上半年两笔旧债各计息 15，合计 30。下半年未到期的旧债计息 15，新债计息 31.5，合计 46.5。](#fig-1)
*6 月底付的还是两笔旧债的利息。到 12 月底，只有年中借新还旧的那笔债要按新利率付息。*

新债今年只计半年的利息。假设两笔债券的本金和利率到明年年底都不再变动，明年两次付息的金额就都和今年 12 月底一样。下标 $1$ 和 $2$ 分别表示今年和明年，金额以 M 美元计。

$$
\begin{aligned}
I_1&=30+46.5=76.5,\\
\mathrm{ICR}_1&=180/76.5\approx2.35,\\[2pt]
I_2&=2\times46.5=93,\\
\mathrm{ICR}_2&=180/93\approx1.94.
\end{aligned}
$$

## 性质

**还本当天的资金缺口.**

在年中借新还旧的例子里，我们假定公司能在 6 月底发债筹到钱。如果新债款没能按时到账，还本付息时公司还差多少钱？

年初，公司有 40 M 美元可以自由动用。上半年，公司从客户那里收到的钱，扣除付给供应商和员工的款项、实缴税款和购置设备的支出后，还剩 70 M 美元。假设这些收付都在 6 月 30 日还本付息前完成，期间没有其他收支。

这样一来，公司手头有 110 M 美元。当天除了要偿还一笔债券的本金，还得付两笔债券的利息。以 M 美元计，资金缺口为

$$
(600+30)-(40+70)=520.
$$

去年的盈利足以负担当年的利息。今年 6 月底，公司能否按时还本付息，还得看它能否及时筹到这 520 M 美元。

假如新债款按时到账，公司付完本息还剩 80 M 美元。若打算改用银行授信，就要查公司能否在还本付息前满足提款条件、届时能提取多少。判断公司能否[[going-concern|持续经营]]，也得看这些融资安排能否落实。

## 关联

**同一份年报里的两种口径.**

两个人查同一份年报，用同一笔利息费用，也可能算出不同的保障倍数。以 AT&T（`T`）2025 年合并利润表为例，全年利息费用为 6,804 M 美元。按《债务、融资与现金低谷》的算法，用营业利润 24,162 M 美元近似 EBIT，利息保障倍数为

$$
24{,}162/6{,}804\approx3.55.
$$

按本文口径，从税前利润 27,007 M 美元出发，加回利息费用。以下金额以 M 美元计。

$$
\begin{aligned}
\mathrm{EBIT}&=27{,}007+6{,}804\\
&=33{,}811,\\
\mathrm{ICR}&=33{,}811/6{,}804\approx4.97.
\end{aligned}
$$

两种算法的分子相差 9,649 M 美元。比起营业利润，本文算出的 EBIT 还包括两项收益，一项是按[[equity-method|权益法]]确认的投资收益 1,895 M 美元，另一项是其他收益净额 7,754 M 美元。

其中，`T` 在 2025 年出售 DIRECTV 股权，确认了约 5,600 M 美元的收益，计入其他收益净额。直接用 4.97 倍估计下一年靠日常经营能负担多少利息，就会把这笔出售收益也算进去。

## 补充

### 利息费用和实际付息额

债券利息按期计提，到付息日才支付。例如，12 月计提的利息若在次年 1 月支付，利息费用和现金流出就分属两个年度。债券若折价发行，折价摊销也会增加利息费用，当期却不必为这笔摊销额另付现金。

要分清利息费用和付息额，可以对照 AT&T（`T`）2025 年报附注 23 里的两张表。先看合并利润表的补充资料。全年发生的利息为 7,025 M 美元，其中 221 M 美元按规定[[capitalization-expensing|资本化]]，计入相关资产的成本。以 M 美元计，当期利息费用为

$$
I=7{,}025-221=6{,}804.
$$

当年实际付了多少？这要另查附注 23 里[[cash-flow-statement|现金流量表]]的补充资料。付息一栏列出 6,625 M 美元。美国证监会的结构化申报数据将这一项标为 `InterestPaidNet`，只计经营活动中支付的利息，不含资本化利息。

同一张表还列出两笔计入投资活动现金流出的利息。资本开支中有 165 M 美元的在建项目利息，购置频谱的支出中有 56 M 美元的利息。以 M 美元计，全年实际付息额为

$$
6{,}625+165+56=6{,}846.
$$

### 销量下滑时的利息保障倍数

一家化工企业只生产一种产品，产量与销量相等。公司今年的销售收入为 1,250 万元。每 100 元销售收入扣除变动成本后还剩 40 元，即[[contribution-margin|边际贡献率]]为 $40\%$。公司全年的固定经营成本为 300 万元，利息费用为 50 万元，没有其他损益。

假设明年销量下降 $25\%$，单价、单位变动成本、固定经营成本和利息费用均不变，产量仍与销量相等。明年销售收入将降至 937.5 万元。两年的息税前利润如下，下标 $1$ 和 $2$ 分别表示今年和明年，金额以万元计。

$$
\begin{aligned}
\mathrm{EBIT}_1&=1{,}250\times40\%-300=200,\\
\mathrm{EBIT}_2&=937.5\times40\%-300=75.
\end{aligned}
$$

利息保障倍数从 $200/50=4$ 降到 $75/50=1.5$。由于固定经营成本没有随销量下降，收入少了四分之一，EBIT 却减少了 $62.5\%$。这就是[[operating-leverage|经营杠杆]]的作用。

前面假设利息费用不变。如果公司还需要再融资，[[credit-spread-and-repo-funding|信用利差]]扩大可能推高新债利率，保障倍数还会更低。

### 偿债备付率

项目融资中常用**偿债备付率**（debt service coverage ratio，DSCR）比较项目当期可用于偿债的现金流（cash flow available for debt service，CFADS）和同期应付的本息。设当期应付利息为 $J$，应还本金为 $P$，且 $J+P>0$。

$$
\mathrm{DSCR}=\frac{\mathrm{CFADS}}{J+P}.
$$

假设年中借新还旧的公司只经营一个项目，债务也只有那两笔债券。上半年项目产生的现金流中有 70 M 美元可用于偿债，6 月 30 日应付利息 30 M 美元、应还本金 600 M 美元。上半年的偿债备付率为

$$
\frac{70}{30+600}\approx0.11.
$$

年初已有的 40 M 美元现金和新发债券筹得的款项都能用来还债。两笔钱都不属于项目在上半年产生的现金流，因而不计入 CFADS。

这 70 M 美元也可以从[[ebitda|息税折旧摊销前利润]]（EBITDA）推算。假设项目上半年 EBITDA 为 115 M 美元，实缴所得税 10 M 美元，[[working-capital|经营净营运资本]]增加 10 M 美元，另有 25 M 美元用于支付[[capex-maintenance-vs-growth|维持性资本开支]]。

这里的经营净营运资本不含现金和借款，也剔除了应付利息、应交所得税和应付设备款。利息在分母中计算，税款和设备支出则按实际支付额单独扣除，因而不应再通过营运资本的变动调整一次。假设没有其他调整，金额以 M 美元计。

$$
\mathrm{CFADS}=115-10-10-25=70.
$$

可用于偿债的现金流已经扣过所得税，分母用到期应还的本金即可，无须再把本金折成税前金额。

### 利息和租金

若企业还要支付固定租金，可以考察盈利对利息和租金两项固定支出的保障程度。设本期租金 $R$ 已全额计入当期费用，利息费用 $I$ 不含租赁利息。一种**固定支出保障倍数**的算法是

$$
\frac{\mathrm{EBIT}+R}{I+R}.
$$

EBIT 已经扣过租金。要衡量扣除两项固定支出前的盈利，就得先把租金加回来。若[[lease-accounting|租赁]]成本已拆成折旧和利息，套用这个公式前还要调整两项费用的口径。

### 贷款协议中的 3.75 倍

AT&T（`T`）于 2025 年 11 月 3 日签订了一份循环信贷协议。按协议第 5.03 节，每个财季末，公司的[[net-debt|净负债]]与截至当日连续四个季度的合并息税折旧摊销前利润（EBITDA）之比不得超过 3.75 倍。两项金额都按第 1.01 节的约定计算。例如，合并 EBITDA 要剔除权益法损益等项目。

要判断 `T` 是否符合约定，得按协议计算杠杆比率。3.55 倍和 4.97 倍衡量的是盈利对利息费用的保障程度，都不能与这项杠杆比率的上限直接比较。

# interest coverage ratio

Last year, a company’s earnings before interest and taxes were three times its interest expense. Why might it still be short of cash when one of its bonds matures on June 30 this year?

## Definition

**Earnings and interest expense.**

The **interest coverage ratio** (ICR), also called times interest earned, measures how many times a company’s earnings cover its interest expense for the same period. Here we use [[ebit|earnings before interest and taxes]] (EBIT). Let $I$ be the gross interest expense deducted in arriving at pretax income, before any offset for interest income. Adding $I$ back to pretax income gives EBIT.

$$
\mathrm{ICR}=\frac{\mathrm{EBIT}}{I},\qquad I>0.
$$

If the [[income-statement|income statement]] shows only net finance costs, look for interest expense in the notes. The net amount may include interest income and foreign exchange gains or losses. Principal due at maturity does not enter this calculation.

## Examples

**Refinancing at midyear.**

Suppose the company in the opening example had two bonds outstanding throughout last year. Each had a face value of USD 600 million and an annual coupon of $5\%$, payable in equal installments on June 30 and December 31. All bonds are issued at par with no issuance costs. The company has no other debt and capitalizes no interest. Annual EBIT stays at USD 180 million.

Under these assumptions, interest expense equals cash interest paid each year. For last year, with amounts in millions of US dollars, we have

$$
\begin{aligned}
I&=1{,}200\times5\%=60,\\
\mathrm{ICR}&=180/60=3.
\end{aligned}
$$

On June 30 this year, the company pays interest on both bonds. One matures that day. The company issues a new USD 600 million bond and uses the proceeds to repay the maturing bond. The new bond accrues interest at $10.5\%$ a year from July 1, with no change in payment dates. The other bond continues to pay $5\%$.

![Interest in USD millions. In June the company pays 15 on each bond, or 30 in total. In December it pays 15 on the remaining old bond and 31.5 on the new one, or 46.5 in total.](#fig-1)
*Both June payments are at the original rate. Only the bond issued at midyear carries the higher rate in December.*

The higher rate applies for just six months this year. If principal and rates stay the same through next year, each of next year’s two interest payments will equal this December’s payment. Subscripts $1$ and $2$ denote this year and next year. Amounts are in millions of US dollars.

$$
\begin{aligned}
I_1&=30+46.5=76.5,\\
\mathrm{ICR}_1&=180/76.5\approx2.35,\\[2pt]
I_2&=2\times46.5=93,\\
\mathrm{ICR}_2&=180/93\approx1.94.
\end{aligned}
$$

## Properties

**Cash shortfall at maturity.**

In the refinancing example, we assumed the company could raise the money on June 30. If the new issue settles late, how much more cash will the company need on the due date?

The company began the year with USD 40 million of unrestricted cash. In the first half, it collected enough from customers to pay suppliers, employees and taxes and to buy equipment, with USD 70 million left over. Assume all those receipts and payments cleared before the June 30 debt payments fell due and there were no other cash flows.

That leaves USD 110 million to pay interest on both bonds and repay the principal on one. The shortfall, in millions of US dollars, is

$$
(600+30)-(40+70)=520.
$$

Last year’s earnings easily covered that year’s interest expense. To make the June 30 payments this year, the company still needs to raise USD 520 million.

If the new bond proceeds arrive on time, the company will have USD 80 million left after paying principal and interest. If it plans to use a bank facility instead, can it meet the conditions and draw enough before payment is due? The answer matters when assessing whether the company can continue as a [[going-concern|going concern]].

## Connections

**Two readings of the same income statement.**

Two readers of the same income statement can agree on interest expense and still calculate different coverage ratios. AT&T (`T`) reported interest expense of USD 6,804 million in its 2025 consolidated income statement. The notebook entry “Debt, Financing and Cash Troughs” uses operating income as a proxy for EBIT. Using the reported operating income of USD 24,162 million gives

$$
24{,}162/6{,}804\approx3.55.
$$

Here we start with pretax income of USD 27,007 million and add back interest expense. In millions of US dollars, the calculation is

$$
\begin{aligned}
\mathrm{EBIT}&=27{,}007+6{,}804\\
&=33{,}811,\\
\mathrm{ICR}&=33{,}811/6{,}804\approx4.97.
\end{aligned}
$$

The USD 9,649 million difference between EBIT and operating income comes from two lines. [[equity-method|Equity in net income of affiliates]] contributed USD 1,895 million and other income, net, contributed USD 7,754 million.

Other income included a gain of about USD 5,600 million on the sale of `T`’s stake in DIRECTV in 2025. Using 4.97 times to estimate how much interest the following year’s ordinary operations could cover would carry that gain into the estimate.

## Supplements

### Interest expense and cash interest paid

Interest accrues between payment dates. Interest accrued in December but paid in January adds to one year’s expense and the next year’s cash outflow. Amortizing a bond discount also adds to expense without requiring an extra cash payment in that period.

Compare two tables in Note 23 to AT&T’s 2025 financial statements. The income statement disclosures show that AT&T (`T`) incurred USD 7,025 million in interest and [[capitalization-expensing|capitalized]] USD 221 million as part of the cost of assets. In millions of US dollars, interest expense for the year was

$$
I=7{,}025-221=6{,}804.
$$

How much interest did `T` actually pay in 2025? The supplementary [[cash-flow-statement|cash flow]] disclosures in the same note show USD 6,625 million on the interest line. The SEC’s `InterestPaidNet` tag identifies this as interest paid in operating activities, excluding capitalized interest.

The cash flow table also identifies interest paid as part of two investing outflows. Capital expenditures included USD 165 million of interest during construction, and spectrum purchases included another USD 56 million. Total cash interest paid, in millions of US dollars, was

$$
6{,}625+165+56=6{,}846.
$$

### Coverage when sales fall

A chemical company makes one product and sells everything it produces. Sales this year are CNY 12.5 million. For every CNY 100 in sales, the company has CNY 40 left after variable costs. Its [[contribution-margin|contribution margin ratio]] is therefore $40\%$. Fixed operating costs are CNY 3 million and interest expense is CNY 500,000. There are no other items of income or expense.

Suppose sales volume falls $25\%$ next year. Production still matches sales, and the selling price, variable cost per unit, total fixed operating costs and interest expense stay the same. Revenue falls to CNY 9.375 million. Subscripts $1$ and $2$ denote this year and next year. Amounts are in units of CNY 10,000.

$$
\begin{aligned}
\mathrm{EBIT}_1&=1{,}250\times40\%-300=200,\\
\mathrm{EBIT}_2&=937.5\times40\%-300=75.
\end{aligned}
$$

Interest coverage falls from $200/50=4$ to $75/50=1.5$. With fixed costs unchanged, a $25\%$ fall in sales cuts EBIT by $62.5\%$. This is the effect of [[operating-leverage|operating leverage]].

We have held interest expense constant. If the company also needs to refinance, wider [[credit-spread-and-repo-funding|credit spreads]] could push up the rate on new debt and reduce coverage further.

### Debt service coverage

In project finance, the **debt service coverage ratio** (DSCR) compares cash flow available for debt service (CFADS) with principal and interest due over the same period. Let $J$ denote interest due and $P$ principal due, with $J+P>0$.

$$
\mathrm{DSCR}=\frac{\mathrm{CFADS}}{J+P}.
$$

Suppose the bond issuer operates a single project and the two bonds are its only debt. In the first half of the year, the project generated USD 70 million for debt service. Interest of USD 30 million and principal of USD 600 million fell due on June 30. The first-half ratio is

$$
\frac{70}{30+600}\approx0.11.
$$

The company can use both its USD 40 million in opening cash and the proceeds of the new bond to service debt. CFADS excludes both amounts because they did not come from the project’s operations during the first half.

We can also derive the USD 70 million from [[ebitda|earnings before interest, taxes, depreciation and amortization]] (EBITDA). Assume first-half EBITDA of USD 115 million, cash income taxes of USD 10 million, a USD 10 million increase in [[working-capital|operating working capital]] and USD 25 million paid for [[capex-maintenance-vs-growth|maintenance capital expenditures]].

Operating working capital here excludes cash and borrowings. It also excludes interest payable, income taxes payable and amounts owed for equipment. Interest enters the denominator, and the cash payments for taxes and equipment are deducted separately. With no other adjustments, CFADS in millions of US dollars is

$$
\mathrm{CFADS}=115-10-10-25=70.
$$

CFADS is already net of cash taxes. Use the principal actually due in the denominator without grossing it up for tax.

### Interest and rent

A company that pays fixed rent can measure how well earnings cover both interest and rent. Let $R$ be rent for the period and $I$ interest expense. If EBIT is after the full rent expense and $I$ excludes lease interest, one measure of **fixed-charge coverage** is

$$
\frac{\mathrm{EBIT}+R}{I+R}.
$$

EBIT already reflects the rent expense. Adding it back gives earnings before both rent and interest. If the company accounts for a [[lease-accounting|lease]] by recognizing depreciation and interest separately, adjust for that treatment before using the formula.

### The 3.75 limit in AT&T’s credit agreement

AT&T (`T`) signed a revolving credit agreement on November 3, 2025. Section 5.03 requires a leverage ratio of no more than 3.75 at the end of each fiscal quarter. The numerator is [[net-debt|net debt]] for borrowed money at quarter-end. The denominator is consolidated earnings before interest, taxes, depreciation and amortization (EBITDA) for the four quarters then ended.

Section 1.01 defines both measures. For example, the agreement excludes equity method earnings and losses from consolidated EBITDA.

Testing compliance requires the leverage ratio defined in the agreement. The interest coverage ratios of 3.55 and 4.97 measure earnings relative to interest expense, so neither can be tested against the 3.75 limit.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[every node/.style={font=\normalsize,inner sep=0pt}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node[anchor=west] at (0,0) {每半年付息一次};
  \node[anchor=east] at (7.1,0) {单位：M 美元};
  \draw[black!25] (0,-0.34)--(7.1,-0.34);
  \node[sea,anchor=west] at (0,-0.82) {旧债};
  \node[sea,anchor=east] at (7.1,-0.82) {$600\times5\%/2=15$};
  \node[rust,anchor=west] at (0,-1.56) {新债};
  \node[rust,anchor=east] at (7.1,-1.56) {$600\times10.5\%/2=31.5$};
  \draw[black!25] (0,-2.04)--(7.1,-2.04);
  \node[anchor=west] at (0,-2.53) {本年付息额};
  \node at (3.74,-2.53) {6 月底};
  \node at (6.04,-2.53) {12 月底};
  \fill[sea!7] (2.68,-2.98) rectangle (4.8,-3.78);
  \fill[rust!9] (4.98,-2.98) rectangle (7.1,-3.78);
  \node[anchor=west] at (0,-3.38) {借新还旧};
  \node[sea] at (3.74,-3.38) {$15$};
  \node[rust] at (6.04,-3.38) {$31.5$};
  \fill[sea!7] (2.68,-3.91) rectangle (4.8,-4.71);
  \fill[sea!7] (4.98,-3.91) rectangle (7.1,-4.71);
  \node[anchor=west] at (0,-4.31) {另一笔旧债};
  \node[sea] at (3.74,-4.31) {$15$};
  \node[sea] at (6.04,-4.31) {$15$};
  \draw[black!25] (0,-4.95)--(7.1,-4.95);
  \node[anchor=west] at (0,-5.42) {合计};
  \node at (3.74,-5.42) {$30$};
  \node at (6.04,-5.42) {$46.5$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[every node/.style={font=\normalsize,inner sep=0pt}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node[anchor=west] at (0,0) {Semiannual interest};
  \node[anchor=east] at (7.1,0) {USD millions};
  \draw[black!25] (0,-0.34)--(7.1,-0.34);
  \node[sea,anchor=west] at (0,-0.82) {Old bonds};
  \node[sea,anchor=east] at (7.1,-0.82) {$600\times5\%/2=15$};
  \node[rust,anchor=west] at (0,-1.56) {New bond};
  \node[rust,anchor=east] at (7.1,-1.56) {$600\times10.5\%/2=31.5$};
  \draw[black!25] (0,-2.04)--(7.1,-2.04);
  \node[anchor=west] at (0,-2.53) {This year};
  \node at (3.74,-2.53) {June 30};
  \node at (6.04,-2.53) {Dec 31};
  \fill[sea!7] (2.68,-2.98) rectangle (4.8,-3.78);
  \fill[rust!9] (4.98,-2.98) rectangle (7.1,-3.78);
  \node[anchor=west] at (0,-3.38) {Refinanced};
  \node[sea] at (3.74,-3.38) {$15$};
  \node[rust] at (6.04,-3.38) {$31.5$};
  \fill[sea!7] (2.68,-3.91) rectangle (4.8,-4.71);
  \fill[sea!7] (4.98,-3.91) rectangle (7.1,-4.71);
  \node[anchor=west] at (0,-4.31) {Other bond};
  \node[sea] at (3.74,-4.31) {$15$};
  \node[sea] at (6.04,-4.31) {$15$};
  \draw[black!25] (0,-4.95)--(7.1,-4.95);
  \node[anchor=west] at (0,-5.42) {Total};
  \node at (3.74,-5.42) {$30$};
  \node at (6.04,-5.42) {$46.5$};
\end{tikzpicture}
```
