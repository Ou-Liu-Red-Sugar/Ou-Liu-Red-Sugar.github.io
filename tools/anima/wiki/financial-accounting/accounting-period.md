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
locators = [{ locator = "paras. 3–4, n. 2 and p. 11", page = 2 }]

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
+++

# 会计期间

工厂十二月发货，次年一月送达，二月收到货款。这笔销售算在哪一年？

按合同，客户收到货物时才取得控制权。工厂在交付时确认收入，所以收入记在一月。至于这笔收入归哪个财年，还得看工厂按什么日期划分**会计期间**。

## 定义

**会计期间**是企业分期结账、编制财务报表所涵盖的一段时间。一个会计年度也叫一个财年，短于完整会计年度的报告期间称为**中期**。

## 例子

**跨年交货.** 假设这家工厂在中国内地，货物售价 12 万元，成本 8 万元。工厂只须交付这批货，交付后便有权收取全部货款，约定付款日为交付后第 30 天。暂不考虑税费和运费。

![12 月 29 日发货，12 月 31 日结束会计年度。次年 1 月 5 日交货时控制权转移，2 月 4 日收到货款。](#fig-1)
*虚线标出会计年度的最后一天。结账时货物仍在途中，客户还没有取得控制权。图中间距不代表天数。*

12 月 31 日，工厂的[[balance-sheet|资产负债表]]上仍有这批成本为 8 万元的存货。到了 1 月，工厂在[[income-statement|利润表]]中确认收入 12 万元、结转营业成本 8 万元，账上同时增加应收账款 12 万元。2 月收回货款，应收账款结清，现金流量表列示经营活动现金流入 12 万元。

换成一家在 6 月末结束财年的美国卖方，按同样的交付条件，收入仍在一月确认，发货、交付和收款却都落在同一财年。

**长短不同的第一财季.** Apple（`AAPL`）的财年在 9 月最后一个星期六结束，全年有 52 周或 53 周。多出的一周排在第一财季。`AAPL` 的季报列出了 2023 和 2024 两个财年第一季度的净销售额，单位为 M 美元。

$$
\begin{array}{lrr}
\text{财季截止日}&\text{周数}&\text{净销售额}\\
\hline
2022\text{-}12\text{-}31&14&117{,}154\\
2023\text{-}12\text{-}30&13&119{,}575
\end{array}
$$

2024 财年第一季度少了一周，净销售额却高于上年同期。按季度总额和按周均额算，增幅分别为

$$
\begin{aligned}
\text{季度同比}&=\frac{119{,}575}{117{,}154}-1\approx 2.1\%,\\
\text{周均同比}&=\frac{119{,}575/13}{117{,}154/14}-1\approx 9.9\%.
\end{aligned}
$$

计算周均增速不要求每周卖得一样多。若要估计上年剔除多出的一周后还剩多少销售额，直接用上年总额乘以 $13/14$ 就多了一项假设，即那一周的销售额恰好等于当季周均额。

**提前发货.** 从 2015 年第三季度到 2016 年第四季度，Under Armour（`UAA`）连续六个季度请客户提前接收原订下季发运的货物，所涉订单约 4.08 亿美元。把下季的订单提前到本季交付，既可能抬高本季收入，也会减少下季可交付的订单。

美国证券交易委员会（SEC）认定，公司没有充分披露这些安排对收入增长的贡献和未来收入面临的不确定性。2021 年公司同意支付 900 万美元罚款达成和解。SEC 的命令在脚注 2 中明确说明，并未认定这些销售收入的会计处理违反美国公认会计原则。

## 性质

**财年与结账.** 中国内地《会计法》第十一条规定会计年度自公历 1 月 1 日起至 12 月 31 日止。香港公司按《公司条例》规定的会计参照期确定财政年度。美国公司可以采用不同于公历年的财年，`AAPL` 就是一例。

年末结账后，收入和费用账户从零开始累计新一年的发生额，资产、负债等账户则把期末余额结转到下期。第一例中，存货就这样从上年末留到次年交货时。

**跨期比较.** 两家公司的第一财季可能覆盖不同月份。若需求在某月突变，可以用月度数据比较相同月份。只有季度总数时，按月份分摊和 `AAPL` 例中按周数折算有同样的局限。

即使起止月份相同，汇率变化也可能在两期报表中体现得不同。MercadoLibre（`MELI`）自 2018 年 7 月 1 日起，按美国准则将阿根廷视为高度通胀经济体，旗下阿根廷子公司改用美元作记账本位币。此前，比索报表折算成美元产生的折算差额计入其他综合收益。此后，以比索计价的货币性资产和负债按期末汇率重新计量，由此形成的汇兑损益计入当期损益。

## 关联

要查[[revenue-recognition|收入确认]]有没有跨期，审计师可以抽取结账日前后的销售，核对合同、发运单、签收和验收记录。像第一例那样约定交付时转移控制权，十二月的发运单只能证明货已发出。一月的交货记录才支持在一月确认收入。即使系统在十二月结账后锁定了账期，也无法排除结账前已经记错期间的可能。

# accounting period

A factory ships goods in December. They arrive in January and the customer pays in February. Which fiscal year includes the sale?

Under this contract the customer gains control on delivery. The factory therefore recognizes revenue in January. To assign that January sale to a fiscal year, we also need to know when the factory's **accounting period** ends.

## Definition

An **accounting period** is the interval covered by a set of accounts and financial statements. An annual accounting period is a fiscal year. An **interim period** is a reporting period shorter than a full fiscal year.

## Examples

**Delivery across year-end.** Suppose the factory is in mainland China. The goods sell for RMB 120,000 and cost RMB 80,000. Delivery is the factory's only performance obligation. It gives the factory an unconditional right to payment, due 30 days later. Ignore taxes and freight.

![The factory dispatches the goods on December 29. The year ends on December 31. Control passes on delivery on January 5, and the customer pays on February 4.](#fig-1)
*The dashed line marks year-end. The goods are still in transit and the customer has yet to obtain control. Dates are not to scale.*

The December 31 [[balance-sheet|balance sheet]] still includes RMB 80,000 of inventory. The January [[income-statement|income statement]] shows revenue of RMB 120,000 and cost of sales of RMB 80,000. The factory also records a receivable of RMB 120,000. Collection in February clears the receivable and produces an operating cash inflow of RMB 120,000.

For a US seller with a June year-end and the same delivery terms, dispatch, delivery and collection would all fall in one fiscal year. The revenue would still belong to January.

**Quarters of unequal length.** Apple (`AAPL`) ends its 52- or 53-week fiscal year on the last Saturday in September. It adds the extra week to the first quarter. The fiscal 2024 Form 10-Q compares the first quarters of fiscal 2023 and 2024. Net sales are in millions of US dollars.

$$
\begin{array}{lrr}
\text{Q1 ended}&\text{Weeks}&\text{Net sales}\\
\hline
\text{31 Dec 2022}&14&117{,}154\\
\text{30 Dec 2023}&13&119{,}575
\end{array}
$$

The first quarter of fiscal 2024 was a week shorter yet brought in more revenue. The year-over-year growth rates for total and average weekly net sales are

$$
\begin{aligned}
g_{\text{total}}&=\frac{119{,}575}{117{,}154}-1\approx 2.1\%,\\
g_{\text{weekly avg.}}&=\frac{119{,}575/13}{117{,}154/14}-1\approx 9.9\%.
\end{aligned}
$$

The weekly averages follow directly from the totals. To find actual sales for thirteen weeks of the earlier quarter, we would need sales for the week left out. Taking $13/14$ of the earlier total assumes sales that week matched the quarterly average per week.

**Early shipments.** For six consecutive quarters from Q3 2015 through Q4 2016, Under Armour (`UAA`) asked customers to take early delivery of orders totaling approximately USD 408 million. Bringing next quarter's orders forward can lift current revenue while leaving fewer orders to fill next quarter.

The US Securities and Exchange Commission (SEC) found that the company failed to disclose adequately how this practice affected growth and created uncertainty about future revenues. The company agreed in 2021 to pay a USD 9 million penalty to settle the case. Footnote 2 of the order expressly states that the SEC made no finding that revenue on these sales had been recorded contrary to US GAAP.

## Properties

**Year-end and closing entries.** Article 11 of mainland China's Accounting Law sets the accounting year from January 1 to December 31. In Hong Kong the Companies Ordinance ties a company's financial year to its accounting reference period. US companies such as `AAPL` can use a fiscal year that differs from the calendar year.

After closing, revenue and expense accounts start the new year at zero. Asset and liability balances carry forward. This is how the first example's inventory remains on the books from December until delivery in January.

**Comparability.** Two companies' first quarters may cover different months. If demand shifts sharply in one month, monthly data can help align the periods. Prorating quarterly figures by month has the same limitations as prorating by week.

Even with matching dates, currency movements may affect different parts of the statements. On July 1, 2018, MercadoLibre (`MELI`) began applying US highly inflationary accounting to its Argentine operations. Those subsidiaries changed their functional currency from Argentine pesos to US dollars. Previously, adjustments from translating the peso financial statements into dollars went to other comprehensive income. After the change, remeasuring peso monetary assets and liabilities at the closing rate gave rise to foreign exchange gains and losses in earnings.

## Connections

To test the cutoff for [[revenue-recognition|revenue recognition]], auditors can sample sales on either side of year-end and examine contracts, shipping documents and evidence of delivery and acceptance. Under the delivery terms in the first example, a December shipping document establishes dispatch. Evidence of the January delivery supports January recognition. Locking the December ledger after closing cannot rule out a cutoff error made before the lock.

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
