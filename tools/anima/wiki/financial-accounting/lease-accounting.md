+++
order = 8
catalog_order = 517
related = ["enterprise-value-bridge", "free-cash-flow", "invested-capital", "earnings-quality"]
aliases = ["使用权资产", "ROU Asset"]
keywords = ["ASC 842", "IFRS 16", "租赁负债", "租赁期开始日", "lease liability", "right-of-use asset"]
passages = [
  { url = "/zh/notebook/debt-financing-cash-troughs/#nb-e05-debt-structure", order = 201 },
  { url = "/zh/notebook/earnings-quality-comparability/#nb-e06-quality", order = 208 },
  { url = "/fieldnotes/register/#MSFT", order = 358 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/debt-financing-cash-troughs/"
zh = "NB-E05 · 债务、融资与现金低谷"
en = "NB-E05 · Debt, Financing and Cash Troughs"

[[sources]]
collection = "notebook"
url = "/zh/notebook/earnings-quality-comparability/"
zh = "NB-E06 · 盈利质量与可比口径"
en = "NB-E06 · Earnings Quality and Comparability"

[[references]]
author = "财政部"
title = "企业会计准则第 21 号——租赁"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/201910/t20191028_3411190.htm"
lang = "zh"
locators = [{ locator = "第四、五、十四至十八、二十一、二十三、二十四、三十、三十二、五十三条" }]

[[references]]
author = "财政部"
title = "租赁准则实施问答"
url = "https://kjs.mof.gov.cn/zt/kjzzss/sswd/zlzzsswd/202104/t20210425_3691861.htm"
lang = "zh"
locators = [{ locator = "租赁付款在现金流量表中的列报" }]

[[references]]
author = "IFRS Foundation"
title = "IFRS 16 Leases"
url = "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-16-leases/"
lang = "en"
locators = [{ locator = "Paragraphs 5, 9, 22–27, 32, 36 and 50" }]

[[references]]
author = "IFRS Foundation"
title = "IAS 7 Statement of Cash Flows"
url = "https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/"
lang = "en"
locators = [{ locator = "Paragraph 33 before IFRS 18" }]

[[references]]
author = "IFRS Foundation"
title = "IFRS 18 implementation webinar"
url = "https://www.ifrs.org/content/dam/ifrs/supporting-implementation/ifrs-18/grouping-slides.pdf"
lang = "en"
locators = [{ locator = "Changes to the statement of cash flows", page = 17 }]

[[references]]
author = "FASB"
title = "ASU 2016-02, Leases, Section A"
url = "https://storage.fasb.org/ASU%202016-02_Section%20A.pdf"
lang = "en"
locators = [{ locator = "ASC 842-20-25-6", page = 108 }, { locator = "ASC 842-20-30-5", page = 109 }, { locator = "ASC 842-20-45-5(c)", page = 115 }]

[[references]]
author = "Microsoft Corporation"
title = "Form 10-Q, December 31, 2025"
url = "https://www.sec.gov/Archives/edgar/data/789019/000119312526027207/msft-20251231.htm"
lang = "en"
locators = [{ locator = "Note 12 · Leases" }]

[[references]]
author = "IFRS Community"
title = "Recognition and Measurement of Leases (IFRS 16)"
url = "https://ifrscommunity.com/knowledge-base/ifrs-16-recognition-and-measurement-of-leases/"
lang = "en"
locators = [{ locator = "Example · Initial measurement of the right-of-use asset and lease liability" }]
[[references]]
author = "Hong Kong Institute of Certified Public Accountants"
title = "HKFRS 16 Leases, Staff Summary, May 2016"
url = "https://www.hkicpa.org.hk/-/media/HKICPA-Website/HKICPA/section6_standards/technical_resources/pdf-file/staff-summary/2016/summary_hkfrs16.pdf"
lang = "en"
locators = [
  { locator = "Paragraph 13 · Depreciation and interest", page = 2 },
]

[[references]]
author = "Hong Kong Institute of Certified Public Accountants"
title = "SME-FRF & SME-FRS, August 2005"
url = "https://www.hkicpa.org.hk/-/media/HKICPA-Website/HKICPA/section6_standards/standards/sme-frf%2C-a-%2Csme-frs.pdf"
lang = "en"
locators = [
  { locator = "Paragraph 5.9 · Operating leases", page = 31 },
]

[[references]]
author = "Hong Kong Institute of Certified Public Accountants"
title = "SME-FRF & SME-FRS Resource Centre"
url = "https://www.hkicpa.org.hk/en/Standards-setting/Standards/Resource-centre/SMP-and-SME-Resource-Centre/smefrfre2020"
lang = "en"
locators = [
  { locator = "Qualifying criteria" },
]

[[references]]
author = "Hong Kong Institute of Certified Public Accountants"
title = "HKFRS 18 · Presentation and Disclosure in Financial Statements"
url = "https://www.hkicpa.org.hk/en/Standards-setting/Standards/New-and-major-standards/New-and-Major-Standards/HKFRS18"
lang = "en"
locators = [{ locator = "Effective date and early application" }]

[[references]]
author = "Hong Kong Institute of Certified Public Accountants"
title = "HKFRS 18 · A paradigm shift in financial performance presentation"
url = "https://aplus.hkicpa.org.hk/jul-24-hkfrs-18-a-paradigm-shift-in-financial-performance-presentation/"
lang = "en"
locators = [{ locator = "Consequential amendments to HKAS 7 · Classification of interest and dividend cash flows" }]
+++

# 租赁资本化与使用权资产

2024 年 12 月，一家上市零售商签下五年门店租约，先付了 2 万美元租金。房东到 2025 年 1 月 1 日才把门店交给零售商使用。从这天起，零售商有权使用门店五年，期间每年年末还要支付 10 万美元租金。

租约签了，钱也付了一部分，零售商什么时候才把门店的使用权列入[[balance-sheet|资产负债表]]？已经付过的 2 万美元又记在哪里？

## 定义

**门店交付日.**

出租人把门店交给承租人使用的那天，就是**租赁期开始日**。这家店在 2025 年 1 月 1 日交付。零售商当天把未来五年使用门店的权利确认为**使用权资产**（right-of-use asset，`ROU`），把尚未支付的租金折成现值，确认为**租赁负债**。

以下金额以千美元计。假设年折现率为 $6\%$，除上年已付的租金外，没有其他调整。交付日确认的租赁负债 $L_0$ 和使用权资产 $A_0$ 分别为
$$
\begin{aligned}
L_0&=\sum_{t=1}^{5}\frac{100}{1.06^t}\approx421.2,\\
A_0&=L_0+20\approx441.2.
\end{aligned}
$$

两者相差的 20 就是上年预付的租金。这笔钱已经付清，无需计入租赁负债。它是取得门店使用权的成本，零售商在交付日把它从预付款项转入使用权资产。

## 例子

**第一年的租赁费用.**

假设租期届满时零售商将门店归还房东。把预付的 20 和五次年末付款合起来，这五年的租金是 520。其中多少计入 2025 年的费用？

## 性质

**年末付款与经营现金流.**

2025 年实际付给房东的只有年末那笔 100。比较付租后的[[free-cash-flow|自由现金流]]时，得先查这笔钱有多少已经列为[[operating-cash-flow|经营活动现金流出]]。从经营活动现金流量净额中扣除付现资本支出后，还要扣除列入[[financing-cash-flow|筹资活动现金流]]的那部分租金。

## 关联

**租赁负债以外的付款承诺.**

只看租赁负债，未必能看全以后的租金支出。比如门店另按销售额的一定比例付租，这部分没有保底的提成租金通常不计入初始租赁负债。要估算这部分租金，还得预测门店的销售额。

还有些租约已经签好，租赁期还没开始。比如 2024 年底，房东还没交付门店，零售商却已承诺此后每年付租。只查当时的租赁负债，就会漏掉这五次付款。

## 补充

### 租赁的认定与简化处理

当客户以一定对价换取在一段时间内控制某项已识别资产使用的权利时，合同就包含**租赁**。在这段时间里，客户既要有权主导资产的使用，又要有权获得使用该资产所产生的几乎全部经济利益。

按 `IFRS 16`，租赁期不超过十二个月且不含购买选择权的短期租赁，承租人可以按资产类别选择不确认使用权资产和租赁负债。

符合条件并采用香港中小企财务报告准则（`SME-FRS`）的企业另按该准则第 5.9 段处理经营租赁，通常按直线法确认租赁费用。

### 折现率、初始直接费用和租赁激励

**租赁负债**反映承租人尚未履行的付款义务。若开始日尚未支付的款项只有 $N$ 笔固定租金，第 $t$ 期末的租金为 $R_t$，每期折现率为 $r$，则租赁负债的初始金额为
$$
L_0=\sum_{t=1}^{N}\frac{R_t}{(1+r)^t}.
$$
如果零售商能够确定租赁内含利率，就用该利率折现。否则用自己的增量借款利率。

以中国内地的第 21 号准则和 `IFRS 16` 为例，使用权资产的初始成本以租赁负债为基础，加上在开始日或之前支付的租金、初始直接费用和应计入成本的拆除、复原支出估计额，再扣除已取得的租赁激励。

见《企业会计准则第 21 号——租赁》第四、五、十四至十八条和 `IFRS 16` 第 9、22–27 段。

### 中国内地 · 折旧和利息

按《企业会计准则第 21 号——租赁》，零售商在五年内对使用权资产按直线法计提[[depreciation-amortization|折旧]]，同时按期初的租赁负债计息。2025 年的两项费用分别为
$$
\begin{aligned}
\text{折旧}&=A_0/5\approx88.2,\\
\text{利息}&=L_0\times6\%\approx25.3.
\end{aligned}
$$

两项合计约 113.5。以后每年偿还一部分本金，利息会逐年减少，折旧保持不变。

### 香港 · 折旧和利息

按 `HKFRS 16` 的成本模式，假设零售商在五年内对使用权资产按直线法计提[[depreciation-amortization|折旧]]，利息按租赁负债的期初余额计算。2025 年的两项费用分别为
$$
\begin{aligned}
\text{折旧}&=A_0/5\approx88.2,\\
\text{利息}&=L_0\times6\%\approx25.3.
\end{aligned}
$$

首年费用合计约 113.5。此后折旧不变，利息随着本金的偿还逐年减少。

### 美国 · 经营租赁的单项费用

若按美国 `ASC 842` 将这份合同归为经营租赁，零售商通常将全部固定租金按租期均摊，每年确认一项租赁费用
$$
\frac{20+5\times100}{5}=104.
$$
上年预付的 20 也分五年计入费用，所以每年的租赁费用比年末实付的租金高出 4。

如果这份合同归为融资租赁，承租人通常要分别确认使用权资产摊销和利息。

### 国际准则 · 折旧和利息

假设零售商采用 `IFRS 16` 的成本模式，在五年内按直线法计提[[depreciation-amortization|折旧]]。首年利息按租赁负债的期初余额计算。2025 年的两项费用分别为
$$
\begin{aligned}
\text{折旧}&=A_0/5\approx88.2,\\
\text{利息}&=L_0\times6\%\approx25.3.
\end{aligned}
$$

两项合计约 113.5。以后随着本金减少，利息逐年下降，折旧保持不变。

### 两种方法下五年费用为什么相同

如果分别确认折旧和利息，五年期满时，使用权资产已提足折旧。五次年末付款合计 500，其中超过初始本金的部分就是利息。五年费用合计为
$$
\underbrace{(L_0+20)}_{\text{折旧}}+\underbrace{(500-L_0)}_{\text{利息}}=520,
$$
这与按美国经营租赁处理时每年确认 104、五年合计确认 520 的结果相同。

### 同样的租金对 EBITDA 的影响

美国准则下的融资租赁通常分别确认使用权资产摊销和利息，经营租赁通常只确认一项租赁费用。这一区别会影响[[ebitda|息税折旧摊销前利润]]（`EBITDA`）。

假设从[[net-income|净利润]]出发，只加回利息、所得税、折旧和摊销。上例采用 `IFRS 16` 时，折旧和利息都加回了。美国经营租赁下的租赁费用为 104，按这个算法不予加回。其他条件相同时，前者的 `EBITDA` 高出 104，实际支付的租金却一样。

### 中国内地 · 100 全部列入筹资活动

按第 21 号准则第五十三条，偿还租赁负债支付的本金和利息都列为筹资活动现金流出。经营现金流尚未扣除这笔租金，计算付租后的自由现金流时要再减去 100。

### 香港 · 本金与利息分列

假设零售商没有提前采用 `HKFRS 18`，按一贯的会计政策把支付的利息列入经营活动。经营现金流已经扣除了 25.3 的利息，计算付租后的自由现金流时只需再扣除列入筹资活动的本金。

$$
100-25.3=74.7.
$$

### 美国 · 经营租赁付款

本例按 `ASC 842` 的经营租赁处理，年末付的 100 全部列为经营活动现金流出。经营现金流已经扣除整笔付款，计算付租后的自由现金流时无需再扣。

### 国际准则 · 本金和利息分列

假设零售商没有提前采用 `IFRS 18`，按一贯的会计政策将支付的利息列入经营活动。经营现金流已经扣除了 25.3 的利息，还要扣除列入筹资活动的本金。

$$
100-25.3=74.7.
$$

### 对照三种现金流列报方式

横栏表示付给房东的 100。对比各行的筹资活动部分，可以看出从经营现金流算起还得扣多少租金。图中 `IFRS 16` 一行假设 2025 年没有提前采用 `IFRS 18`，并一贯将支付的利息列入经营活动。

![金额单位为千美元。按美国经营租赁处理，2025 年支付的租金 100 全部列为经营流出。国际准则示例将利息 25.3 列为经营流出，本金 74.7 列为筹资流出。中国内地准则下本息全部列为筹资流出。](#fig-1)
*同一份租约在三种列报方式下的现金流出（千美元）。上年预付的 20 不计入 2025 年的现金流。*

### 2027 年起的利息列报

采用 `IFRS 18` 或香港的 `HKFRS 18` 之前，这家零售商可以把支付的利息列入经营活动，也可以列入筹资活动，选定后要保持前后一致。

两项准则分别自 2027 年 1 月 1 日或以后开始的年度报告期间生效，均可提前采用。假设这家零售商既不以投资为主业，也不以向客户提供融资为主业。采用新准则后，它要把支付的利息列入筹资活动，因而这笔租金的本息都列为筹资活动现金流出。

### Microsoft 尚未起租的数据中心

Microsoft（`MSFT`）在截至 2025 年 12 月 31 日的 `10-Q` 附注 12 中披露，尚未开始的租赁承诺为 1,551 亿美元，主要涉及数据中心。和零售商等房东交付门店时一样，`MSFT` 当时还不能使用这些资产，因此尚未确认相应的租赁负债。

### 企业价值和租金的处理

比较[[ev-to-ebitda|企业价值与 EBITDA 之比]]时，要核对分子有没有计入租赁负债，分母有没有扣除租赁费用。若估值用的现金流已扣除全部租金，[[enterprise-value-bridge|从企业价值推算股权价值]]时再扣相应的租赁负债，就会把这笔负担算两次。

# lease accounting

In December 2024 a publicly traded retailer signs a five-year store lease and pays USD 20,000 up front. The landlord makes the premises available on January 1, 2025. The retailer can use the store for five years from that date and must still pay USD 100,000 at the end of each year.

The retailer has signed the lease and paid some rent. When does the right to use the store appear on its [[balance-sheet|balance sheet]]? What happens to the USD 20,000 already paid?

## Definition

**When the premises become available.**

The lease **commencement date** is January 1, 2025, when the landlord makes the store available. On that date the retailer records the right to use the store for five years as a **right-of-use asset** (`ROU` asset). It recognizes the present value of unpaid rent as a **lease liability**.

Amounts in this example are in USD thousands. Assume an annual discount rate of $6\%$ and no adjustments other than the rent prepaid in December. On January 1, 2025, the retailer recognizes a lease liability $L_0$ and a right-of-use asset $A_0$ of
$$
\begin{aligned}
L_0&=\sum_{t=1}^{5}\frac{100}{1.06^t}\approx421.2,\\
A_0&=L_0+20\approx441.2.
\end{aligned}
$$

The retailer transfers the December prepayment from prepaid rent to the cost of the right-of-use asset. It no longer owes this amount, so the asset exceeds the liability by 20. No cash changes hands that day.

## Examples

**The first year’s expense.**

Assume the retailer returns the store at the end of the lease. The prepayment of 20 and five annual payments of 100 bring total rent to 520. How much of that total appears as expense in 2025?

## Properties

**Year-end rent and operating cash flow.**

The only cash paid to the landlord in 2025 is the year-end payment of 100. To compare [[free-cash-flow|free cash flow]] after rent, first check how much of the payment is already an [[operating-cash-flow|operating outflow]]. After deducting cash capital expenditures from operating cash flow, subtract only the portion classified as a [[financing-cash-flow|financing outflow]].

## Connections

**Payments outside the lease liability.**

The lease liability may leave out some future payments. A store may owe a percentage of sales as rent. If there is no guaranteed minimum, this variable component generally falls outside the initial lease liability. Forecasting rent payments then requires a sales estimate.

Consider the retailer at the end of December 2024. It has already signed up for five annual payments, but the lease has yet to commence. None of those payments appears in the year-end lease liability.

## Supplements

### Identifying a lease and applying exemptions

In a **lease**, the customer obtains control over the use of an identified asset for a specified period in exchange for consideration. The customer must have both the right to direct its use and the right to obtain substantially all the economic benefits from using it during that period.

For a lease of no more than twelve months with no purchase option, `IFRS 16` allows a lessee to elect by class of underlying asset to expense short-term lease payments without recognizing a right-of-use asset or liability.

For eligible businesses using Hong Kong’s `SME-FRS`, paragraph 5.9 generally calls for straight-line recognition of operating lease expense.

### Discount rate, direct costs and lease incentives

The **lease liability** is the obligation to make lease payments. If the only remaining payments are $N$ fixed amounts $R_t$ due at the end of each period, the initial liability at a discount rate of $r$ per period is
$$
L_0=\sum_{t=1}^{N}\frac{R_t}{(1+r)^t}.
$$
The retailer uses the interest rate implicit in the lease if it can readily determine it. Otherwise, it uses its incremental borrowing rate.

Under China’s Standard No. 21 and `IFRS 16`, the cost of the right-of-use asset includes the initial liability, rent paid at or before commencement, initial direct costs and qualifying estimates of dismantling and restoration costs, less lease incentives received.

See Articles 4, 5 and 14–18 of China’s Accounting Standard for Business Enterprises No. 21 and paragraphs 9 and 22–27 of `IFRS 16`.

### Mainland China · Depreciation and interest

Under China’s Standard No. 21, assume straight-line [[depreciation-amortization|depreciation]] of the right-of-use asset over five years. The retailer calculates interest on the opening lease liability. The expenses for 2025 are
$$
\begin{aligned}
\text{Depreciation}&=A_0/5\approx88.2,\\
\text{Interest}&=L_0\times6\%\approx25.3.
\end{aligned}
$$

The two expenses total about 113.5 in year one. As the retailer repays principal, interest falls while depreciation stays the same.

### Hong Kong · Depreciation and interest

Under the `HKFRS 16` cost model, assume straight-line [[depreciation-amortization|depreciation]] of the asset over five years. Interest accrues on the opening lease liability. The expenses for 2025 are
$$
\begin{aligned}
\text{Depreciation}&=A_0/5\approx88.2,\\
\text{Interest}&=L_0\times6\%\approx25.3.
\end{aligned}
$$

First-year expense is about 113.5. Depreciation remains constant and interest falls as the retailer pays down the liability.

### United States · A single operating lease cost

If the lease qualifies as an operating lease under US `ASC 842`, the retailer generally spreads the fixed payments evenly over the term. The annual lease expense is
$$
\frac{20+5\times100}{5}=104.
$$
Each year’s expense includes 4 of the rent prepaid in December, so it exceeds the year-end cash payment by 4.

A finance lease generally gives rise to separate amortization of the right-of-use asset and interest expense.

### IFRS · Depreciation and interest

Under the `IFRS 16` cost model, assume straight-line [[depreciation-amortization|depreciation]] over five years. Interest accrues on the opening liability. The expenses for 2025 are
$$
\begin{aligned}
\text{Depreciation}&=A_0/5\approx88.2,\\
\text{Interest}&=L_0\times6\%\approx25.3.
\end{aligned}
$$

Total expense in 2025 is about 113.5. Depreciation stays the same while interest falls as the retailer pays down the liability.

### Why total expense is the same over five years

Under the depreciation and interest model, the retailer depreciates the entire asset. Total interest equals the five year-end payments less the original principal, so total expense is
$$
\underbrace{(L_0+20)}_{\text{Depreciation}}+\underbrace{(500-L_0)}_{\text{Interest}}=520,
$$
the same total as five years of US operating lease expense at 104 a year.

### How the same lease affects EBITDA

For a US finance lease, amortization of the right-of-use asset and interest are generally recognized separately. A US operating lease generally gives rise to a single lease expense. This distinction affects [[ebitda|earnings before interest, taxes, depreciation and amortization]] (`EBITDA`).

Suppose we calculate EBITDA by adding only those four items back to [[net-income|net income]]. Under `IFRS 16` both depreciation and interest are added back. The single operating lease expense of 104 under US GAAP remains a deduction. All else equal, EBITDA is 104 higher under `IFRS 16` even though the cash payments are identical.

### Mainland China · All 100 in financing

Article 53 of China’s Standard No. 21 classifies payments of both principal and interest on a lease liability as financing outflows. Neither component has reduced operating cash flow. Deduct the full 100 when calculating free cash flow after rent.

### Hong Kong · Splitting principal and interest

Suppose the retailer has not adopted `HKFRS 18` early and consistently classifies interest paid as an operating outflow. Operating cash flow already reflects interest of 25.3. Only the principal in financing activities remains to be deducted.

$$
100-25.3=74.7.
$$

### United States · Operating lease payments

For this operating lease under `ASC 842`, the full 100 paid at year-end is an operating outflow. Operating cash flow already reflects the payment, so there is no further deduction for rent.

### IFRS · Splitting principal and interest

Suppose the retailer has not adopted `IFRS 18` early and consistently classifies interest paid as an operating outflow. Operating cash flow already reflects interest of 25.3. To calculate free cash flow after rent, deduct the principal reported in financing activities.

$$
100-25.3=74.7.
$$

### Three ways the payment can appear in cash flows

Each bar represents the same payment of 100. The financing portion is the amount still to be deducted from operating cash flow. The `IFRS 16` row assumes no early adoption of `IFRS 18` in 2025 and a consistent policy of classifying interest paid as an operating outflow.

![In USD thousands, all 100 paid in 2025 is an operating outflow for a US operating lease. The IFRS example puts 25.3 in operating and 74.7 in financing. Under Chinese standards all 100 is financing.](#fig-1)
*Cash flow classifications for the same lease (USD thousands). The 20 paid the previous year has no effect on 2025 cash flows.*

### Interest paid under the 2027 amendments

Before adopting `IFRS 18` or Hong Kong’s `HKFRS 18`, this retailer can classify interest paid as either operating or financing cash flows. It must apply the chosen policy consistently.

Both standards take effect for annual reporting periods beginning on or after January 1, 2027. Early adoption is permitted. Suppose the retailer neither invests in assets nor provides financing to customers as a main business activity. After adoption it classifies interest paid as financing, so principal and interest on the lease are both financing outflows.

### Microsoft’s data center commitments

In Note 12 to its Form 10-Q for December 31, 2025, Microsoft (`MSFT`) disclosed USD 155.1 billion of leases that had yet to commence, primarily for datacenters. Like the retailer before it took possession, `MSFT` had not reached the point of recognizing these lease liabilities.

### Enterprise value and rent

When comparing [[ev-to-ebitda|EV/EBITDA]] multiples, check whether enterprise value includes lease liabilities and whether EBITDA reflects rent expense. If the cash flows used in a valuation already reflect rent in full, deducting the corresponding lease liability in the [[enterprise-value-bridge|bridge from enterprise value to equity value]] counts the obligation twice.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[every node/.style={font=\small}, op/.style={draw=teal!65!black,fill=teal!10},fin/.style={draw=red!55!black,fill=orange!12}]
  \node[anchor=west] at (-0.1,3.50) {\textbf{ASC 842}\quad 经营租赁};
  \draw[op] (0,2.56) rectangle (7.2,3.24);
  \node at (3.6,2.90) {经营活动 $100$};
  \node[anchor=west] at (-0.1,2.10) {\textbf{IFRS 16}\quad 利息列入经营活动};
  \draw[op] (0,1.16) rectangle (1.82,1.84);
  \draw[fin] (1.82,1.16) rectangle (7.2,1.84);
  \node at (0.91,1.50) {经营 $25.3$};
  \node at (4.51,1.50) {筹资活动 $74.7$};
  \node[anchor=west] at (-0.1,0.7) {\textbf{CAS 21}\quad 本金和利息均列入筹资活动};
  \draw[fin] (0,-0.24) rectangle (7.2,0.44);
  \node at (3.6,0.10) {筹资活动 $100$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[every node/.style={font=\small},op/.style={draw=teal!65!black,fill=teal!10},fin/.style={draw=red!55!black,fill=orange!12}]
  \node[anchor=west] at (-0.1,3.50) {\textbf{ASC 842}\quad Operating lease};
  \draw[op] (0,2.56) rectangle (7.2,3.24);
  \node at (3.6,2.90) {Operating $100$};
  \node[anchor=west] at (-0.1,2.10) {\textbf{IFRS 16}\quad Interest in operating cash flow};
  \draw[op] (0,1.16) rectangle (1.82,1.84);
  \draw[fin] (1.82,1.16) rectangle (7.2,1.84);
  \node[align=center,font=\footnotesize] at (0.91,1.50) {Operating\\[-1pt]$25.3$};
  \node at (4.51,1.50) {Financing $74.7$};
  \node[anchor=west] at (-0.1,0.7) {\textbf{CAS 21}\quad Principal and interest in financing};
  \draw[fin] (0,-0.24) rectangle (7.2,0.44);
  \node at (3.6,0.10) {Financing $100$};
\end{tikzpicture}
```
