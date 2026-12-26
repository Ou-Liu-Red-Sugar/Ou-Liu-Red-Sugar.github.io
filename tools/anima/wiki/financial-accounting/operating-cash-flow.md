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
locators = [{ locator = "pp. 61, 65 and 70, consolidated statements and Note 1, Deferred Revenue" }]

[[references]]
author = "财政部"
title = "企业会计准则第 23 号——金融资产转移"
url = "https://kjs.mof.gov.cn/zhengcefabu/201704/P020170406401655144830.pdf"
lang = "zh"
locators = [{ locator = "第七条、第十七条", page = 10 }]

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
+++

# 经营活动现金流

经销商本月赊销一批设备，客户验收时取得了设备的控制权，双方约定下月付清货款。经销商本月就能[[revenue-recognition|确认销售收入]]。等到下月收到钱，这笔货款才计入经营活动现金流入。

## 定义

**经营活动现金流**包括企业在主要创收活动中收付的现金及现金等价物，如收取货款、支付工资。凡不属于[[investing-cash-flow|投资活动]]或[[financing-cash-flow|筹资活动]]的其他现金收付，也归入经营活动。

报告期内，经营活动的现金流入减去现金流出，就是[[cash-flow-statement|现金流量表]]上的**经营活动产生的现金流量净额**。下文用 OCF（operating cash flow）表示这项净额，也常见 CFO（cash flow from operations）的写法。

## 例子

**从收付款算起.** 假设这家经销商全年销售收入为 500，[[cost-of-goods-sold|销售成本（cost of goods sold，COGS）]]为 300，金额均以 M 美元计。这一年，[[accounts-receivable|应收账款]]增加了 55，[[inventory|存货]]增加了 45，欠供应商的[[accounts-payable|应付账款]]增加了 20。假设这三项只随商品购销和结算而变动，不考虑增值税。

应收账款增加，说明本年收回的货款比确认的收入少。要算付给供应商的货款，还得先算出本年购入的商品成本。年末存货比年初多，说明全年进货成本高于已售商品成本。由于应付账款也增加了，实际付给供应商的钱又比进货成本少。

$$
\begin{aligned}
\text{销售收款}&=500-55=445,\\
\text{进货成本}&=300+45=345,\\
\text{购货付款}&=345-20=325.
\end{aligned}
$$

经销商当年发生并付清的工资、所得税等共计 75。假设没有其他经营收付，按收支类别汇总就得到直接法下的经营现金流量净额。

$$
\mathrm{OCF}=445-325-75=45.
$$

**从利润算起.** [[income-statement|利润表]]上还有两笔管理费用，分别是[[depreciation-amortization|折旧与摊销]]（depreciation and amortization，D&A）25 和[[stock-based-compensation|股份支付费用]]（stock-based compensation，SBC）10。除此以外没有其他损益，全年[[net-income|净利润]]（net income，NI）为

$$
\mathrm{NI}=500-300-75-25-10=90.
$$

这两笔费用都减少了利润，本年却无须付现。用间接法从净利润调到经营现金流量净额时，要把这两笔费用加回，再看购销占用了多少资金。应收账款和存货的增加占用了资金，应付账款的增加抵消了一部分。本例[[working-capital|经营净营运资本]]（operating net working capital，$\mathrm{NWC}_{\mathrm{op}}$）的增加额为

$$
\Delta\mathrm{NWC}_{\mathrm{op}}=55+45-20=80.
$$

![单位为 M 美元。净利润 90 加回折旧与摊销 25、股份支付费用 10 后为 125，减去经营净营运资本增加额 80，得到经营现金流量净额 45。](#fig-1)
*同一家经销商的间接法调节。向上表示加回，向下表示扣减，单位为 M 美元。*

营运资本多占用的资金比加回的非现金费用多 45。这就解释了为什么经销商赚了 90，经营活动却只带来 45 的现金净流入。

## 性质

**调节项目.** 从净利润开始调节时，可以像图中那样单列非现金费用和经营净营运资本的变动。记图中各项以外的调节额合计为 $R$。假如经销商还出售了一辆自用叉车，收到的价款列入投资活动。若这笔交易产生了处置收益，就要在 $R$ 中扣除。

$$
\begin{aligned}
\mathrm{OCF}={}&\mathrm{NI}+\mathrm{D\&A}+\mathrm{SBC}\\
&-\Delta\mathrm{NWC}_{\mathrm{op}}+R.
\end{aligned}
$$

计算经营净营运资本的变动时，只计入本期经营引起、尚未单独调整的部分。假如存货跌价损失已在 $R$ 中加回，算存货变动时就要剔除同一笔减记，否则会多算一笔经营现金流入。

**先开票后收款.** Palo Alto Networks（`PANW`）在 2025 财年的现金流量表中，从净利润调到经营现金流量净额时，既加回了 1,295.1 M 美元的股份支付费用，也因[[deferred-revenue|递延收入]]的变动调增了 1,238.1 M 美元。

前一项和经销商加回的股份支付费用性质相同。后一项能当作客户预付的现金吗？按 PANW 年报附注 1，公司在履约前开票或收款，都会确认递延收入。如果开票时已取得无条件收款权，客户还没付款，应收账款就与递延收入同时增加。同一笔开票金额在两项调节中一减一加，抵销后没有现金流入。

## 关联

经销商本年的经营现金流量净额只有净利润的一半。年末未收的货款里，有多少只是约定次年才付，又有多少已经逾期？先用合同账期和应收账款账龄分清两者，再查期后回款，就能知道哪些客户按时付了款。

考察[[earnings-quality|盈利质量]]时，可以用多年净现比减轻收款跨年的影响。下式中各年都取同一报告主体的经营现金流量净额和净利润。若用合并现金流量表，分母也用合并净利润。

$$
\text{多年净现比}=\frac{\sum_{t=1}^{T}\mathrm{OCF}_t}{\sum_{t=1}^{T}\mathrm{NI}_t}.
$$

累计净利润接近零或为负时，直接比较两项累计金额和历年调节项目。

## 补充

### PANW 递延收入的两种变动额

PANW 2025 财年年报第 61 页的[[balance-sheet|资产负债表]]把递延收入分成流动和长期两项。把两项相加，再比较 2025 年和 2024 年 7 月 31 日的余额，金额以 M 美元计。

$$
\begin{aligned}
2025\colon\;& 6{,}302.2+6{,}449.7=12{,}751.9,\\
2024\colon\;& 5{,}541.1+5{,}939.4=11{,}480.5.
\end{aligned}
$$

两期余额相差 1,271.4。第 65 页现金流量表列示经营性资产和负债变动时剔除了收购的影响。核对经营现金流要用表中列出的 1,238.1。

### 借款利息与应收账款保理

假设这家经销商另外支付了一笔普通银行借款利息，全部计入本期费用。按中国《企业会计准则第 31 号》，这笔支出列入筹资活动。按美国 `ASC 230`，它列入经营活动。

采用 `IFRS 18` 前，`IAS 7` 允许经销商把这笔利息列入经营或筹资活动，前后各期保持一致。`IFRS 18` 自 2027 年 1 月 1 日或以后开始的年度报告期间生效，可提前采用。采用后，不以投资资产或向客户提供融资为主要业务的经销商将已付利息列入筹资活动。按修订后的 `IAS 7`，凡采用间接法列报的企业，都从经营利润或亏损开始调节。

经销商也可以把应收账款转让给保理商。按中国《企业会计准则第 23 号》，如果经销商保留了应收账款所有权上几乎所有的风险和报酬，就要继续确认这笔应收账款，并将收到的款项确认为金融负债。此时取得的是融资款，列入筹资活动。若应收账款符合终止确认条件，收款的分类还要看交易性质和适用的准则。

# operating cash flow

An equipment dealer sells a machine on credit this month. The customer takes control on acceptance and agrees to pay next month. The dealer [[revenue-recognition|recognizes revenue]] this month. The operating cash inflow will appear next month, when the dealer collects the money.

## Definition

**Operating cash flows** include receipts and payments of cash and cash equivalents from the entity's principal revenue-producing activities, such as collections from customers and payments to employees. Other cash flows outside [[investing-cash-flow|investing]] and [[financing-cash-flow|financing]] activities also fall into this category.

The [[cash-flow-statement|statement of cash flows]] reports the difference between operating receipts and payments for the period as **net cash from operating activities**. Here OCF (operating cash flow) denotes this net amount. CFO (cash flow from operations) is another common abbreviation.

## Examples

**The direct method.** Suppose the dealer has annual sales of 500 and [[cost-of-goods-sold|cost of goods sold (COGS)]] of 300. All amounts are in USD millions. [[accounts-receivable|Accounts receivable]] increase by 55, [[inventory|inventory]] by 45 and [[accounts-payable|trade payables]] by 20. Assume only purchases and sales of merchandise and the related payments affect these balances. Ignore sales taxes.

With receivables up, collections fall short of sales. To find the cash paid to suppliers, first work out how much merchandise the dealer bought. Purchases exceed the cost of the goods sold by the increase in inventory. The increase in payables means the dealer paid out less than the cost of those purchases.

$$
\begin{aligned}
\text{Collections}&=500-55=445,\\
\text{Purchases}&=300+45=345,\\
\text{Paid to suppliers}&=345-20=325.
\end{aligned}
$$

The dealer incurs and pays 75 in wages, income taxes and other expenses during the year. With no other operating receipts or payments, the direct method gives

$$
\mathrm{OCF}=445-325-75=45.
$$

**The indirect method.** The [[income-statement|income statement]] also includes two administrative expenses, 25 in [[depreciation-amortization|depreciation and amortization (D&A)]] and 10 in [[stock-based-compensation|stock-based compensation (SBC)]]. With no other income or expenses, [[net-income|net income (NI)]] is

$$
\mathrm{NI}=500-300-75-25-10=90.
$$

Both expenses reduce profit without requiring a cash payment this year. The indirect method adds them back to net income. The dealer also has more money tied up in receivables and inventory. The additional credit from suppliers offsets part of that increase. The increase in [[working-capital|operating net working capital]] ($\mathrm{NWC}_{\mathrm{op}}$) is

$$
\Delta\mathrm{NWC}_{\mathrm{op}}=55+45-20=80.
$$

![In USD millions, net income of 90 plus 25 of depreciation and amortization and 10 of stock-based compensation gives 125. Deducting 80 invested in additional operating net working capital leaves 45 of operating cash flow.](#fig-1)
*Indirect method for the same dealer. Upward steps add to net income and downward steps subtract from it. Amounts in USD millions.*

The 80 invested in additional working capital exceeds the noncash expenses of 35 by 45. That explains the shortfall of operating cash flow relative to net income.

## Properties

**Reconciliation items.** When starting with net income, we can show the noncash charges and the change in operating net working capital separately, as in the chart. Let $R$ stand for the adjustments omitted from the chart. Suppose the dealer also sells a forklift it used in its own warehouse. The proceeds are an investing inflow, so any gain on the sale enters $R$ as a deduction.

$$
\begin{aligned}
\mathrm{OCF}={}&\mathrm{NI}+\mathrm{D\&A}+\mathrm{SBC}\\
&-\Delta\mathrm{NWC}_{\mathrm{op}}+R.
\end{aligned}
$$

Include only changes in operating working capital arising from the period's operations and not already adjusted for elsewhere. If $R$ adds back an inventory write-down, exclude that same reduction from the change in inventory. Otherwise, the reconciliation overstates cash flow.

**Billing before collection.** In its fiscal 2025 cash flow statement, Palo Alto Networks (`PANW`) added USD 1,295.1 million for share-based compensation and USD 1,238.1 million for the change in [[deferred-revenue|deferred revenue]] in reconciling net income to operating cash flow.

The first adjustment reverses a noncash expense, just as in the dealer's example. Does the second measure cash paid in advance by customers? Note 1 explains that PANW records deferred revenue when it bills a customer or receives cash before performance. If billing establishes an unconditional right to payment and the invoice remains unpaid, the receivable rises along with deferred revenue. The two adjustments cancel out, leaving no cash inflow from that invoice.

## Connections

The dealer's operating cash flow for the year is only half its net income. How much of the year-end receivables balance falls due next year, and how much is overdue? Compare the aging schedule with contractual payment terms, then check subsequent collections to see which customers paid on time.

When assessing [[earnings-quality|earnings quality]], a multiyear cash conversion ratio reduces the effect of collections falling in a different year from sales. Use the same reporting entity for both amounts. Pair consolidated operating cash flow with consolidated net income.

$$
\text{Cash conversion ratio}=\frac{\sum_{t=1}^{T}\mathrm{OCF}_t}{\sum_{t=1}^{T}\mathrm{NI}_t}.
$$

If cumulative profit is near zero or negative, compare cumulative amounts and examine the adjustments for each year.

## Supplements

### Two measures of the change in deferred revenue at PANW

The [[balance-sheet|balance sheet]] on page 61 of PANW's fiscal 2025 Form 10-K splits deferred revenue into current and long-term amounts. Adding the two at July 31 of each year gives the following balances in USD millions.

$$
\begin{aligned}
2025\colon\;& 6{,}302.2+6{,}449.7=12{,}751.9,\\
2024\colon\;& 5{,}541.1+5{,}939.4=11{,}480.5.
\end{aligned}
$$

The balances differ by 1,271.4. The cash flow statement on page 65 excludes the effects of acquisitions from changes in operating assets and liabilities. Use the reported adjustment of 1,238.1 to reconcile operating cash flow.

### Interest payments and receivables factoring

Suppose the dealer also pays interest on an ordinary bank loan and expenses it in full this year. China's Accounting Standard for Business Enterprises No. 31 classifies this payment as financing. Under US `ASC 230`, it is operating.

Before adoption of `IFRS 18`, `IAS 7` lets the dealer classify this interest consistently as operating or financing. `IFRS 18` applies to annual periods beginning on or after January 1, 2027, with early adoption permitted. After adoption, a dealer that neither invests in assets nor provides financing to customers as a main business activity reports interest paid as financing. Under the amended `IAS 7`, every entity using the indirect method starts with operating profit or loss.

The dealer could also transfer its receivables to a factor. Under China's Standard No. 23, if the dealer retains substantially all the risks and rewards of ownership, it continues to recognize the receivables and records a financial liability for the proceeds. The cash received is a financing inflow. If the receivables qualify for derecognition, classification depends on the nature of the transaction and the applicable standards.

# 图源 / Figure sources

```tikz fig-1
\begin{tikzpicture}[scale=0.88, transform shape, >=Stealth, every node/.style={font=\scriptsize}]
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
  \node[above, text=sea, font=\scriptsize\bfseries] at (8.025,0.72) {$45$};
  \node[below=2pt, font=\scriptsize\bfseries] at (8.025,0) {$\mathrm{OCF}$};
  \draw[dotted, black!45] (1.25,1.44) -- (1.85,1.44) (3.10,1.84) -- (3.70,1.84) (4.95,2.00) -- (5.55,2.00) (6.80,0.72) -- (7.40,0.72);
\end{tikzpicture}
```
