+++
order = 2
catalog_order = 485
related = ["operating-cash-flow", "roic", "invested-capital", "working-capital", "capex-maintenance-vs-growth", "stock-based-compensation", "discounted-cash-flow"]
aliases = ["FCF"]
keywords = ["FCFF", "企业自由现金流", "Owner Earnings", "所有者盈余", "股权自由现金流", "FCFE"]
passages = [
  { url = "/zh/notebook/business-paths-drivers-remainder/#nb-f02-drivers-convexity", order = 147 },
  { url = "/zh/notebook/profit-capex-cash/#nb-e03-four-rulers", order = 245 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/profit-capex-cash/"
zh = "NB-E03 · 利润、资本开支与现金"
en = "NB-E03 · Profit, CapEx and Cash"

[[sources]]
collection = "notebook"
url = "/zh/notebook/business-paths-drivers-remainder/"
zh = "NB-F02 · 经营瓶颈与条件推演"
en = "NB-F02 · Operating Bottlenecks and Conditional Analysis"

[[references]]
author = "US Securities and Exchange Commission"
title = "Non-GAAP Financial Measures"
url = "https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures"
lang = "en"
locators = [
  { locator = "Question 102.07 · Free cash flow" },
]

[[references]]
author = "CFA Institute"
title = "Free Cash Flow Valuation"
url = "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/free-cash-flow-valuation"
lang = "en"
locators = [
  { locator = "Summary · FCFF and FCFE from operating cash flow" },
]

[[references]]
author = "Warren Buffett"
title = "1986 Letter to Berkshire Hathaway Shareholders"
url = "https://www.berkshirehathaway.com/letters/1986.html"
lang = "en"
locators = [
  { locator = "Appendix · Owner earnings" },
]

[[references]]
author = "IFRS Foundation"
title = "IFRS 16 Leases"
url = "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-16-leases/"
lang = "en"
locators = [
  { locator = "§ 50(a) · Principal payments on lease liabilities" },
]

[[references]]
author = "Australian Accounting Standards Board"
title = "AASB 16 Leases"
url = "https://standards.aasb.gov.au/node/3641"
lang = "en"
locators = [
  { locator = "§ 50(a) · Lessee cash flows" },
]

[[references]]
author = "Australian Accounting Standards Board"
title = "AASB 15 Revenue from Contracts with Customers"
url = "https://standards.aasb.gov.au/node/94"
lang = "en"
locators = [
  { locator = "§ 106 · Contract liabilities" },
]
+++

# 自由现金流

工厂收回货款，付过材料款、工资和税款，还得拿出一笔钱购置设备。假设工厂当年的资本开支只有这一项。把设备款从当年的经营净现金流中扣掉，剩下的就是许多公司在业绩公告里列示的**自由现金流**（free cash flow，FCF）。

假如工厂借了钱买设备，付给银行的利息还要扣吗？要算公告里的自由现金流，先看经营净现金流里有没有扣过这笔利息。要用现金流估值，还得分清我们要估的是工厂的经营业务，还是普通股股东手里的股份。

## 定义

**公司披露的自由现金流.** 记当年的[[operating-cash-flow|经营活动现金流量净额]]为 $\mathrm{OCF}$，当年为购建厂房、设备等长期经营资产实际支付的[[capex-maintenance-vs-growth|资本开支]]为 $\mathrm{CapEx}$，支出额取正数。一种常见的**自由现金流**算法是
$$
\mathrm{FCF}=\mathrm{OCF}-\mathrm{CapEx}.
$$
如果公司把付给银行的利息列为经营活动现金流出，按上式计算时就不用再扣一次利息。美国证券交易委员会（SEC）在非公认会计准则财务指标问答第 102.07 问中指出，各公司披露的自由现金流没有统一的算法。下文用 FCF 表示上式算出的金额。

**企业自由现金流.** 给经营业务估值时，要看公司完成再投资后能拿出多少钱分给债权人和股东。利息正是其中付给债权人的部分，所以**企业自由现金流**（free cash flow to the firm，FCFF）按偿付债务本息前的口径计算。用 $\mathrm{NOPAT}$ 表示不含利息抵税影响的[[nopat|税后经营利润]]，用 $I$ 表示当年的净再投资额，则
$$
\mathrm{FCFF}=\mathrm{NOPAT}-I.
$$
若公司只投资于长期经营资产和经营性[[working-capital|净营运资本]]，且除[[depreciation-amortization|折旧与摊销]]（$\mathrm{D\&A}$）外没有其他非现金调整，记经营性净营运资本的增加额为 $\Delta \mathrm{NWC}$，则
$$
I=\mathrm{CapEx}-\mathrm{D\&A}+\Delta \mathrm{NWC}.
$$

**股权自由现金流.** 付过利息后有多少现金可供普通股股东分配，还取决于当年借了多少、还了多少本金。假设工厂只靠普通股和银行借款融资，所有付现利息都列入经营活动，因而已从 FCF 中扣除。记当年净借款为 $B$，即新借入的本金减去偿还的本金。若无其他调整，**股权自由现金流**（free cash flow to equity，FCFE）为
$$
\mathrm{FCFE}=\mathrm{FCF}+B.
$$

## 例子

**扩产和备货.** 这家工厂当年的税后经营利润为 120 M 美元，已经扣除了 40 M 美元的折旧与摊销。这笔费用当年不用付现。为准备扩产，工厂还多备了价值 55 M 美元的原材料。原材料已经入库，货款也已付清。由于还没耗用，这批材料的成本仍计在存货里，没有从利润中扣除。

假设其他营运资本项目不变。工厂今年要付 115 M 美元的设备款。先不考虑借款、付息和利息抵税，工厂自己产生的现金够不够买这批设备？

![金额以 M 美元计。税后经营利润 120，加回折旧摊销 40，减去备货款 55，付息和购买设备前还剩 105。再支付设备款 115，企业自由现金流为负 10。](#fig-1)
*图中金额以 M 美元计。备货占用的现金超过了折旧与摊销，所以在考虑融资之前，工厂能拿来购置设备的现金比税后经营利润少 15 M 美元。*

工厂当年虽然盈利，单靠图中的 105 M 美元还不够买设备。扣除设备款后，企业自由现金流为负 10 M 美元。

**付息和还本.** 图中购置设备前的 105 M 美元，与工厂现金流量表上的经营活动现金流量净额差在哪里？

假设工厂当年实际支付的利息为 8 M 美元，全部列作经营活动现金流出。利息当年可以在税前全额扣除，按 $25\%$ 的税率，工厂实际少缴了 2 M 美元所得税。

此外，工厂当年偿还的本金比新借的本金多 4 M 美元。假设没有其他调整，工厂当年的三项现金流如下，金额以 M 美元计。
$$
\begin{aligned}
\mathrm{OCF}&=105-8+2=99,\\
\mathrm{FCF}&=99-115=-16,\\
\mathrm{FCFE}&=-16-4=-20.
\end{aligned}
$$
付息使工厂的现金净减少 6 M 美元，公告中的 FCF 也就比图中的 FCFF 少了这笔税后利息。净偿还本金又用去 4 M 美元，这笔支出不能抵税。股权自由现金流的缺口因此比企业自由现金流的缺口大 10 M 美元。

## 性质

**利息抵税.** 在上例中，要从 FCF 还原企业自由现金流，既要加回已付利息，也要扣掉因付息而少缴的税。记当年支付的利息为 $J$，税率为 $\tau$，则
$$
\begin{aligned}
\mathrm{FCFF}&=\mathrm{FCF}+J(1-\tau)\\
&=-16+8-2=-10.
\end{aligned}
$$

**收款时间.** 工厂要先付钱备货，等产品卖出去才收回货款。提供订阅服务的软件公司却可以先收钱，再逐月提供服务。

假设公司从 1 月到 12 月每月提供同样的服务，每月收费 100 美元。按月收款时，当月的订阅费当月收齐。如果顾客改在年初一次付清全年 1,200 美元，公司在 1 月就会多收到 1,100 美元。

到 1 月底，无论怎样收款，公司都只提供了一个月的服务，确认的收入同为 100 美元。年初预收的款项中，还有 1,100 美元对应今后 11 个月的服务，列为[[deferred-revenue|合同负债]]。

与按月收款相比，这笔合同负债使经营性净营运资本减少了 1,100 美元。若其他收支相同，1 月的利润不变，自由现金流却多了 1,100 美元。到年底，两种方式都已收齐全年的订阅费，全年自由现金流的合计数也就相同了。由于收款时间有先后，两种方式下收款的现值仍可能不同。

**维持与扩张.** 回到图中的工厂。计算当年 FCFF 时，115 M 美元的设备款全部扣除，包括用于扩产的部分。如果只求维持原有销量和竞争地位，工厂平均每年还需要投入多少钱？

Warren Buffett 在 1986 年致股东信附录中估算**所有者盈余**（owner earnings）时，从报表中的净利润出发，加回折旧等相关非现金费用，再扣除维持长期竞争地位和销量所需的年均资本开支，以及为此必须增加的营运资本。单凭工厂这一年的设备款和折旧额，无法确定维持原有业务所需的年均投入。

**租赁.** 如果工厂改租设备，按 `IFRS 16` 第 50(a) 段，承租人偿还租赁负债本金的现金流列入筹资活动。估值时若将租赁视作融资，就把新增[[lease-accounting|使用权资产]]的价值计入再投资，并在从企业价值推算股权价值时扣除租赁负债。若现金流中已按经营支出扣了全额租金，就不再扣这笔负债。

**股份支付.** 估值时若把经常性[[stock-based-compensation|股份支付]]视为人工成本，就应保留税后经营利润中已扣除的费用。如果改从经营净现金流起算，就要看公司用间接法编制现金流量表时是否加回了这笔费用。若已加回，估值时就得重新扣除。

## 关联

采用[[discounted-cash-flow|贴现现金流法]]时，用[[wacc-and-discount-rate|加权平均资本成本]]折现企业自由现金流，估算的是经营业务的[[enterprise-value|企业价值]]。用股权资本成本折现股权自由现金流，估算的是普通股的价值。

工厂当年的股权自由现金流为负 20 M 美元。已经扣过利息的经营净现金流加上新借款，还不够付设备款和偿还本金。工厂还有余钱分红吗？这就得看工厂以前积累了多少现金，补足缺口并留出日常周转所需的现金后，还有多少剩余。

# free cash flow

A manufacturer collects payment from customers and pays for materials, wages and taxes. It also pays for new equipment, its only capital expenditure for the year. Deducting the cost of that equipment from net operating cash flow gives the **free cash flow** (FCF) figure many companies report in their earnings releases.

Suppose the manufacturer borrowed to buy the equipment. Should we subtract the interest it pays the bank? To reproduce the reported figure, first check whether operating cash flow is already net of interest. For valuation, we also need to know whether we are valuing the company’s operations or its common shares.

## Definition

**Reported free cash flow.** Let $\mathrm{OCF}$ denote [[operating-cash-flow|net cash from operating activities]] for the year and $\mathrm{CapEx}$ the [[capex-maintenance-vs-growth|capital expenditures]] paid in cash to acquire or build long-term operating assets such as plant and equipment. We express this outlay as a positive amount. A common measure of **free cash flow** is
$$
\mathrm{FCF}=\mathrm{OCF}-\mathrm{CapEx}.
$$
If the company classifies interest payments as operating outflows, this measure is already net of interest. As the US Securities and Exchange Commission (SEC) notes in Question 102.07 of its guidance on non-GAAP financial measures, companies reporting free cash flow do not follow a uniform definition. Here we use FCF for the measure above.

**Free cash flow to the firm.** To value the operations, we want the cash available to creditors and shareholders after reinvestment. Interest is part of what creditors receive, so we measure **free cash flow to the firm** (FCFF) before interest and principal payments. Write $\mathrm{NOPAT}$ for [[nopat|net operating profit after tax]], excluding any tax saving from interest, and $I$ for net reinvestment during the year. Then
$$
\mathrm{FCFF}=\mathrm{NOPAT}-I.
$$
Suppose the only investments are in long-term operating assets and [[working-capital|net operating working capital]], and [[depreciation-amortization|depreciation and amortization]] ($\mathrm{D\&A}$) are the only noncash adjustments. With $\Delta \mathrm{NWC}$ denoting the increase in net operating working capital,
$$
I=\mathrm{CapEx}-\mathrm{D\&A}+\Delta \mathrm{NWC}.
$$

**Free cash flow to equity.** After interest, the cash available to common shareholders also depends on how much the company borrows and how much principal it repays. Suppose the manufacturer finances itself solely with common equity and bank loans and classifies all interest payments as operating outflows. In that case, reported FCF is already net of interest. Let $B$ denote new borrowing less principal repayments. With no other adjustments, **free cash flow to equity** (FCFE) is
$$
\mathrm{FCFE}=\mathrm{FCF}+B.
$$

## Examples

**Expansion and inventory.** The manufacturer earns USD 120 million in NOPAT for the year. That figure is net of USD 40 million in depreciation and amortization, which require no current cash payment. Preparing to expand, the firm also pays USD 55 million for extra raw materials. The materials have arrived but remain unused. Their cost is still in inventory and has yet to reduce earnings.

Assume all other working capital items are unchanged. The equipment costs USD 115 million. Setting aside borrowing, interest payments and the tax savings on interest, does the business generate enough cash to pay for the equipment?

![In millions of US dollars, NOPAT of 120 plus depreciation and amortization of 40 less 55 for inventory leaves 105 before interest and equipment purchases. Equipment payments of 115 bring FCFF to minus 10.](#fig-1)
*Amounts in millions of US dollars. The extra cash tied up in inventory exceeds depreciation and amortization by USD 15 million. That explains the gap between NOPAT and the cash available before financing and equipment purchases.*

The manufacturer earns a profit, but the USD 105 million available before financing falls short of the equipment bill. FCFF is negative USD 10 million.

**Interest and principal payments.** Why does the USD 105 million in the figure differ from net cash from operating activities on the manufacturer’s cash flow statement?

Suppose the manufacturer pays USD 8 million in interest and classifies the entire payment as an operating outflow. The interest is fully deductible that year and reduces cash taxes by USD 2 million at a tax rate of $25\%$.

Principal repayments exceed new borrowing by USD 4 million. With no other adjustments, the cash flows in millions of US dollars are
$$
\begin{aligned}
\mathrm{OCF}&=105-8+2=99,\\
\mathrm{FCF}&=99-115=-16,\\
\mathrm{FCFE}&=-16-4=-20.
\end{aligned}
$$
Reported FCF falls short of FCFF by USD 6 million, the after-tax cost of interest. Net principal repayments use another USD 4 million and provide no tax deduction. The shortfall in FCFE is therefore USD 10 million larger than the shortfall in FCFF.

## Properties

**The interest tax shield.** To recover FCFF from the FCF measure used here, we add back the interest paid and remove the tax saving. Under the assumptions above, if $J$ is cash interest paid for the year and $\tau$ is the tax rate, then
$$
\begin{aligned}
\mathrm{FCFF}&=\mathrm{FCF}+J(1-\tau)\\
&=-16+8-2=-10.
\end{aligned}
$$

**Timing of receipts.** The manufacturer pays for inventory before customers pay for the finished goods. A software company can collect subscription fees up front and provide the service month by month.

Suppose the company provides the same service each month from January through December and charges USD 100 a month. Under monthly billing, the customer pays for each month’s service that same month. If the customer pays the full USD 1,200 at the start of the year instead, the company collects USD 1,100 more in January.

By the end of January, the company has provided one month of service under either arrangement, so it recognizes USD 100 in revenue. The remaining USD 1,100 of the advance payment covers the next eleven months of service and is a [[deferred-revenue|contract liability]].

Compared with monthly payments, the contract liability reduces net operating working capital by USD 1,100. All else equal, January’s profit is unchanged, but free cash flow is USD 1,100 higher. By year-end, the company has collected the full annual fee under either arrangement. Free cash flow for the year is the same, but the present value of the receipts can differ because of timing.

**Maintenance and expansion.** Our FCFF calculation deducted the entire USD 115 million equipment bill, including the cost of expansion. How much would the manufacturer need to invest each year, on average, just to maintain its sales volume and competitive position?

In the appendix to his 1986 shareholder letter, Warren Buffett estimates **owner earnings** by starting with reported earnings and adding back certain noncash charges, including depreciation. He then deducts the average annual capital spending and additional working capital needed to maintain the company’s long-term competitive position and unit sales. The equipment bill and depreciation charge for one year do not tell us how much the manufacturer needs to reinvest on average for that purpose.

**Leases.** If the manufacturer leases its equipment, paragraph 50(a) of `IFRS 16` requires the lessee to classify principal repayments on the lease liability as financing cash flows. A valuation that treats leases as financing includes additions to [[lease-accounting|right-of-use assets]] in reinvestment and deducts lease liabilities when converting enterprise value to equity value. If cash flows already deduct full rent as an operating expense, there is no further deduction for that liability.

**Share awards.** If we treat recurring [[stock-based-compensation|stock-based compensation]] as a labor cost in a valuation, we leave that expense in NOPAT. When starting from operating cash flow, check whether the company added the expense back under the indirect method. If so, deduct it again for the valuation.

## Connections

In [[discounted-cash-flow|discounted cash flow valuation]], discounting future FCFF at the [[wacc-and-discount-rate|weighted average cost of capital]] gives an estimate of the [[enterprise-value|enterprise value]] of the operating business. Discounting FCFE at the cost of equity gives an estimate of common equity value.

The manufacturer’s FCFE is negative USD 20 million. Even with new borrowing, operating cash flow after interest falls short of what the manufacturer needs to buy equipment and repay principal. Could it still pay a dividend? That depends on how much of its existing cash would be left after covering the shortfall and setting aside what it needs to run the business.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[x=.030cm,y=.77cm,every node/.style={font=\small},>=Stealth]
  \draw[black!45] (0,-.38) -- (0,5.38); \draw[black!55,dashed] (120,5)--(120,4) (160,4)--(160,3) (105,3)--(105,1) (-10,1)--(-10,0);
  \fill[teal!68!black] (0,4.77) rectangle (120,5.23); \node[left] at (-16,5) {税后经营利润}; \node[right] at (168,5) {$120$};
  \fill[teal!36] (120,3.77) rectangle (160,4.23); \node[left] at (-16,4) {折旧与摊销}; \node[right] at (168,4) {$+40$};
  \fill[orange!64] (105,2.77) rectangle (160,3.23); \node[left] at (-16,3) {备货款}; \node[right] at (168,3) {$-55$};
  \fill[teal!68!black] (0,1.77) rectangle (105,2.23); \node[left] at (-16,2) {购置设备前}; \node[right] at (168,2) {$105$};
  \fill[orange!64] (-10,.77) rectangle (105,1.23); \node[left] at (-16,1) {设备款}; \node[right] at (168,1) {$-115$};
  \fill[red!68!black] (-10,-.23) rectangle (0,.23); \node[left] at (-16,0) {企业自由现金流}; \node[right] at (168,0) {$-10$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[x=.030cm,y=.77cm,every node/.style={font=\small},>=Stealth]
  \draw[black!45] (0,-.38) -- (0,5.38); \draw[black!55,dashed] (120,5)--(120,4) (160,4)--(160,3) (105,3)--(105,1) (-10,1)--(-10,0);
  \fill[teal!68!black] (0,4.77) rectangle (120,5.23); \node[left] at (-16,5) {NOPAT}; \node[right] at (168,5) {$120$};
  \fill[teal!36] (120,3.77) rectangle (160,4.23); \node[left] at (-16,4) {D\&A}; \node[right] at (168,4) {$+40$};
  \fill[orange!64] (105,2.77) rectangle (160,3.23); \node[left] at (-16,3) {Extra inventory}; \node[right] at (168,3) {$-55$};
  \fill[teal!68!black] (0,1.77) rectangle (105,2.23); \node[left] at (-16,2) {Before CapEx}; \node[right] at (168,2) {$105$};
  \fill[orange!64] (-10,.77) rectangle (105,1.23); \node[left] at (-16,1) {Equipment}; \node[right] at (168,1) {$-115$};
  \fill[red!68!black] (-10,-.23) rectangle (0,.23); \node[left] at (-16,0) {FCFF}; \node[right] at (168,0) {$-10$};
\end{tikzpicture}
```
