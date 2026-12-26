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

工厂收回货款，付过材料款、工资和税款，还得拿出一笔钱购置设备。把设备款从当年的经营净现金流中扣掉，剩下的就是许多公司在业绩公告里列示的**自由现金流**（free cash flow，FCF）。

如果工厂是借钱买的设备，付给银行的利息也要扣吗？这取决于我们想算的是工厂付过利息还剩多少钱，还是工厂能拿出多少钱来支付利息、偿还本金和回报股东。

## 定义

**财报中的自由现金流.** 记当年的[[operating-cash-flow|经营活动现金流量净额]]为 $\mathrm{OCF}$，购建厂房、设备等长期经营资产实际支付的[[capex-maintenance-vs-growth|资本开支]]为 $\mathrm{CapEx}$。常用的**自由现金流**算法是
$$
\mathrm{FCF}=\mathrm{OCF}-\mathrm{CapEx}.
$$
如果公司把付息列为经营活动的现金流出，按上式算出的自由现金流就已经扣了利息。美国证券交易委员会（SEC）在非公认会计准则财务指标问答第 102.07 问中指出，各公司披露的自由现金流没有统一的计算方法。

**企业自由现金流.** 给经营业务估值时，要看公司完成再投资后能拿出多少钱分给债权人和股东。利息正是要付给债权人的钱。因此，**企业自由现金流**（free cash flow to the firm，FCFF）按偿付债务本息前的口径计算。记不计利息抵税影响的[[nopat|税后经营利润]]为 $\mathrm{NOPAT}$，当年净再投资额为 $I$，则
$$
\mathrm{FCFF}=\mathrm{NOPAT}-I.
$$
若公司只投资于长期经营资产和经营性[[working-capital|净营运资本]]，且除[[depreciation-amortization|折旧与摊销]]（$\mathrm{D\&A}$）外没有其他非现金调整，记经营性净营运资本的增加额为 $\Delta \mathrm{NWC}$，则
$$
I=\mathrm{CapEx}-\mathrm{D\&A}+\Delta \mathrm{NWC}.
$$

## 例子

**扩产和备货.** 一家工厂当年的税后经营利润为 120 M 美元。计算这笔利润时，已经扣除了 40 M 美元的折旧与摊销。这一项当年不用付现。工厂还为扩产多备了 55 M 美元的原材料，货款已经付清。材料尚未耗用，成本也就还没从利润中扣除。假设其他营运资本项目不变，付息前还剩多少钱可以买设备？

![金额以 M 美元计。税后经营利润 120，加回折旧摊销 40，减去备货款 55，付息和购买设备前还剩 105。再支付设备款 115，企业自由现金流为负 10。](#fig-1)
*付息前的现金流，金额以 M 美元计。折旧与摊销不需要当期付现，备货却需要先付款。备货款超过了折旧与摊销，因而可用于购买设备的现金比税后经营利润少 15 M 美元。*

购置设备前的 105 M 美元还不够付清 115 M 美元的设备款。工厂虽然盈利，企业自由现金流却有 10 M 美元的缺口。

**预收订阅费.** 工厂先付钱备货，以后卖了产品才收款。提供订阅服务的软件公司可以先收款，逐月提供服务。假设公司每月提供的服务相同，全年订阅费不变，只把按月收款改成年初一次收齐。到 1 月底，公司只提供了一个月的服务，所以只确认一个月的收入。预收的其余 11 个月的订阅费列为合同负债。与按月收款相比，这笔合同负债使经营性净营运资本减少。即使 1 月的利润不变，当月的自由现金流也会增加。若两种方式的全年收费相同，到年底又都收齐了款项，其他收支不变，全年自由现金流就没有差别。

## 性质

**付现利息.** 上图从税后经营利润出发，算的是付息前的现金流。现在改从工厂的现金流量表算。假设工厂当年支付的利息 $J$ 全部列入经营活动，且当年可在税前全额扣除，按税率 $\tau$ 实际少缴所得税 $J\tau$。若其他项目口径相同，从报表中的自由现金流还原企业自由现金流时，既要加回利息，也要扣掉这笔节税额。
$$
\mathrm{FCFF}=\mathrm{FCF}+J(1-\tau).
$$

设工厂支付利息 8 M 美元，适用税率为 $25\%$，因而少缴税 2 M 美元。图中的 105 M 美元还没有扣除利息和设备款。从这个数出发，就能算出工厂现金流量表中的经营活动现金流量净额，再比较两种自由现金流。以下金额以 M 美元计。
$$
\begin{aligned}\mathrm{OCF}&=105-8+2=99,\\ \mathrm{FCF}&=99-115=-16,\\ \mathrm{FCFF}&=-16+8-2=-10.\end{aligned}
$$

**维持与扩张.** 设备款里有多少是为了维持原有销量和竞争地位？Warren Buffett 在 1986 年致股东信附录中估算**所有者盈余**（owner earnings）时，从净利润出发，加回折旧等相关非现金费用，再扣除维持长期竞争地位和销量所需的年均资本开支和必要的营运资本增量。上例算当年 FCFF 时，扩产的支出也要扣除。

**租赁.** 如果工厂改租设备，按 `IFRS 16` 第 50(a) 段，承租人偿还租赁负债本金的现金流列入筹资活动。估值时若将租赁视作融资，就把新增使用权资产计入再投资，并在从企业价值推算股权价值时扣除租赁负债。若现金流中已按经营支出扣了全额租金，就不再扣这笔负债。

**股份支付.** 估值时若把经常性[[stock-based-compensation|股份支付]]视为人工成本，就应保留税后经营利润中已扣除的费用。若改从经营净现金流起算，就要扣回间接法下已加回的这部分费用。

## 关联

将未来各期的企业自由现金流按[[wacc-and-discount-rate|加权平均资本成本]]折现，就能用[[discounted-cash-flow|贴现现金流法]]估算经营业务的[[enterprise-value|企业价值]]。

在付过利息之后，有多少现金可供普通股股东分配，还取决于公司当年借了多少、还了多少本金。若工厂只发行普通股并向银行借款，记借入本金减去偿还本金为 $B$。沿用上例的付息和计税假设，**股权自由现金流**（free cash flow to equity，FCFE）为
$$
\mathrm{FCFE}=\mathrm{FCF}+B.
$$
如果当年净还本 4 M 美元，股权自由现金流就是 $-16-4=-20$ M 美元。要判断工厂能否分红，还得看它手头有多少以前积累的现金、又需要留多少现金周转。

# free cash flow

A manufacturer collects payment from customers and pays for materials, wages and taxes. It also has to buy equipment. Deducting the cost of that equipment from net operating cash flow gives the **free cash flow** (FCF) figure many companies report in their earnings releases.

Suppose the manufacturer borrowed to buy the equipment. Should we deduct the interest it pays the bank? That depends on whether we want to know how much cash remains after interest or how much the business generates to pay interest, repay principal and reward shareholders.

## Definition

**Reported free cash flow.** Let $\mathrm{OCF}$ denote [[operating-cash-flow|net cash from operating activities]] for the year and $\mathrm{CapEx}$ the [[capex-maintenance-vs-growth|capital expenditures]] paid in cash to acquire or build long-term operating assets such as plant and equipment. A common measure of **free cash flow** is
$$
\mathrm{FCF}=\mathrm{OCF}-\mathrm{CapEx}.
$$
If the company classifies interest payments as operating outflows, this measure is already net of interest. As the US Securities and Exchange Commission (SEC) notes in Question 102.07 of its guidance on non-GAAP financial measures, companies reporting free cash flow do not follow a uniform definition.

**Free cash flow to the firm.** To value the operations, we want the cash available to creditors and shareholders after reinvestment. Interest is part of what creditors receive, so we measure **free cash flow to the firm** (FCFF) before interest and principal payments. Write $\mathrm{NOPAT}$ for [[nopat|net operating profit after tax]], excluding any tax saving from interest, and $I$ for net reinvestment during the year. Then
$$
\mathrm{FCFF}=\mathrm{NOPAT}-I.
$$
Suppose the only investments are in long-term operating assets and [[working-capital|net operating working capital]], and [[depreciation-amortization|depreciation and amortization]] ($\mathrm{D\&A}$) are the only noncash adjustments. With $\Delta \mathrm{NWC}$ denoting the increase in net operating working capital,
$$
I=\mathrm{CapEx}-\mathrm{D\&A}+\Delta \mathrm{NWC}.
$$

## Examples

**Expansion and inventory.** A manufacturer earns USD 120 million in NOPAT for the year. That figure is net of USD 40 million in depreciation and amortization, which require no current cash payment. Preparing to expand, the firm also pays USD 55 million for extra raw materials. The materials are still in inventory, so their cost has not reduced earnings. With all other working capital items unchanged, how much cash is available for equipment before paying interest?

![In millions of US dollars, NOPAT of 120 plus depreciation and amortization of 40 less 55 for inventory leaves 105 before interest and equipment purchases. Equipment payments of 115 bring FCFF to minus 10.](#fig-1)
*Cash flow before interest, in millions of US dollars. Depreciation and amortization require no current payment, but the manufacturer has paid for the extra inventory. Spending on extra inventory exceeds depreciation and amortization. Cash available for equipment therefore falls USD 15 million short of NOPAT.*

The USD 105 million available falls short of the USD 115 million equipment bill. The manufacturer earns a profit but has negative FCFF of USD 10 million.

**Prepaid subscriptions.** The manufacturer pays for materials before it collects from customers. A software company can collect first and deliver its service month by month. Suppose the company provides the same service each month and keeps the annual price unchanged. It now collects the full year’s fee in January instead of collecting it monthly. By the end of January, it has provided only one month of service, so it recognizes just one month of revenue. It records the advance payment for the remaining 11 months as a contract liability. The contract liability reduces net operating working capital. Even if January’s profit is unchanged, free cash flow for the month is higher than it would be under monthly collections. If customers pay in full under both schedules by year-end and other cash flows are unchanged, annual free cash flow is the same.

## Properties

**Cash interest.** The diagram starts from NOPAT and measures cash flow before interest. Now consider the manufacturer’s cash flow statement. Suppose the manufacturer classifies all interest paid, $J$, as an operating outflow and deducts it in full for tax purposes in the same year, saving $J\tau$ in taxes at rate $\tau$. If all other items are on the same basis, recovering FCFF from reported free cash flow requires adding back interest and removing the tax saving.
$$
\mathrm{FCFF}=\mathrm{FCF}+J(1-\tau).
$$

Suppose the manufacturer pays USD 8 million in interest and saves USD 2 million in taxes at a rate of $25\%$. The diagram shows USD 105 million available before interest and equipment purchases. Starting with that amount, we can calculate reported operating cash flow and compare the two measures of free cash flow. Amounts are in millions of US dollars.
$$
\begin{aligned}\mathrm{OCF}&=105-8+2=99,\\ \mathrm{FCF}&=99-115=-16,\\ \mathrm{FCFF}&=-16+8-2=-10.\end{aligned}
$$

**Maintenance and expansion.** How much of the equipment budget is needed to maintain current sales volume and competitive position? In the appendix to his 1986 shareholder letter, Warren Buffett estimates **owner earnings** by adding relevant noncash charges such as depreciation to net income, then deducting the average annual capital spending and any additional working capital needed to maintain long-term competitive position and unit sales. The manufacturer’s FCFF also deducts spending on expansion.

**Leases.** If the manufacturer leases its equipment, paragraph 50(a) of `IFRS 16` requires the lessee to classify principal repayments on the lease liability as financing cash flows. A valuation that treats leases as financing includes additions to right-of-use assets in reinvestment and deducts lease liabilities when converting enterprise value to equity value. If cash flows already deduct full rent as an operating expense, there is no further deduction for that liability.

**Share awards.** A valuation that treats recurring [[stock-based-compensation|stock-based compensation]] as a labor cost retains that expense in NOPAT. Starting instead from operating cash flow requires reversing any add-back of that expense under the indirect method.

## Connections

In [[discounted-cash-flow|discounted cash flow valuation]], discounting future FCFF at the [[wacc-and-discount-rate|weighted average cost of capital]] gives an estimate of the [[enterprise-value|enterprise value]] of the operating business.

After interest, the cash available to common shareholders also depends on how much the company borrows and how much principal it repays. Suppose the manufacturer finances itself solely with common equity and bank loans. Write $B$ for new borrowing less principal repayments. Under the example’s assumptions about interest payments and taxes, **free cash flow to equity** (FCFE) is
$$
\mathrm{FCFE}=\mathrm{FCF}+B.
$$
With net principal repayments of USD 4 million, FCFE is $-16-4=-20$ million US dollars. To assess the scope for dividends, we also need to know how much cash the manufacturer has accumulated and how much it needs for operations.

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
