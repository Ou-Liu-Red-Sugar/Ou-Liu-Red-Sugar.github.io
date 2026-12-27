+++
order = 28
catalog_order = 587
related = ["cash-flow-statement", "free-cash-flow", "working-capital", "accrual-accounting", "net-income", "cost-of-goods-sold", "earnings-quality"]
aliases = ["经营现金流", "cash flow from operations", "经营活动现金流量净额", "经营活动产生的现金流量净额", "OCF", "CFO"]
passages = [
  { url = "/zh/notebook/three-financial-statements/#nb-e01-cash-flows", order = 310 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/three-financial-statements/"
zh = "NB-E01 · 三张财报与经营活动"
en = "NB-E01 · Three Statements and Operations"

[[references]]
author = "财政部"
title = "企业会计准则第 31 号——现金流量表"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46250.htm"
lang = "zh"
locators = [{ locator = "第八至十条、第十二至十六条" }]

[[references]]
author = "Palo Alto Networks"
title = "Form 10-K, year ended July 31, 2025"
url = "https://www.sec.gov/Archives/edgar/data/1327567/000132756725000027/panw-20250731.htm"
lang = "en"
locators = [
  { locator = "pp. 61 and 65, balance sheets and cash flows" },
  { locator = "Note 1, p. 70, and Note 2, p. 73, deferred revenue" },
]

[[references]]
author = "财政部"
title = "企业会计准则第 23 号——金融资产转移"
url = "https://kjs.mof.gov.cn/zhengcefabu/201704/P020170406401655144830.pdf"
lang = "zh"
locators = [
  { locator = "第七条，风险和报酬的转移", page = 3 },
  { locator = "第十七条，继续确认金融资产", page = 10 },
]

[[references]]
author = "FASB staff"
title = "Interest Method, Private Company Council meeting, September 26, 2025"
url = "https://storage.fasb.org/PCC%20Topic%204%20Public%20Meeting%20Interest%20Method%20Memo%2020250926.pdf"
lang = "en"
locators = [{ locator = "Quotation of ASC 230-10-45-17(d)", page = 9 }]

[[references]]
author = "IFRS Foundation"
title = "IAS 7 Statement of Cash Flows"
url = "https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/"
lang = "en"
locators = [{ locator = "Paragraphs 6, 14, 18–20, 31 and 33 before IFRS 18" }]

[[references]]
author = "IFRS Foundation"
title = "IFRS 18 Presentation and Disclosure in Financial Statements"
url = "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/"
lang = "en"
locators = [{ locator = "Effective date and early application" }]

[[references]]
author = "IFRS Foundation"
title = "IFRS 18 implementation webinar"
url = "https://www.ifrs.org/content/dam/ifrs/supporting-implementation/ifrs-18/grouping-slides.pdf"
lang = "en"
locators = [{ locator = "Changes to the statement of cash flows", page = 17 }]

[[references]]
author = "IFRS Community"
title = "Statement of Cash Flows (IAS 7)"
url = "https://ifrscommunity.com/knowledge-base/ias-7-statement-of-cash-flows/"
lang = "en"
locators = [{ locator = "Indirect method, interest and dividends, factoring of trade receivables" }]

[[references]]
author = "HKICPA"
title = "HKAS 7 Statement of Cash Flows"
url = "https://www.hkicpa.org.hk/hksaebk/HKSA_Members_Handbook_Master/volumeII/hkas07.pdf"
lang = "en"
locators = [{ locator = "Paragraphs 31–33, interest and dividends before HKFRS 18, PDF p. 9" }]

[[references]]
author = "HKICPA"
title = "HKFRS 18: A paradigm shift in financial performance presentation"
url = "https://aplus.hkicpa.org.hk/jul-24-hkfrs-18-a-paradigm-shift-in-financial-performance-presentation/"
lang = "en"
locators = [{ locator = "Other changes introduced by HKFRS 18, including the table on classifying interest and dividend cash flows" }]
+++

# 经营活动现金流

经销商赊销一批设备，客户本月验收并取得了设备的控制权。按[[accrual-accounting|权责发生制]]，经销商本月就[[revenue-recognition|确认销售收入]]。等到下月客户付清货款，经销商才有了这笔经营现金流入。

## 定义

**全年的经营收支.**

经销商收取货款，向供应商支付货款，给销售人员发工资，这些收支都属于**经营活动现金流**。它包括企业在主要创收活动中收付的现金及现金等价物，以及不属于[[investing-cash-flow|投资活动]]或[[financing-cash-flow|筹资活动]]的其他现金收支。

报告期内，经营活动的现金流入减去现金流出，就是[[cash-flow-statement|现金流量表]]上的**经营活动产生的现金流量净额**。下文用 OCF（operating cash flow）表示这项净额，也常见 CFO（cash flow from operations）的写法。

要从全年的销售收入推算实际收款，还得知道年初和年末各有多少货款尚未收回。假设经销商全年销售收入为 500，[[cost-of-goods-sold|销售成本]]（COGS）为 300。年末与年初相比，[[accounts-receivable|应收账款]]增加了 55，[[inventory|存货]]增加了 45，欠供应商的[[accounts-payable|应付账款]]增加了 20。金额均以 M 美元计。

经销商买卖设备时只用现款或赊账。假设这三项余额只随购销和货款结算而变动，暂不考虑增值税。

应收账款增加，说明经销商收回的货款比销售收入少。要算付给供应商的货款，还得先弄清这一年的进货成本。销售成本只计已售设备的成本。经销商在卖出设备的同时还增加了库存，所以全年的进货成本高于销售成本。由于欠供应商的货款比年初多，实际付款又比进货成本少。

$$
\begin{aligned}
\text{销售收款}&=500-55=445,\\
\text{进货成本}&=300+45=345,\\
\text{购货付款}&=345-20=325.
\end{aligned}
$$

此外，经销商本年的工资、所得税等费用共计 75，年内全部付清。假设没有其他经营收支，按**直接法**汇总这些收付款，得到

$$
\mathrm{OCF}=445-325-75=45.
$$

## 例子

**净利润与经营现金流的差额.**

经营活动带来 45 M 美元的现金净流入。经销商这一年赚了多少？[[income-statement|利润表]]上还有两笔管理费用，一笔是[[depreciation-amortization|折旧与摊销]]（D&A）25，另一笔是以权益结算的[[stock-based-compensation|股份支付费用]]（SBC）10。假设没有其他损益，全年[[net-income|净利润]]（NI）为

$$
\mathrm{NI}=500-300-75-25-10=90.
$$

这两笔管理费用会减少利润，计提时却不用付钱。从净利润出发，按**间接法**核对经营现金流，得先把这两笔费用加回来。

还要扣除购销多占用的资金。这一年，经销商多备了货，客户欠的货款也多了。不过，经销商自己也能赊购，应付账款的增加抵消了部分资金需求。本例[[working-capital|经营净营运资本]]（$\mathrm{NWC}_{\mathrm{op}}$）的增加额为

$$
\Delta\mathrm{NWC}_{\mathrm{op}}=55+45-20=80.
$$

![单位为 M 美元。净利润 90 加回折旧与摊销 25、股份支付费用 10 后为 125，减去经营净营运资本增加额 80，得到经营现金流量净额 45。](#fig-1)
*同一家经销商的间接法调节。向上表示加回，向下表示扣减，单位为 M 美元。*

按间接法算出的净额也是 45。多占用的营运资本超过了加回的非现金费用，两者的差额正好是净利润的一半。

## 性质

**年末没收回的货款.**

多占用的这 80 M 美元中，有 55 M 美元来自应收账款的增加。这是否说明客户拖欠了货款？有些货款按合同要到次年才付。把各客户[[subsidiary-ledger|明细账]]上的未收款项和合同到期日逐笔对照，才能算出年末已经逾期的金额。再查年后的收款记录，还能看出哪些货款已经收回，其中逾期的晚付了多少天。

即使客户按期付款，年底赊销的货款也可能到次年才能收回。考察[[earnings-quality|盈利质量]]时，把这两年的利润和经营现金流分别加总再作比较，就能减轻收款跨年的影响。

## 关联

**借款利息的归类.**

比较不同年份或不同公司的经营现金流，还得看同一类收支在报表上归到哪里。假如经销商还支付了 5 M 美元的普通银行借款利息，经营现金流量净额会不会随之减少？

假设利息全部计入本期费用，所得税等其他收支不变。这家设备经销商既不以投资为主业，也不以向客户提供融资为主业。

## 补充

### PANW 递延收入的两种变动额

PANW 2025 财年年报第 61 页的[[balance-sheet|资产负债表]]把递延收入分成流动和长期两项。把两项相加，再比较 2025 年和 2024 年 7 月 31 日的余额，金额以 M 美元计。

$$
\begin{aligned}
2025\colon\;& 6{,}302.2+6{,}449.7=12{,}751.9,\\
2024\colon\;& 5{,}541.1+5{,}939.4=11{,}480.5.
\end{aligned}
$$

两期余额相差 1,271.4，现金流量表上的调节额却只有 1,238.1。第 65 页注明，经营性资产和负债的变动已经剔除了收购的影响。核对经营现金流时，应采用该页的调节额。

### 应收账款保理中的融资款

经销商急需用钱时，还可以把应收账款转让给保理商。收到保理商的钱，能算收回了货款吗？

按中国《企业会计准则第 23 号》，如果经销商保留了应收账款所有权上几乎所有的风险和报酬，就要继续确认这笔应收账款，并将收到的款项确认为金融负债。此时取得的是融资款，列入筹资活动。若应收账款符合终止确认条件，收款的分类还要看交易性质和适用的准则。

### 出售叉车和存货跌价的调节

图中从净利润出发，折旧与摊销、股份支付只加回已计入当期损益的非现金费用。除这两项和经营净营运资本的变动外，还要调整哪些项目？把其余调节额合计记作 $R$，则

$$
\begin{aligned}
\mathrm{OCF}={}&\mathrm{NI}+\mathrm{D\&A}+\mathrm{SBC}\\
&-\Delta\mathrm{NWC}_{\mathrm{op}}+R.
\end{aligned}
$$

例如，经销商出售自用叉车收到的价款列入投资活动。如果净利润里包含出售叉车的利得，就要在 $R$ 中扣除这笔利得。

计算经营净营运资本的变动时，只计入本期经营引起、尚未单独调整的部分。例如，计提存货跌价准备会使存货账面价值下降。若已在 $R$ 中加回这笔损失，就要从存货减少额中剔除这笔减记，否则会高估经营现金流。

### PANW 在收款前开票

Palo Alto Networks（`PANW`）在 2025 财年把净利润调节为经营现金流量净额时，加回了 1,295.1 M 美元的股份支付费用。现金流量表上还有一笔加项，来自[[deferred-revenue|递延收入]]的变动。这 1,238.1 M 美元就是客户当年预付的现金吗？

按 PANW 年报附注 1，公司在履约前开票或收款，都会确认递延收入。假如开票时公司已有无条件收款权，客户还没付款，应收账款和递延收入就同时增加。从净利润调到经营现金流时，应收账款的增加额要扣除，递延收入的增加额要加回。就这张发票而言，两项调整正好抵销，经营现金流没有增加。

履约又会使递延收入减少。按附注 2，PANW 在 2025 财年把期初递延收入中的约 55 亿美元确认为当年收入。因此，单看递延收入的变动，无法确定客户当年预付了多少现金。

### 中国内地 · 经营现金流量净额仍为 45 M 美元

按《企业会计准则第 31 号》第十五条，经销商把借款利息列入筹资活动。主表按直接法列示经营收支。附注从净利润调节到经营现金流量净额时，要把已从利润中扣除的这笔利息加回。

### 香港 · 采用 HKFRS 18 前后的列法

在采用 HKFRS 18 前，HKAS 7 允许经销商把借款利息列入经营或筹资活动，前后各期应当一致。列入经营活动，经营现金流量净额就从 45 M 美元降至 40 M 美元。列入筹资活动，净额仍为 45 M 美元。

采用 HKFRS 18 后，这家经销商须把利息列为筹资支出，经营现金流量净额为 45 M 美元。若用间接法编表，须从经营溢利或亏损开始调节。HKFRS 18 适用于 2027 年 1 月 1 日或以后开始的年度报告期间，允许提前采用。

### 美国 · 经营现金流量净额降至 40 M 美元

按 ASC 230，经销商把支付给银行的这笔利息列入经营活动。若从净利润开始调节，本期的利息费用已经减少了净利润，付息金额又恰好相同，所以不用再调这笔费用。

### 国际准则 · 采用 IFRS 18 前后的列法

在采用 IFRS 18 前，IAS 7 允许经销商选择把借款利息列入经营或筹资活动，各期应保持一致。列入经营活动，经营现金流量净额就从 45 M 美元降至 40 M 美元。列入筹资活动，净额仍为 45 M 美元。

采用 IFRS 18 后，这家经销商须把利息列为筹资支出，经营现金流量净额为 45 M 美元。若用间接法编表，按修订后的 IAS 7，须从经营利润或亏损开始调节。IFRS 18 适用于 2027 年 1 月 1 日或以后开始的年度报告期间，允许提前采用。

### 多年净现比

把同一报告主体连续 $T$ 年的经营活动现金流量净额与净利润分别加总。若分子用合并现金流量表上的数字，分母就用合并净利润。

$$
\text{多年净现比}=\frac{\sum_{t=1}^{T}\mathrm{OCF}_t}{\sum_{t=1}^{T}\mathrm{NI}_t}.
$$

累计净利润接近零或为负时，直接比较两项累计金额和历年调节项目。

# operating cash flow

An equipment dealer sells a machine on credit. The customer accepts it and takes control this month. Under [[accrual-accounting|accrual accounting]], the dealer [[revenue-recognition|recognizes revenue]] this month. The operating cash inflow comes next month, when the customer pays.

## Definition

**Operating receipts and payments.**

The dealer collects cash from customers, pays suppliers and pays its sales staff. These are all **operating cash flows**. The category covers receipts and payments of cash and cash equivalents from the business’s main revenue-producing activities, as well as other cash flows outside [[investing-cash-flow|investing]] and [[financing-cash-flow|financing]] activities.

The [[cash-flow-statement|statement of cash flows]] reports the difference between operating receipts and payments for the period as **net cash from operating activities**. Here OCF (operating cash flow) denotes this net amount. CFO (cash flow from operations) is another common abbreviation.

Over a full year, collections depend on how much customers owed at the start and end of the year. Suppose the dealer reports sales of 500 and [[cost-of-goods-sold|cost of goods sold (COGS)]] of 300. During the year, [[accounts-receivable|accounts receivable]] rise by 55, [[inventory|inventory]] by 45 and [[accounts-payable|trade payables]] by 20. All amounts are in USD millions.

The dealer buys and sells for cash or on credit. Only purchases and sales of merchandise and the related settlements affect those three balances. Ignore sales taxes.

The increase in receivables tells us that collections fell short of sales. To find out what the dealer paid suppliers, first work out the cost of purchases. The dealer bought enough equipment to replace what it sold and build up inventory. Purchases therefore exceeded the cost of goods sold. Since the dealer owed suppliers more at year-end than at the start of the year, it paid out less than the cost of those purchases.

$$
\begin{aligned}
\text{Collections}&=500-55=445,\\
\text{Purchases}&=300+45=345,\\
\text{Paid to suppliers}&=345-20=325.
\end{aligned}
$$

The dealer also incurs and pays 75 in wages, income taxes and other expenses during the year. With no other operating receipts or payments, the **direct method** gives

$$
\mathrm{OCF}=445-325-75=45.
$$

## Examples

**Reconciling net income to operating cash flow.**

Operations generated 45 in cash. How much did the dealer earn that year? The [[income-statement|income statement]] also includes two administrative expenses. The dealer recorded 25 in [[depreciation-amortization|depreciation and amortization (D&A)]] and 10 in equity-settled [[stock-based-compensation|stock-based compensation (SBC)]]. With no other income or expenses, [[net-income|net income (NI)]] is

$$
\mathrm{NI}=500-300-75-25-10=90.
$$

Both expenses reduce profit without a cash payment when the dealer records them. To check operating cash flow using the **indirect method**, we can start with net income and add both charges back.

We still need to account for cash tied up in the business. The increase in trade payables offsets part of the increase in receivables and inventory. The increase in [[working-capital|operating net working capital]] ($\mathrm{NWC}_{\mathrm{op}}$) is

$$
\Delta\mathrm{NWC}_{\mathrm{op}}=55+45-20=80.
$$

![In USD millions, net income of 90 plus 25 of depreciation and amortization and 10 of stock-based compensation gives 125. Deducting 80 invested in additional operating net working capital leaves 45 of operating cash flow.](#fig-1)
*Indirect method for the same dealer. Upward steps add to net income and downward steps subtract from it. Amounts in USD millions.*

Both methods give 45. The additional 80 tied up in working capital exceeds the 35 in noncash expenses by 45. That is why operating cash flow is only half of net income.

## Properties

**Receivables at year-end.**

Of the USD 80 million increase in operating net working capital, USD 55 million came from receivables. Does that mean customers are paying late? Some invoices may not fall due until next year. To find out how much is overdue, compare each open invoice in the [[subsidiary-ledger|receivables subsidiary ledger]] with its contractual due date. Subsequent receipts show which invoices customers paid and how late any payments were.

Even when a customer pays on time, the dealer may record the sale in one year and receive the cash in the next. When assessing [[earnings-quality|earnings quality]], compare total operating cash flow with total net income over both years to reduce this timing effect.

## Connections

**Interest on a bank loan.**

To compare operating cash flow across years or companies, check whether the statements classify the same kinds of payments consistently. Suppose the dealer also pays USD 5 million in interest on an ordinary bank loan. Does the payment reduce operating cash flow?

The dealer expenses the full amount this year. All other cash flows, including taxes paid, stay the same. Selling equipment is the dealer’s main business. Neither investing in assets nor providing financing to customers is a main business activity.

## Supplements

### Two measures of the change in deferred revenue at PANW

The [[balance-sheet|balance sheet]] on page 61 of PANW’s fiscal 2025 Form 10-K splits deferred revenue into current and long-term amounts. Adding the two at July 31 of each year gives the following balances in USD millions.

$$
\begin{aligned}
2025\colon\;& 6{,}302.2+6{,}449.7=12{,}751.9,\\
2024\colon\;& 5{,}541.1+5{,}939.4=11{,}480.5.
\end{aligned}
$$

The balance rose by 1,271.4, but the adjustment on the cash flow statement was only 1,238.1. On page 65, PANW reports changes in operating assets and liabilities net of the effects of acquisitions. Use the adjustment on that page when reconciling net income to operating cash flow.

### When factoring is a form of borrowing

If the dealer transfers its receivables to a factor, should it count cash from the factor as collections from customers?

Under China’s Accounting Standard for Business Enterprises No. 23, if the dealer retains substantially all the risks and rewards of ownership, it continues to recognize the receivables and records a financial liability for the proceeds. The cash received is a financing inflow. If the receivables qualify for derecognition, classification depends on the nature of the transaction and the applicable standards.

### A gain on a forklift sale and an inventory write-down

In the chart, D&A and SBC include only noncash charges that reduced net income for the year. What adjustments might be needed beyond those charges and the change in operating net working capital? Let $R$ be the sum of all remaining adjustments.

$$
\begin{aligned}
\mathrm{OCF}={}&\mathrm{NI}+\mathrm{D\&A}+\mathrm{SBC}\\
&-\Delta\mathrm{NWC}_{\mathrm{op}}+R.
\end{aligned}
$$

Suppose the dealer sells a forklift it used in its warehouse. The proceeds are an investing inflow, so any gain included in net income enters $R$ as a deduction.

The working capital adjustment should capture only changes from operations that have not already been accounted for elsewhere in the reconciliation. An inventory write-down, for example, reduces the carrying amount of inventory. If the loss has already been added back in $R$, including it again as a decrease in inventory would overstate operating cash flow.

### Billing before collection at PANW

In reconciling net income to operating cash flow for fiscal 2025, Palo Alto Networks (`PANW`) added back USD 1,295.1 million in share-based compensation. Another positive adjustment came from the change in [[deferred-revenue|deferred revenue]]. Does that USD 1,238.1 million represent cash customers paid in advance during the year?

Note 1 of PANW’s Form 10-K explains that the company records deferred revenue when it bills a customer or receives payment before performing the work. Suppose billing gives the company an unconditional right to payment, but the customer has yet to pay. Both accounts receivable and deferred revenue increase. The reconciliation subtracts the increase in receivables and adds the increase in deferred revenue. For this invoice, the two adjustments cancel out.

As PANW fulfills its obligations, deferred revenue falls. Note 2 reports that about USD 5.5 billion of the opening balance became revenue in fiscal 2025. The net change in deferred revenue alone cannot tell us how much cash customers paid in advance.

### Mainland China · Operating cash flow stays at USD 45 million

Article 15 of China’s Accounting Standard for Business Enterprises No. 31 classifies this interest payment as a financing outflow. The dealer reports operating cash flows using the direct method. In the notes, it adds the interest expense back when reconciling net income to operating cash flow.

### Hong Kong · Before and after HKFRS 18

Before adopting HKFRS 18, the dealer may classify interest paid as operating or financing under HKAS 7. It must apply the policy consistently. Classifying the payment as operating reduces operating cash flow from USD 45 million to USD 40 million. Classifying it as financing leaves operating cash flow at USD 45 million.

Once the dealer applies HKFRS 18, it must classify the payment as financing. Operating cash flow stays at USD 45 million. If the dealer uses the indirect method, it must start with operating profit or loss. HKFRS 18 applies to annual periods beginning on or after January 1, 2027, with early adoption permitted.

### United States · Operating cash flow falls to USD 40 million

Under ASC 230, the dealer reports the interest paid to the bank as an operating outflow. The interest expense has already reduced net income by the amount paid. A reconciliation from net income therefore needs no further adjustment for this payment.

### IFRS · Before and after IFRS 18

Before adopting IFRS 18, the dealer may classify interest paid as operating or financing under IAS 7. It must apply the policy consistently. Classifying the payment as operating reduces operating cash flow from USD 45 million to USD 40 million. Classifying it as financing leaves operating cash flow at USD 45 million.

Once the dealer applies IFRS 18, the payment is a financing outflow and operating cash flow stays at USD 45 million. Under the amended IAS 7 the indirect method starts with operating profit or loss. IFRS 18 applies to annual reporting periods beginning on or after January 1, 2027, with early adoption permitted.

### The multiyear cash conversion ratio

Sum operating cash flow and net income for the same reporting entity over the same $T$ years. Pair consolidated operating cash flow with consolidated net income.

$$
\text{Cash conversion ratio}=\frac{\sum_{t=1}^{T}\mathrm{OCF}_t}{\sum_{t=1}^{T}\mathrm{NI}_t}.
$$

If cumulative profit is near zero or negative, compare cumulative amounts and examine the adjustments for each year.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[scale=0.88, transform shape, >=Stealth, every node/.style={font=\small}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \draw[black!60, line width=0.6pt] (-0.3,0) -- (8.95,0);
  \filldraw[draw=black!65, fill=black!7] (0,0) rectangle (1.25,1.44);
  \node[above] at (0.625,1.44) {$90$};
  \node[below=2pt] at (0.625,0) {$\mathrm{NI}$};
  \filldraw[draw=sea, fill=teal!12] (1.85,1.44) rectangle (3.10,1.84);
  \node[above, text=sea] at (2.475,1.84) {$+25$};
  \node[below=2pt] at (2.475,0) {$+\mathrm{D\&A}$};
  \filldraw[draw=sea, fill=teal!12] (3.70,1.84) rectangle (4.95,2.00);
  \node[above, text=sea] at (4.325,2.00) {$+10$};
  \node[below=2pt] at (4.325,0) {$+\mathrm{SBC}$};
  \filldraw[draw=rust, fill=orange!15] (5.55,0.72) rectangle (6.80,2.00);
  \node[above, text=rust] at (6.175,2.00) {$-80$};
  \node[below=2pt] at (6.175,0) {$-\Delta\mathrm{NWC}_{\mathrm{op}}$};
  \filldraw[draw=sea, fill=teal!20] (7.40,0) rectangle (8.65,0.72);
  \node[above, text=sea, font=\small\bfseries] at (8.025,0.72) {$45$};
  \node[below=2pt, font=\small\bfseries] at (8.025,0) {$\mathrm{OCF}$};
  \draw[dotted, black!45] (1.25,1.44) -- (1.85,1.44) (3.10,1.84) -- (3.70,1.84) (4.95,2.00) -- (5.55,2.00) (6.80,0.72) -- (7.40,0.72);
\end{tikzpicture}
```
