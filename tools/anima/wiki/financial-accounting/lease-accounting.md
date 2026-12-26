+++
order = 8
catalog_order = 517
related = ["enterprise-value-bridge", "free-cash-flow", "invested-capital", "earnings-quality"]
aliases = ["使用权资产", "ROU Asset"]
keywords = ["ASC 842", "IFRS 16"]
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
locators = [{ locator = "ASC 842-20-25-6, 30-5 and 45-5", page = 108 }]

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
+++

# 租赁资本化与使用权资产

2024 年 12 月，一家零售商签下五年门店租约，先付了 2 万美元租金。房东到 2025 年 1 月 1 日才把门店交给零售商使用。从这天起，零售商可以使用门店五年，还要在每年年末支付 10 万美元租金。

门店交付时，零售商把这五年的使用权确认为资产，把尚未支付的租金折成现值，确认为负债。先前付过的 2 万美元也是取得使用权的成本，账上却已没有这笔付款义务。因此在这份租约下，使用权资产的初始金额比租赁负债多 2 万美元。

## 定义

如果按合同约定，客户以一定的对价换取在一段时间内控制某项已识别资产使用的权利，合同就包含**租赁**。在这段时间里，客户既要有权主导资产的使用，又要有权获得使用该资产所产生的几乎全部经济利益。

出租人把资产提供给承租人使用的日期是**租赁期开始日**。按照一般规定，承租人在这一天确认租赁负债和使用权资产。

**租赁负债**反映承租人尚未履行的付款义务。若开始日尚未支付的款项只有 $N$ 笔固定租金，第 $t$ 期末的租金为 $R_t$，每期折现率为 $r$，则租赁负债的初始金额为
$$
L_0=\sum_{t=1}^{N}\frac{R_t}{(1+r)^t}.
$$
承租人能确定租赁内含利率时用该利率折现，否则用自己的增量借款利率。

**使用权资产**（right-of-use asset，`ROU`）是承租人在租赁期内使用租赁资产的权利。初始成本以租赁负债为基础，加上在开始日或之前支付的租金、初始直接费用和应计入成本的拆除、复原支出估计额，再扣除已取得的租赁激励。

见《企业会计准则第 21 号——租赁》第四、五、十四至十八条和 `IFRS 16` 第 9、22–27 段。

## 例子

**交付日.** 仍以这家门店为例，以下金额以千美元计。假设年折现率为 $6\%$，除上年已付的租金外，没有其他调整。2025 年 1 月 1 日，零售商确认的租赁负债 $L_0$ 和使用权资产 $A_0$ 分别为
$$
\begin{aligned}
L_0&=\sum_{t=1}^{5}\frac{100}{1.06^t}\approx421.2,\\
A_0&=L_0+20\approx441.2.
\end{aligned}
$$

**首年费用.** 假设租期届满后归还门店。按 `IFRS 16` 的成本模式，零售商在五年内按直线法对使用权资产计提折旧，并按租赁负债的期初余额计算首年利息。2025 年的两项费用分别为
$$
\begin{aligned}
\text{折旧}&=A_0/5\approx88.2,\\
\text{利息}&=L_0\times6\%\approx25.3.
\end{aligned}
$$
采用中国内地的第 21 号准则或香港的 `HKFRS 16` 时，零售商也会分别确认折旧和利息。

若按美国 `ASC 842` 将这份合同归为经营租赁，零售商通常将全部固定租金按租期均摊，每年确认一项租赁费用
$$
\frac{20+5\times100}{5}=104.
$$
上年预付的 20 也分五年计入费用，所以首年费用比年末实付的租金高出 4。

**首年付款.** 无论按哪套准则编报，零售商在 2025 年都只付了年末这笔租金。按 `IFRS 16`，其中 $100-25.3=74.7$ 用于偿还本金。下图假设零售商没有提前采用 `IFRS 18`，按其一贯的会计政策把利息列为经营活动现金流出。

![金额单位为千美元。按美国经营租赁处理，2025 年支付的租金 100 全部列为经营流出。国际准则示例将利息 25.3 列为经营流出，本金 74.7 列为筹资流出。中国内地准则下本息全部列为筹资流出。](#fig-1)
*同一份租约在三种列报方式下的现金流出（千美元）。已在上年支付的 20 不计入本年现金流。*

比较付租后的[[free-cash-flow|自由现金流]]时，可以从经营活动现金流量净额中扣除付现资本支出，再扣除图中列入筹资活动的付款。这样每种算法都只扣一次当年支付的租金。

## 性质

**利息的列报.** 中国第 21 号准则第五十三条要求将偿还租赁负债的本金和利息列为筹资活动现金流出。按修改前的 `IAS 7` 第 33 段，上例零售商也可选择把利息列入筹资活动。`IFRS 18` 自 2027 年 1 月 1 日或以后开始的年度报告期间生效，可以提前采用。采用后，像本例这样不以投资或向客户提供融资为主要业务的零售商，支付的利息列入筹资活动。

**费用与利润.** 美国准则下的融资租赁通常分别确认使用权资产摊销和利息。若按经营租赁处理，单项租赁费用会减少[[ebitda|息税折旧摊销前利润]]（`EBITDA`）。假设从净利润出发只加回利息、所得税、折旧和摊销，上例采用 `IFRS 16` 时，折旧和利息都已加回。美国经营租赁的费用则没有加回，所以其他条件相同时，前者的 `EBITDA` 比后者高 104。

**其他处理.** 按 `IFRS 16`，租赁期不超过十二个月且不含购买选择权的短期租赁，承租人可以按资产类别选择不确认使用权资产和租赁负债。

符合条件并采用香港中小企财务报告准则（`SME-FRS`）的企业另按该准则第 5.9 段处理经营租赁，通常按直线法确认租赁费用。

## 关联

**付款承诺.** 一些租金要等销售发生后才能确定。比如门店另按销售额的一定比例付租，这部分没有保底的提成租金通常不计入初始租赁负债。估计门店的付租压力时，还得考虑预计销售额。

已经签约、租赁期尚未开始的合同也值得看。Microsoft（`MSFT`）在截至 2025 年 12 月 31 日的 `10-Q` 附注 12 中披露，尚未开始的租赁承诺为 1,551 亿美元，主要涉及数据中心。与上例交付前的门店一样，这些合同尚未到确认租赁负债的时点。

比较[[enterprise-value-bridge|企业价值]]倍数时，要对照分子里有没有计入租赁负债，分母里的利润是否已扣租赁费用。

# lease accounting

In December 2024 a retailer signs a five-year store lease and pays USD 20,000 up front. The landlord makes the premises available on January 1, 2025. The retailer can use the store for five years from that date and must still pay USD 100,000 at the end of each year.

At commencement the retailer recognizes its right to use the store as an asset and the present value of unpaid rent as a liability. The December payment is part of the cost of that right, but the retailer no longer owes it. In this case the initial asset therefore exceeds the liability by USD 20,000.

## Definition

In a **lease**, the customer obtains control over the use of an identified asset for a specified period in exchange for consideration. The customer must have both the right to direct its use and the right to obtain substantially all the economic benefits from using it during that period.

The **commencement date** is when the lessor makes the asset available for use. Under the general model, the lessee recognizes a lease liability and a right-of-use asset on that date.

The **lease liability** is the obligation to make lease payments. If the only remaining payments are $N$ fixed amounts $R_t$ due at the end of each period, the initial liability at a discount rate of $r$ per period is
$$
L_0=\sum_{t=1}^{N}\frac{R_t}{(1+r)^t}.
$$
The lessee uses the interest rate implicit in the lease if readily determinable and otherwise uses its incremental borrowing rate.

The **right-of-use asset** (`ROU` asset) represents the lessee’s right to use the underlying asset over the lease term. Its cost includes the initial liability, rent paid at or before commencement, initial direct costs and qualifying estimates of dismantling and restoration costs, less lease incentives received.

See Articles 4, 5 and 14–18 of China’s Accounting Standard for Business Enterprises No. 21 and paragraphs 9 and 22–27 of `IFRS 16`.

## Examples

**At commencement.** Amounts in this example are in USD thousands. Assume an annual discount rate of $6\%$ and no adjustments other than the rent prepaid in December. On January 1, 2025, the retailer recognizes a lease liability $L_0$ and a right-of-use asset $A_0$ of
$$
\begin{aligned}
L_0&=\sum_{t=1}^{5}\frac{100}{1.06^t}\approx421.2,\\
A_0&=L_0+20\approx441.2.
\end{aligned}
$$

**First-year expense.** The retailer returns the store when the lease expires. Under the `IFRS 16` cost model, assume straight-line depreciation over five years. Interest accrues on the opening liability. The expenses for 2025 are
$$
\begin{aligned}
\text{Depreciation}&=A_0/5\approx88.2,\\
\text{Interest}&=L_0\times6\%\approx25.3.
\end{aligned}
$$
China’s Standard No. 21 and Hong Kong’s `HKFRS 16` also separate depreciation and interest in this example.

If the lease qualifies as an operating lease under US `ASC 842`, the retailer generally spreads the fixed payments evenly over the term. The annual lease expense is
$$
\frac{20+5\times100}{5}=104.
$$
Each year’s expense includes 4 of the rent prepaid in December, so it exceeds the year-end cash payment by 4.

**First-year cash flow.** Under each framework the only rent paid in 2025 is the year-end payment. Under `IFRS 16`, principal accounts for $100-25.3=74.7$. For the middle row of the chart, assume the retailer has not adopted `IFRS 18` early and consistently classifies interest paid as an operating outflow.

![In USD thousands, all 100 paid in 2025 is an operating outflow for a US operating lease. The IFRS example puts 25.3 in operating and 74.7 in financing. Under Chinese standards all 100 is financing.](#fig-1)
*Cash flow classifications for the same lease (USD thousands). The 20 paid the previous year has no effect on 2025 cash flows.*

To compare [[free-cash-flow|free cash flow]] after rent, deduct cash capital expenditures from operating cash flow, then deduct the lease payments shown as financing outflows. This counts each payment once.

## Properties

**Interest paid.** Article 53 of China’s Standard No. 21 classifies principal and interest payments on lease liabilities as financing outflows. Under paragraph 33 of `IAS 7`, before the amendments made by `IFRS 18`, the retailer could also choose financing for interest paid. `IFRS 18` applies to annual periods beginning on or after January 1, 2027, with early application permitted. After adoption, a retailer that neither invests in assets nor provides financing to customers as a main business activity classifies interest paid as financing.

**Expense and earnings.** For a US finance lease, amortization of the right-of-use asset and interest are generally recognized separately. For a US operating lease, the single lease expense reduces [[ebitda|earnings before interest, taxes, depreciation and amortization]] (`EBITDA`). If we calculate EBITDA by adding only those four items back to net income, the `IFRS 16` calculation adds back both expenses in the example. The US operating lease expense of 104 stays in earnings. All else equal, EBITDA is 104 higher under `IFRS 16`.

**Other treatments.** For a lease of no more than twelve months with no purchase option, `IFRS 16` allows a lessee to elect by class of underlying asset to expense short-term lease payments without recognizing a right-of-use asset or liability.

For eligible businesses using Hong Kong’s `SME-FRS`, paragraph 5.9 generally calls for straight-line recognition of operating lease expense.

## Connections

**Payment commitments.** A store may also owe a percentage of sales as rent. If there is no guaranteed minimum, this variable component generally falls outside the initial lease liability. Forecasting rent payments then requires a sales estimate.

A signed lease may also be absent from the liability because it has yet to commence. In Note 12 to its Form 10-Q for December 31, 2025, Microsoft (`MSFT`) disclosed USD 155.1 billion of leases that had yet to commence, primarily for datacenters. Like the retailer before it took possession, `MSFT` had not reached the point of recognizing these lease liabilities.

When comparing [[enterprise-value-bridge|enterprise value]] multiples, check whether the numerator includes lease liabilities and whether the earnings measure in the denominator deducts rent.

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
