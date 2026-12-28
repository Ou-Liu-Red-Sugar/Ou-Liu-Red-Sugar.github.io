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

[[references]]
author = "Aswath Damodaran"
title = "Working Capital in Valuation"
url = "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/valquestions/noncashwc.htm"
lang = "en"
locators = [{ locator = "Illustration 10.7 · Table 10.9, trade creditors" }]

[[references]]
author = "Advanced Micro Devices, Inc."
title = "2013 Form 10-K"
url = "https://ir.amd.com/financial-information/sec-filings/content/0001193125-14-057240/0001193125-14-057240.pdf"
lang = "en"
locators = [{ locator = "Fiscal year-end", page = 1 }, { locator = "Item 1 · Third-party wafer foundries, third amendment", page = 15 }]

[[references]]
author = "Advanced Micro Devices, Inc."
title = "Form 10-Q for the quarter ended March 29, 2014"
url = "https://ir.amd.com/financial-information/sec-filings/content/0001193125-14-177314/0001193125-14-177314.pdf"
lang = "en"
locators = [{ locator = "Condensed Consolidated Balance Sheets", page = 5 }, { locator = "Condensed Consolidated Statements of Cash Flows", page = 6 }, { locator = "Financial Condition · Operating activities, payables to GF", page = 25 }]

[[references]]
author = "Advanced Micro Devices, Inc."
title = "April 17, 2014 Form 8-K · First quarter results"
url = "https://ir.amd.com/financial-information/sec-filings/content/0001193125-14-147719/0001193125-14-147719.pdf"
lang = "en"
locators = [{ locator = "Exhibit 99.1 · Non-GAAP free cash flow reconciliation", page = 16 }, { locator = "Exhibit 99.2 · CFO Commentary, final payment to GF", page = 20 }, { locator = "Exhibit 99.2 · CFO Commentary, non-GAAP free cash flow", page = 21 }]
+++

# 自由现金流

工厂收回货款，付过材料款、工资和税款，还得拿出一笔钱购置设备。假设这是工厂当年唯一一笔资本开支。把实际支付的设备款从当年的经营净现金流中扣掉，剩下的就是许多公司在业绩公告里列示的**自由现金流**（free cash flow，FCF）。

假如工厂借钱买了设备，计算公告里的自由现金流时，还要另扣付给银行的利息吗？这得看经营净现金流里有没有扣过这笔利息。要用现金流估值，还得分清我们要估的是工厂的经营业务，还是普通股股东手里的股份。

## 定义

::: definition [公司披露的自由现金流] {#def-fcf}
公司披露的**自由现金流**（free cash flow，FCF）没有统一的算法。本文采用美国证券交易委员会（SEC）在非公认会计准则财务指标问答第 102.07 问中列举的常见口径。

记当年的[[operating-cash-flow|经营活动现金流量净额]]为 $\mathrm{OCF}$。公司当年为购建厂房、设备等长期经营资产实际支付的[[capex-maintenance-vs-growth|资本开支]]记为 $\mathrm{CapEx}$，支出额取正数。按这一口径，
$$
\mathrm{FCF}=\mathrm{OCF}-\mathrm{CapEx}.
$$
如果公司把付给银行的利息列为经营活动现金流出，计算 FCF 时就不用再扣一次利息。按这一口径，FCF 尚未扣除到期应还的借款本金。
:::

::: definition [企业自由现金流] {#def-fcff}
**企业自由现金流**（free cash flow to the firm，FCFF）是公司完成再投资后可供债权人和股东分配的现金流。利息和本金都要付给债权人，所以 FCFF 按付息还本前的口径计算。

记当年不含利息抵税影响的[[nopat|税后经营利润]]为 $\mathrm{NOPAT}$，当年的净再投资额为 $I$，则
$$
\mathrm{FCFF}=\mathrm{NOPAT}-I.
$$
假设再投资只涉及长期经营资产和经营性[[working-capital|净营运资本]]。这里的经营性净营运资本是非现金经营性流动资产与无息经营性流动负债之差。存货计入前者，应付原料款计入后者，现金和有息债务都不计入。

应付设备款也不计入经营性净营运资本，等到实际付款时再计入资本开支。用 $\mathrm{CapEx}$ 表示当年为购建长期经营资产实际支付的资本开支，支出额取正数。

记经营性净营运资本当年的增加额为 $\Delta\mathrm{NWC}$，[[depreciation-amortization|折旧与摊销]]为 $\mathrm{D\&A}$。在同一经营范围内，假设从税后经营利润推算扣除资本开支前的现金流，只需调整这两项。这里也假定经营所得税费用与按同一口径当年实缴的税款相等，无须另作调整。此时净再投资额为
$$
I=\mathrm{CapEx}-\mathrm{D\&A}+\Delta \mathrm{NWC}.
$$
:::

::: definition [股权自由现金流] {#def-fcfe}
**股权自由现金流**（free cash flow to equity，FCFE）是公司完成再投资后可供普通股股东分配的现金流。付息和偿还本金会减少这笔现金流，新增借款则会增加这笔现金流。

假设公司只靠普通股和银行借款融资，且当年的经营活动现金流量净额 $\mathrm{OCF}$ 已扣除全部付现利息。记当年为购建长期经营资产实际支付的资本开支为 $\mathrm{CapEx}$，支出额取正数。

当年净借款 $B$ 等于新借入的本金减去偿还的本金。本文用 FCF 表示经营净现金流扣除上述资本开支后的余额。若无其他调整，则
$$
\begin{aligned}
\mathrm{FCFE}&=\mathrm{OCF}-\mathrm{CapEx}+B\\
&=\mathrm{FCF}+B.
\end{aligned}
$$
:::

## 例子

**工厂扩产当年的现金流.**

**扩产和备货.** 这家工厂当年的税后经营利润为 120 M 美元，已经扣除了 40 M 美元的折旧与摊销。这笔费用当年不用付现。为准备扩产，工厂还多备了价值 55 M 美元的原材料。原材料已经入库，货款也已付清。由于还没耗用，这批材料的成本仍计在存货里，没有从利润中扣除。

假设其他营运资本项目不变。工厂当年还支付了 115 M 美元的设备款。先不考虑借款、付息和利息抵税，工厂自己产生的现金够不够买这批设备？

![金额以 M 美元计。税后经营利润 120，加回折旧摊销 40，减去备货款 55，付息和购买设备前还剩 105。再支付设备款 115，企业自由现金流为负 10。](#fig-1)
*图中金额以 M 美元计。备货占用的现金超过了折旧与摊销，所以在考虑融资之前，工厂能拿来购置设备的现金比税后经营利润少 15 M 美元。*

工厂当年虽然盈利，单靠图中的 105 M 美元还不够买设备。扣除设备款后，企业自由现金流为负 10 M 美元。

**付息和还本.** 图中购置设备前的 105 M 美元，与工厂现金流量表上的经营活动现金流量净额差在哪里？

假设工厂当年实际支付的利息为 8 M 美元，全部列作经营活动现金流出。利息当年可以在税前全额扣除，按 $25\%$ 的税率，工厂实际少缴了 2 M 美元所得税。

此外，工厂当年偿还的本金比新借的本金多 4 M 美元。假设没有其他调整，就能算出当年的经营净现金流、公告中的自由现金流和股权自由现金流。以下金额以 M 美元计。
$$
\begin{aligned}
\mathrm{OCF}&=105-8+2=99,\\
\mathrm{FCF}&=99-115=-16,\\
\mathrm{FCFE}&=-16-4=-20.
\end{aligned}
$$
付息使工厂的现金净减少 6 M 美元，公告中的 FCF 也就比图中的 FCFF 少了这笔税后利息。净偿还本金又用去 4 M 美元，这笔支出不能抵税。股权自由现金流的缺口因此比企业自由现金流的缺口大 10 M 美元。

在本例中，工厂当年支付的利息 $J$ 已全部列入经营活动现金流出。按税率 $\tau$ 计算，工厂当年实际少缴的所得税为 $J\tau$。要从公告中的 FCF 还原企业自由现金流，就得加回已付利息，再扣掉这笔节税额。沿用本例的假设，
$$
\begin{aligned}
\mathrm{FCFF}&=\mathrm{FCF}+J(1-\tau)\\
&=-16+8-2=-10.
\end{aligned}
$$

## 性质

**收付款时间与估值调整.**

**付款时间.** 图中的工厂在年底前就付清了原料款。假如这批原料仍在年底前入库，供应商却允许工厂到次年年初再付款，今年的企业自由现金流会怎样变化？

假设供应商不收利息，其他条件不变。工厂的存货和应付账款各增加 55 M 美元，两者对经营性净营运资本的影响正好抵消。以 M 美元计，当年的计算结果为
$$
\begin{aligned}
\Delta \mathrm{NWC}&=55-55=0,\\
\mathrm{FCFF}&=120+40-115-0=45.
\end{aligned}
$$
与年底前付清相比，工厂今年的 FCFF 多了 55 M 美元。次年年初结清货款时，应付账款随之减少。若只改变付款时间，次年的 FCFF 就比原来少 55 M 美元。

如果到年底工厂只下了订单呢？假设合同约定，工厂在交货时才取得原料的控制权，货到付款，供应商不另收费。和赊购入库一样，工厂今年还没付钱。区别在于供应商尚未交货，工厂账上既没有这批存货，也没有相应的应付账款。

**收款时间.** 工厂赊购原料，供应商就得等一段时间才能收到货款。有些企业却能在交货或提供服务之前就收到钱。比如，软件公司可以在年初收齐全年的订阅费，再逐月提供服务。

假设公司从 1 月到 12 月每月提供同样的服务，每月收费 100 美元。按月收款时，当月的订阅费当月收齐。如果顾客改在年初一次付清全年 1,200 美元，公司在 1 月就会多收到 1,100 美元。

到 1 月底，无论怎样收款，公司都只提供了一个月的服务，确认的收入同为 100 美元。年初预收的款项中，还有 1,100 美元对应今后 11 个月的服务，列为[[deferred-revenue|合同负债]]。

按这里的算法，预收的现金不计入经营性净营运资本，这笔合同负债却要扣除。因此，与按月收款相比，年初一次收款使 1 月底的经营性净营运资本少了 1,100 美元。若其他收支相同，1 月的利润不变，自由现金流却多了 1,100 美元。

到年底，两种方式都已收齐全年的订阅费，全年自由现金流也就相同了。由于收款时间有先后，两种方式下收款的现值仍可能不同。

**维持与扩张.** 回到图中的工厂。计算当年 FCFF 时，115 M 美元的设备款全部扣除，包括用于扩产的部分。如果只求维持原有销量和竞争地位，工厂平均每年还需要投入多少钱？

Warren Buffett 在 1986 年致股东信附录中估算**所有者盈余**（owner earnings）时，从报表中的净利润出发，加回折旧等相关非现金费用，再扣除维持长期竞争地位和销量所需的年均资本开支，以及为此必须增加的营运资本。单凭工厂这一年的设备款和折旧额，无法确定维持原有业务所需的年均投入。

**租赁.** 如果工厂改租设备，按 `IFRS 16` 第 50(a) 段，承租人偿还租赁负债本金的现金流列入筹资活动。估值时若将租赁视作融资，就把新增[[lease-accounting|使用权资产]]的价值计入再投资，并在从企业价值推算股权价值时扣除租赁负债。若现金流中已按经营支出扣了全额租金，就不再扣这笔负债。

**股份支付.** 公司可以用股票支付员工的部分报酬。估值时若把经常性[[stock-based-compensation|股份支付]]视为人工成本，就应保留税后经营利润中已扣除的费用。如果改从经营净现金流起算，要看公司用间接法编制现金流量表时是否加回了这笔费用。若已加回，估值时就得重新扣除。

## 关联

**经营价值与股东分配.**

采用[[discounted-cash-flow|贴现现金流法]]时，用[[wacc-and-discount-rate|加权平均资本成本]]折现企业自由现金流，估算的是经营业务的[[enterprise-value|企业价值]]。用股权资本成本折现股权自由现金流，估算的是普通股的价值。

回到图中年底前付清原料款的情形。工厂当年的股权自由现金流为负 20 M 美元。已经扣过利息的经营净现金流加上新借款，还不够支付设备款和偿还本金。工厂还有余钱分红吗？这就得看以前积累的现金在补足缺口、留出日常周转所需的资金后，还剩多少。

## 补充

### AMD 的晶圆采购承诺与实际付款

买方若想减少已经承诺的采购量，可能要为此付费。2012 年 12 月，GLOBALFOUNDRIES（GF）同意免除 Advanced Micro Devices（AMD）在 2012 年第四季度的部分晶圆采购义务。作为交换，AMD 分三次向 GF 支付了合计 320 M 美元。

最后一笔 200 M 美元是在 2013 年 12 月 31 日支付的。由于 AMD 的 2013 财年已于 12 月 28 日结束，这笔付款计入 2014 财年第一季度。

当季现金流量表的经营活动部分显示，应付 GF 款项只减少了 151 M 美元。为什么减少的金额比尾款小？这一行反映的是整季余额的净变动。对照资产负债表可以看到，AMD 应付 GF 的款项从季初的 364 M 美元降到季末的 213 M 美元。同期应付 GF 的其他货款增加，抵消了支付尾款带来的部分降幅。

当季经营净现金流已计入这笔 200 M 美元的付款。按 AMD 业绩公告的口径，只需再扣除购建固定资产实际支付的现金。以 M 美元计，当季自由现金流为
$$
\mathrm{FCF}=-204-21=-225.
$$

# free cash flow

A manufacturer collects payment from customers and pays for materials, wages and taxes. It also pays for new equipment, its only capital expenditure for the year. Deducting the cash paid for that equipment from net operating cash flow gives the **free cash flow** (FCF) figure many companies report in their earnings releases.

Suppose the manufacturer borrowed to buy the equipment. When calculating reported FCF, should we also deduct the interest paid to the bank? First check whether operating cash flow is already net of interest. For valuation, we also need to know whether we are valuing the company’s operations or its common shares.

## Definition

::: definition [Reported free cash flow] {#def-fcf}
Companies do not all calculate **free cash flow** (FCF) the same way. We use the common measure described in Question 102.07 of the guidance on non-GAAP financial measures issued by the US Securities and Exchange Commission (SEC).

Let $\mathrm{OCF}$ denote [[operating-cash-flow|net cash from operating activities]] for the year. Let $\mathrm{CapEx}$ denote [[capex-maintenance-vs-growth|capital expenditures]] paid in cash during the year to acquire or build long-term operating assets such as plant and equipment. With spending expressed as a positive amount, this measure is
$$
\mathrm{FCF}=\mathrm{OCF}-\mathrm{CapEx}.
$$
If the company classifies interest payments as operating outflows, FCF is already net of interest. This measure does not deduct principal repayments.
:::

::: definition [Free cash flow to the firm] {#def-fcff}
**Free cash flow to the firm** (FCFF) is the cash flow available to creditors and shareholders after reinvestment. Interest and principal payments go to creditors, so we measure FCFF before either payment.

Let $\mathrm{NOPAT}$ denote [[nopat|net operating profit after tax]] for the year, excluding any tax saving from interest, and let $I$ denote net reinvestment for the year. Then
$$
\mathrm{FCFF}=\mathrm{NOPAT}-I.
$$
Suppose the company reinvests only in long-term operating assets and [[working-capital|net operating working capital]]. Here net operating working capital is the difference between noncash current operating assets, such as inventory, and non-interest-bearing current operating liabilities, such as trade payables for materials. This measure excludes cash and interest-bearing debt.

We also exclude amounts owed for equipment from working capital and count equipment purchases as capital expenditures when paid. Let $\mathrm{CapEx}$ denote the cash paid during the year to acquire or build long-term operating assets, expressed as a positive amount.

Let $\Delta\mathrm{NWC}$ denote the increase in net operating working capital for the year and $\mathrm{D\&A}$ denote [[depreciation-amortization|depreciation and amortization]]. Assume these are the only adjustments needed to convert NOPAT to cash flow from the same operations before capital expenditures. In particular, operating tax expense equals the corresponding cash taxes for the year. Net reinvestment is then
$$
I=\mathrm{CapEx}-\mathrm{D\&A}+\Delta \mathrm{NWC}.
$$
:::

::: definition [Free cash flow to equity] {#def-fcfe}
**Free cash flow to equity** (FCFE) is the cash flow available to common shareholders after reinvestment. Interest and principal payments reduce this cash flow, while new borrowing increases it.

Assume the company finances itself solely with common equity and bank loans and classifies all interest payments as operating outflows. Operating cash flow for the year ($\mathrm{OCF}$) is then net of interest. Let $\mathrm{CapEx}$ denote the year’s cash outlay to acquire or build long-term operating assets, expressed as a positive amount.

Net borrowing $B$ is the principal borrowed during the year less the principal repaid. Here free cash flow (FCF) denotes operating cash flow less those capital expenditures. With no other adjustments, we have
$$
\begin{aligned}
\mathrm{FCFE}&=\mathrm{OCF}-\mathrm{CapEx}+B\\
&=\mathrm{FCF}+B.
\end{aligned}
$$
:::

## Examples

**Cash flow in a year of expansion.**

**Expansion and inventory.** The manufacturer earns USD 120 million in NOPAT for the year. That figure is net of USD 40 million in depreciation and amortization, which require no current cash payment. Preparing to expand, the firm also pays USD 55 million for extra raw materials. The materials have arrived but remain unused. Their cost is still in inventory and has yet to reduce earnings.

Assume all other working capital items are unchanged. The manufacturer also pays USD 115 million for equipment that year. Setting aside borrowing, interest payments and the tax savings on interest, does the business generate enough cash to pay for the equipment?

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

In this example, operating cash flow already reflects the year’s interest payments $J$ and the resulting reduction in cash taxes of $J\tau$, where $\tau$ is the tax rate. To recover FCFF from reported FCF under these assumptions, we add back the interest and remove the tax saving. Thus
$$
\begin{aligned}
\mathrm{FCFF}&=\mathrm{FCF}+J(1-\tau)\\
&=-16+8-2=-10.
\end{aligned}
$$

## Properties

**Cash flow timing and valuation adjustments.**

**Timing of payments.** In the figure, the manufacturer pays for the materials before year-end. Suppose it still takes delivery before year-end, but the supplier lets it pay early next year. How does this affect this year’s FCFF?

Assume the supplier charges no interest and nothing else changes. Inventory and trade payables each rise by USD 55 million, leaving net operating working capital unchanged. In millions of US dollars,
$$
\begin{aligned}
\Delta \mathrm{NWC}&=55-55=0,\\
\mathrm{FCFF}&=120+40-115-0=45.
\end{aligned}
$$
This year’s FCFF is USD 55 million higher than if the manufacturer had paid before year-end. Settling the bill early next year reduces trade payables. If only the timing of payment changes, next year’s FCFF is USD 55 million lower.

Now suppose the manufacturer has only placed an order by year-end. Under the contract, control of the materials passes to the manufacturer on delivery, when payment is due. There is no separate fee. As with the purchase on credit, no cash has changed hands this year. This time, however, the supplier has yet to deliver, so the manufacturer records neither inventory nor a trade payable for these materials.

**Timing of receipts.** When the manufacturer buys on credit, the supplier has to wait for payment. Some companies collect cash before delivering goods or services. A software company, for instance, can collect a full year’s subscription fee up front and provide the service month by month.

Suppose the company provides the same service each month from January through December and charges USD 100 a month. Under monthly billing, the customer pays for each month’s service that same month. If the customer pays the full USD 1,200 at the start of the year instead, the company collects USD 1,100 more in January.

By the end of January, the company has provided one month of service under either arrangement, so it recognizes USD 100 in revenue. The remaining USD 1,100 of the advance payment covers the next eleven months of service and is a [[deferred-revenue|contract liability]].

Our working capital measure excludes the cash received but counts the contract liability as a non-interest-bearing current operating liability. At the end of January, net operating working capital is therefore USD 1,100 lower if the customer pays in advance. All else equal, January’s profit is unchanged, but free cash flow is USD 1,100 higher.

By year-end, the company has collected the full annual fee under either arrangement. Free cash flow for the year is the same, but the present value of the receipts can differ because of timing.

**Maintenance and expansion.** Our FCFF calculation deducted the entire USD 115 million equipment bill, including the cost of expansion. How much would the manufacturer need to invest each year, on average, just to maintain its sales volume and competitive position?

In the appendix to his 1986 shareholder letter, Warren Buffett estimates **owner earnings** by starting with reported earnings and adding back certain noncash charges, including depreciation. He then deducts the average annual capital spending and additional working capital needed to maintain the company’s long-term competitive position and unit sales. The equipment bill and depreciation charge for one year do not tell us how much the manufacturer needs to reinvest on average for that purpose.

**Leases.** If the manufacturer leases its equipment, paragraph 50(a) of `IFRS 16` requires the lessee to classify principal repayments on the lease liability as financing cash flows. A valuation that treats leases as financing includes additions to [[lease-accounting|right-of-use assets]] in reinvestment and deducts lease liabilities when converting enterprise value to equity value. If cash flows already deduct full rent as an operating expense, there is no further deduction for that liability.

**Share awards.** A company may pay employees in shares. If we treat recurring [[stock-based-compensation|stock-based compensation]] as a labor cost in a valuation, we leave that expense in NOPAT. When starting from operating cash flow, check whether the company added the expense back under the indirect method. If so, deduct it again for the valuation.

## Connections

**Operating value and distributions to shareholders.**

In [[discounted-cash-flow|discounted cash flow valuation]], discounting future FCFF at the [[wacc-and-discount-rate|weighted average cost of capital]] gives an estimate of the [[enterprise-value|enterprise value]] of the operating business. Discounting FCFE at the cost of equity gives an estimate of common equity value.

In the original example, the manufacturer paid for the materials before year-end. Its FCFE for the year was negative USD 20 million. Even with new borrowing, operating cash flow after interest fell short of what the manufacturer needed to buy equipment and repay principal. Could it still pay a dividend? That depends on how much cash it had accumulated and how much would remain after it covered the shortfall and set aside enough to run the business.

## Supplements

### AMD’s payments for a partial waiver of its purchase commitment

A buyer may have to pay to reduce a purchase commitment. Advanced Micro Devices (AMD) had committed to buy wafers from GLOBALFOUNDRIES (GF) in the fourth quarter of 2012. In December of that year, GF waived part of AMD’s obligation. In return, AMD paid GF a total of USD 320 million in three installments.

AMD made the final payment of USD 200 million on December 31, 2013. Its 2013 fiscal year had ended on December 28, so the payment fell in the first quarter of fiscal 2014.

Why, then, does the operating section of the cash flow statement show a decrease of only USD 151 million in the amount payable to GF? That line reports the net change in the balance for the quarter. On the balance sheet, the amount payable to GF fell from USD 364 million at the start of the quarter to USD 213 million at the end. An increase in other trade payables to GF partly offset the reduction from the final payment.

Net cash from operating activities already reflects the USD 200 million payment. Deducting the cash spent on property, plant and equipment gives AMD’s reported FCF for the quarter. In millions of US dollars,
$$
\mathrm{FCF}=-204-21=-225.
$$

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
