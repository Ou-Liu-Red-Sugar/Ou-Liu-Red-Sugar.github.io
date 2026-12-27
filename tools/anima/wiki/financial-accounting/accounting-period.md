+++
order = 14
catalog_order = 573
related = ["income-statement", "balance-sheet", "accrual-accounting", "revenue-recognition", "accounting-standards"]
aliases = ["报告期"]
keywords = ["会计分期", "财年"]
passages = [
  { url = "/zh/notebook/three-financial-statements/#nb-e01-fiscal-calendar", order = 313 },
  { url = "/zh/accounting/accounting-boundaries-three-jurisdictions/#ac-01-assumptions", order = 325 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/three-financial-statements/"
zh = "NB-E01 · 三张财报与经营活动"
en = "NB-E01 · Three Statements and Operations"

[[sources]]
collection = "accounting"
url = "/zh/accounting/accounting-boundaries-three-jurisdictions/"
zh = "AC-01 · 会计的边界、账簿流转与三地体制总图"
en = "AC-01 · Accounting Boundaries and Reporting Regimes"

[[references]]
author = "财政部"
title = "企业会计准则——基本准则"
url = "https://www.mof.gov.cn/zcsjtsgb/gztsgb/201407/t20140723_3578373.htm"
lang = "zh"
locators = [{ locator = "第七条" }]

[[references]]
author = "财政部"
title = "企业会计准则第 14 号——收入"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/201709/t20170907_2694006.htm"
lang = "zh"
locators = [{ locator = "第十三、四十一条" }]

[[references]]
author = "财政部"
title = "企业会计准则第 1 号——存货"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46216.htm"
lang = "zh"
locators = [{ locator = "第十四条" }]

[[references]]
author = "全国人民代表大会常务委员会"
title = "中华人民共和国会计法（2024 年修正）"
url = "https://kjs.mof.gov.cn/zt/kjfxcgc/kjfqw/202408/t20240814_3941788.htm"
lang = "zh"
locators = [{ locator = "第十一条" }]

[[references]]
author = "香港公司注册处"
title = "《公司条例》常见问题——帐目及审计"
url = "https://www.cr.gov.hk/sc/faq/companies-ordinance/co-account-audit.htm"
lang = "zh"
locators = [{ locator = "第 367、368 条，财政年度与会计参照期" }]

[[references]]
author = "Apple Inc."
title = "Form 10-Q, quarter ended 30 December 2023"
url = "https://www.sec.gov/Archives/edgar/data/320193/000032019324000006/aapl-20231230.htm"
lang = "en"
locators = [{ locator = "Note 2, Revenue, and Item 2, Fiscal Period and Quarterly Highlights" }]

[[references]]
author = "SEC"
title = "In the Matter of Under Armour, Inc., Release No. 33-10940"
url = "https://www.sec.gov/files/litigation/admin/2021/33-10940.pdf"
lang = "en"
locators = [{ locator = "paras. 2–4 and n. 2", page = 2 }, { locator = "Civil money penalty, p. 11", page = 11 }]

[[references]]
author = "MercadoLibre, Inc."
title = "Form 10-K, year ended 31 December 2018"
url = "https://www.sec.gov/Archives/edgar/data/1099590/000156276219000047/meli-20181231x10k.htm"
lang = "en"
locators = [{ locator = "Note 2, Argentine currency status, and Item 7A" }]

[[references]]
author = "PCAOB"
title = "AS 2401, Consideration of Fraud in a Financial Statement Audit"
url = "https://pcaobus.org/oversight/standards/auditing-standards/details/AS2401"
lang = "en"
locators = [{ locator = "para. .54, Revenue recognition" }]

[[references]]
author = "FASB"
title = "Revenue Recognition Implementation Q&As"
url = "https://storage.fasb.org/Rev_Rec_Implementation_QAs.pdf"
lang = "en"
locators = [{ locator = "ASC 606-10-25-30", page = 134 }]
[[references]]
author = "Under Armour, Inc."
title = "Form 8-K, 28 November 2016"
url = "https://www.sec.gov/Archives/edgar/data/1336917/000133691716000116/november282016form8-k.htm"
lang = "en"
locators = [
  { locator = "Item 8.01 · Class A ticker change" },
]

[[references]]
author = "Apple Inc."
title = "Form 10-Q, Note 2, Revenue"
url = "https://www.sec.gov/Archives/edgar/data/320193/000032019324000006/R9.htm"
lang = "en"
locators = [{ locator = "Total net sales, quarters ended 30 December 2023 and 31 December 2022" }]
+++

# 会计期间

工厂十二月发货，次年一月送达，二月收到货款。这笔销售算在哪一年？

合同约定，客户收到货物时才取得控制权，所以工厂在一月[[revenue-recognition|确认收入]]。一月又属于哪个财年？这就要看工厂的财年在哪一天结束。

## 定义

**一笔销售的三个日期.**

企业把连续的经营活动划分为一个个**会计期间**，按期结账、编制财务报表。一个会计年度也叫一个财年。短于完整会计年度的报告期间称为**中期**，例如一个季度。

假设这家工厂在中国内地，财年在 12 月 31 日结束。这批货售价 12 万元，成本 8 万元。工厂只须交付这批货，交付后便有权收取全部货款，约定付款日为交付后第 30 天。暂不考虑税费和运费。

![12 月 29 日发货，12 月 31 日结束会计年度。次年 1 月 5 日交货时控制权转移，2 月 4 日收到货款。](#fig-1)
*虚线标出会计年度的最后一天。结账时货物仍在途中，客户还没有取得控制权。图中间距不代表天数。*

年末结账时，工厂仍把这批在途货物列在[[balance-sheet|资产负债表]]的[[inventory|存货]]中。

次年 1 月交货时，工厂取得了无条件收款权，账上增加[[accounts-receivable|应收账款]] 12 万元。工厂在 1 月的[[income-statement|利润表]]中确认收入 12 万元，同时将这批存货的 8 万元账面成本结转为[[cost-of-goods-sold|销售成本]]，列入营业成本。

2 月收到货款，工厂结清这笔应收账款，在[[cash-flow-statement|现金流量表]]中列示[[operating-cash-flow|经营活动现金流入]] 12 万元。

## 例子

**同一笔销售，两种财年.**

假设图中的发货日是 2025 年 12 月 29 日，交货日是 2026 年 1 月 5 日。这家工厂按公历年结账，发货和交货分属两个财年，销售收入列入 2026 年年报。

如果卖方换成一家每年 6 月 30 日结账的美国公司，交货条件不变，收入仍在 2026 年 1 月确认。但这家公司的财年从 2025 年 7 月 1 日到 2026 年 6 月 30 日，发货、交付和收款都在同一财年内。

## 性质

**年末提前发货.**

那家按公历年结账的工厂，要是赶在十二月底多发几批货，能增加当年收入吗？按图中的合同，客户到一月才收到货，收入就仍然归到一月。要是双方同意提前交货，客户也确实在十二月收到了货、取得了控制权，这笔收入就归到十二月。

审计师对销售收入做**截止测试**，要核实企业有没有把收入记在正确的期间。比如，十二月的发运单只能证明工厂发了货。要判断客户何时取得控制权，审计师还会抽查结账日前后的销售合同、签收和验收记录。即使结账后锁定了账期，先前记错月份的收入也不会自动更正。

## 关联

**长短不同的第一财季.**

确认了每笔销售的归属，比较两份季报时还得看季度的长短。即使是同一家公司的两个第一财季，周数也可能不同。

Apple（`AAPL`）的财年在 9 月最后一个星期六结束，全年有 52 周或 53 周，多出的一周排在第一财季。2023 财年第一季在 2022 年 12 月就结束了。把它和 2024 财年第一季放在一起比较，净销售额以 M 美元计。

$$
\begin{array}{lrr}
\text{财季截止日}&\text{周数}&\text{净销售额}\\
\hline
2022\text{-}12\text{-}31&14&117{,}154\\
2023\text{-}12\text{-}30&13&119{,}575
\end{array}
$$

2024 财年第一季度少了一周，净销售额仍比上年同期多了约 2.1%。按每周平均销售额算，增幅约为 9.9%。不过，单凭周均数，还原不出上年同期多出的那一周实际卖了多少。

## 补充

### 年末结账后，存货留在哪一期

年末结账后，收入和费用账户从零开始累计新一年的发生额，资产、负债等账户则把期末余额结转到下期。图中尚未交付的货物作为存货结转到次年，直到交货时才结转为销售成本。

### 内地、香港与美国的财年

中国内地《会计法》第十一条规定，会计年度自公历 1 月 1 日起至 12 月 31 日止。香港公司按《公司条例》规定的会计参照期确定财政年度。美国公司的财年可以与公历年不同，实际起止日期可查财报。

### Under Armour 提前交货后要披露什么

2021 年，美国证券交易委员会（SEC）与 Under Armour（A 类股代码 `UAA`）达成和解。据 SEC 的命令，从 2015 年第三季度到 2016 年第四季度，公司连续六个季度提前发货，通常是请客户提前接收原定下季发运的货物，所涉订单约 4.08 亿美元。提前交付可能抬高本季收入，也会减少下季可交付的订单。

SEC 认定，公司没有充分披露这些安排对收入增长的贡献和未来收入面临的不确定性。公司同意支付 900 万美元罚款。SEC 的命令在脚注 2 中明确说明，并未认定这些销售收入的会计处理违反美国公认会计原则。

### 季度总额和周均额的增幅

用 `AAPL` 两份季报的净销售额和周数分别计算。

$$
\begin{aligned}
\text{季度同比}&=\frac{119{,}575}{117{,}154}-1\approx 2.1\%,\\
\text{周均同比}&=\frac{119{,}575/13}{117{,}154/14}-1\approx 9.9\%.
\end{aligned}
$$

要剔除 2023 财年第一季多出的那一周，得从当季净销售额中扣掉那一周的实际销售额。直接用当季总额乘以 $13/14$，相当于假设那一周的销售额恰好等于当季的周均额。

### 两家公司的第一财季

两家公司的第一财季可能覆盖不同月份。若需求在某月突变，可以用月度数据比较相同月份。若只有季度总额，按月平均分摊也和前面按周折算一样，无法还原每个月的实际销售额。

### MercadoLibre 更改记账本位币

月份对齐后，还要看两期是否采用了相同的会计处理。MercadoLibre（`MELI`）自 2018 年 7 月 1 日起，按美国准则将阿根廷视为高度通胀经济体，旗下阿根廷子公司改用美元作记账本位币。此前，将比索报表折算成美元产生的差额计入其他综合收益，不计入当期[[net-income|净利润]]。此后，以比索计价的货币性资产和负债按期末汇率重新计量，由此形成的汇兑损益计入当期损益。

# accounting period

A factory ships goods in December. They arrive in January and the customer pays in February. Which fiscal year includes the sale?

Under the contract the customer takes control on delivery. The factory therefore [[revenue-recognition|recognizes revenue]] in January. To find the sale in an annual report, we also need to know when the factory’s fiscal year ends.

## Definition

**Three dates for one sale.**

An **accounting period** is a period for which an entity closes its books and prepares financial statements. An annual accounting period is a fiscal year. An **interim period**, such as a quarter, is shorter than a full fiscal year.

Suppose the factory is in mainland China and closes its books on December 31. The goods sell for RMB 120,000 and cost RMB 80,000. The factory’s only obligation is to deliver the goods, and payment is due 30 days after delivery. Ignore taxes and freight.

![The factory dispatches the goods on December 29. The year ends on December 31. Control passes on delivery on January 5, and the customer pays on February 4.](#fig-1)
*The dashed line marks year-end. The goods are still in transit and the customer has yet to obtain control. Dates are not to scale.*

The goods in transit remain in [[inventory|inventory]] on the factory’s December 31 [[balance-sheet|balance sheet]].

On delivery in January the factory gains an unconditional right to payment and records RMB 120,000 in [[accounts-receivable|accounts receivable]]. Its January [[income-statement|income statement]] shows revenue of RMB 120,000 and the RMB 80,000 transferred from inventory to [[cost-of-goods-sold|cost of goods sold]].

In February the customer pays. The factory clears the receivable and reports an [[operating-cash-flow|operating cash inflow]] of RMB 120,000 in the [[cash-flow-statement|statement of cash flows]].

## Examples

**One sale, two fiscal calendars.**

Suppose the factory ships the goods on December 29, 2025, and delivers them on January 5, 2026. The factory uses the calendar year, so dispatch and delivery fall in different fiscal years. The revenue appears in the 2026 annual report.

A US seller with a June 30 year-end and the same delivery terms would also recognize revenue in January 2026. Its fiscal year runs from July 1, 2025, through June 30, 2026. Dispatch, delivery and collection all fall in that one year.

## Properties

**Early shipments at year-end.**

Could the factory with the December year-end boost annual sales by shipping more goods in late December? Under the terms in the diagram, goods that arrive in January still count toward January revenue. If the parties agree to earlier delivery and the customer actually takes control in December, the sale belongs in December.

Auditors test **cutoff** to check whether the company recorded sales in the right period. A December shipping document establishes when the goods left the factory. For sales around year-end, auditors can examine the contract and evidence of receipt and acceptance to determine when control passed. Locking the ledger after closing leaves any existing cutoff errors in place.

## Connections

**First quarters of unequal length.**

Even when a company records every sale in the right period, comparing quarterly sales can be tricky. Its first quarter may last longer one year than the next.

Apple (`AAPL`) ends its 52- or 53-week fiscal year on the last Saturday in September. It adds the extra week to the first quarter. The first quarter of fiscal 2023 ended in December 2022. Here is how that quarter compares with the first quarter of fiscal 2024, with net sales in millions of US dollars.

$$
\begin{array}{lrr}
\text{Q1 ended}&\text{Weeks}&\text{Net sales}\\
\hline
\text{31 Dec 2022}&14&117{,}154\\
\text{30 Dec 2023}&13&119{,}575
\end{array}
$$

The first quarter of fiscal 2024 was one week shorter, yet net sales rose about 2.1% year over year. Average weekly sales rose about 9.9%. The weekly average makes it easier to compare the pace of sales, but it cannot tell us how much Apple actually sold in the extra week.

## Supplements

### What happens to inventory at year-end?

After closing, revenue and expense accounts start the new year at zero. Asset and liability balances carry forward. The factory carries the goods in transit into the new year as inventory and transfers their cost to cost of goods sold upon delivery.

### Fiscal years in mainland China, Hong Kong and the US

Article 11 of mainland China’s Accounting Law sets the accounting year from January 1 to December 31. In Hong Kong the Companies Ordinance ties a company’s financial year to its accounting reference period. US companies may use a fiscal year that differs from the calendar year. Check the dates in the financial statements.

### What Under Armour failed to disclose

In a 2021 settlement with Under Armour (Class A shares, `UAA`), the US Securities and Exchange Commission (SEC) described how the company brought forward approximately USD 408 million of orders. It did this for six consecutive quarters from Q3 2015 through Q4 2016, typically by asking customers to accept shipments originally scheduled for the following quarter. These early deliveries can raise current revenue while leaving fewer orders to fill in the following quarter.

The SEC found that the company failed to disclose adequately how this practice affected growth and created uncertainty about future revenues. The company agreed to pay a USD 9 million penalty. Footnote 2 of the order expressly states that the SEC made no finding that revenue on these sales had been recorded contrary to US GAAP.

### Growth in total and average weekly sales

For `AAPL`, the two year-over-year growth rates are

$$
\begin{aligned}
g_{\text{total}}&=\frac{119{,}575}{117{,}154}-1\approx 2.1\%,\\
g_{\text{weekly avg.}}&=\frac{119{,}575/13}{117{,}154/14}-1\approx 9.9\%.
\end{aligned}
$$

To find actual sales for the other thirteen weeks of the first quarter of fiscal 2023, we would need sales for the week left out. Taking $13/14$ of the earlier total assumes sales that week matched the quarterly average per week.

### Comparing two companies’ first quarters

Two companies’ first quarters may cover different months. If demand shifts sharply in one month, monthly data can help align the periods. Prorating quarterly figures by month has the same limitations as prorating by week.

### MercadoLibre’s change of functional currency

Even when the dates match, a change in accounting can affect the comparison. On July 1, 2018, MercadoLibre (`MELI`) began applying US highly inflationary accounting to its Argentine operations. Those subsidiaries changed their functional currency from Argentine pesos to US dollars. Previously, adjustments from translating the peso financial statements into dollars went to other comprehensive income and did not affect [[net-income|net income]]. After the change, remeasuring peso monetary assets and liabilities at the closing rate gave rise to foreign exchange gains and losses in earnings.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[every node/.style={font=\small,align=center},line cap=round]
  \fill[orange!8] (-1.10,-0.50) rectangle (1.40,1.66);
  \fill[teal!6] (1.40,-0.50) rectangle (7.10,1.66);
  \draw[thick,->,>=stealth] (-0.86,0.30) -- (6.92,0.30);
  \draw[dashed,brown] (1.40,-0.50) -- (1.40,1.66);
  \node[above,anchor=west,text=brown!80!black] at (1.46,1.33) {12 月 31 日结账};
  \fill[orange!60!black] (0,0.3) circle (2pt);
  \fill[teal!70!black] (3,0.3) circle (2pt);
  \fill[teal!70!black] (6,0.3) circle (2pt);
  \node at (0,0.77) {12 月 29 日};
  \node at (3,0.77) {1 月 5 日};
  \node at (6,0.77) {2 月 4 日};
  \node at (0,-0.11) {发货};
  \node at (3,-0.11) {交付，转移控制权};
  \node at (6,-0.11) {收款};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[every node/.style={font=\small,align=center},line cap=round]
  \fill[orange!8] (-1.10,-0.50) rectangle (1.40,1.66);
  \fill[teal!6] (1.40,-0.50) rectangle (7.10,1.66);
  \draw[thick,->,>=stealth] (-0.86,0.30) -- (6.92,0.30);
  \draw[dashed,brown] (1.40,-0.50) -- (1.40,1.66);
  \node[above,anchor=west,text=brown!80!black] at (1.46,1.33) {31 Dec year-end};
  \fill[orange!60!black] (0,0.3) circle (2pt);
  \fill[teal!70!black] (3,0.3) circle (2pt);
  \fill[teal!70!black] (6,0.3) circle (2pt);
  \node at (0,0.77) {29 Dec};
  \node at (3,0.77) {5 Jan};
  \node at (6,0.77) {4 Feb};
  \node at (0,-0.11) {Dispatch};
  \node at (3,-0.11) {Control passes};
  \node at (6,-0.11) {Collection};
\end{tikzpicture}
```
