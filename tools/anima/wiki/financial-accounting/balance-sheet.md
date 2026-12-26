+++
order = 25
catalog_order = 584
related = ["income-statement", "cash-flow-statement", "double-entry-bookkeeping", "three-statement-linkage", "working-capital"]
aliases = ["财务状况表", "Statement of financial position"]
passages = [
  { url = "/zh/notebook/three-financial-statements/#nb-e01-three-statements", order = 303 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/three-financial-statements/"
zh = "NB-E01 · 三张财报与经营活动"
en = "NB-E01 · Three Statements and Operations"

[[references]]
author = "财政部"
title = "企业会计准则——基本准则（2014 年修订）"
url = "https://gs.mof.gov.cn/zhengcefagui/201407/t20140730_1119940.htm"
lang = "zh"
locators = [{ locator = "第二十、二十三、二十六、四十五条" }]

[[references]]
author = "财政部"
title = "企业会计准则第 37 号——金融工具列报"
url = "https://kjs.mof.gov.cn/zhengcefabu/201705/P020170515341845764026.pdf"
lang = "zh"
locators = [{ locator = "第二十六、二十七条，库存股", page = 12 }]

[[references]]
author = "Aswath Damodaran"
title = "Financial Measures and Ratios"
url = "https://pages.stern.nyu.edu/adamodar/New_Home_Page/definitions.html"
lang = "en"
locators = [{ locator = "Book Value of Invested Capital" }]

[[references]]
author = "财政部"
title = "企业会计准则第 30 号——财务报表列报（2014 年修订）"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46218.htm"
lang = "zh"
locators = [{ locator = "第十六至二十二条，结合准则解释第 17 号" }]

[[references]]
author = "财政部"
title = "企业会计准则解释第 17 号"
url = "https://kjs.mof.gov.cn/zhengcefabu/202311/P020231109301950429806.pdf"
lang = "zh"
locators = [{ locator = "第一项，流动负债与非流动负债的划分，自 2024 年起施行", page = 1 }]

[[references]]
author = "财政部"
title = "企业会计准则第 30 号——财务报表列报（2026 年修订）"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/202608/t20260806_3995008.htm"
lang = "zh"
locators = [{ locator = "第十六至二十二条，流动性划分、契约条件" }]

[[references]]
author = "财政部"
title = "关于印发《企业会计准则第 30 号——财务报表列报》的通知"
url = "https://kjs.mof.gov.cn/zhengcefabu/202608/t20260805_3994927.htm"
lang = "zh"
locators = [{ locator = "财会〔2026〕11 号，第一项，施行时间" }]

[[references]]
author = "财政部"
title = "企业会计准则第 4 号——固定资产"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46213.htm"
lang = "zh"
locators = [{ locator = "第二十三条，固定资产账面价值" }]

[[references]]
author = "财政部"
title = "企业会计准则第 22 号——金融工具确认和计量"
url = "https://kjs.mof.gov.cn/zhengcefabu/201704/P020170406398225042083.pdf"
lang = "zh"
locators = [{ locator = "第十七至二十条，金融资产的分类", page = 9 }]

[[references]]
author = "IFRS Foundation"
title = "IAS 38 Intangible Assets"
url = "https://www.ifrs.org/issued-standards/list-of-standards/ias-38-intangible-assets/"
lang = "en"
locators = [{ locator = "About the standard, internally generated intangible assets. See paragraphs 54, 57, 63 and 65." }]
+++

# 资产负债表

一家工厂在年末用银行存款偿还了一笔借款本金。假如在还款前后各编一张**资产负债表**，就会看到现金和借款减少了相同的金额。工厂的资产总额下降了，股东享有的账面净资产却没有变。

## 定义

**资产负债表**（balance sheet），也称**财务状况表**（statement of financial position），列示企业在某一特定日期确认的资产、负债和所有者权益。

按中国企业会计准则，资产是过去的交易或事项形成、由企业拥有或控制、预期能带来经济利益的资源。负债是过去的交易或事项形成、预期将导致经济利益流出企业的现时义务。资产扣除负债后的剩余权益归所有者。

记同一报表日的资产总额为 $A$，负债总额为 $L$，所有者权益为 $E$。三者满足[[double-entry-bookkeeping|会计恒等式]]

$$
A=L+E.
$$

股本、留存收益等都计入所有者权益。公司回购后仍持有的本公司股份列作库存股，抵减所有者权益。

## 例子

**工厂的资产负债表.** 图左是工厂还款前的简表。左栏列着工厂持有的现金、尚未收回的货款、存货和固定资产。右栏先列欠供应商的货款和欠银行的借款，再列股东权益。

**从报表到投入资本.** 要算工厂的经营占用了多少资金，就要区分供应商给的账期和银行提供的贷款。假设应付账款不计息，全部现金都可用于还债，工厂也没有其他资产和负债。和现购相比，赊购让工厂少垫一笔货款。所以计算[[working-capital|经营净营运资本]]时，要从应收账款和存货中扣除应付账款。图右从资金用途和资金来源两方面核算[[invested-capital|投入资本]]。

![单位为 M 美元。资产包括现金 150、应收账款 120、存货 130、固定资产净额 600。应付账款 180、借款 320、权益 500。经营净营运资本 70 加固定资产净额 600，与净负债 170 加权益 500 相等，投入资本为 670。](#fig-1)
*色块的高度与账面金额成正比，单位为 M 美元。灰色两项分别是可用于偿债的现金和供应商提供的无息信用。*

假设工厂用 50 M 美元现金还本，忽略利息和手续费。还款后，资产总额降至 950 M 美元，权益仍为 500 M 美元。再用还款前后的借款和现金计算[[net-debt|净负债]]，单位为 M 美元。

$$
\begin{aligned}
\text{还款前}&\quad 320-150=170,\\
\text{还款后}&\quad 270-100=170.
\end{aligned}
$$

这笔还款不影响净负债。不过，能用来还债的现金有多少，会影响净负债和投入资本的计算结果。假如还款前的 150 M 美元现金中有 30 M 美元必须留作日常周转，可用于偿债的现金就只有 120 M 美元。按这个假设，净负债为 200 M 美元，投入资本为 700 M 美元。

## 性质

**流动与非流动.** 按中国企业会计准则，工厂在正常营业周期内出售的存货，即使预计要过一年多才能卖出，也属于流动资产。借款则要看合同。假设一笔借款三个月后到期，工厂在年末没有将清偿推迟至一年以后的实质性权利。即使次年一月谈妥了展期，年末这笔借款仍列为流动负债。

**账面价值.** 图中的固定资产按成本扣除累计折旧和累计减值准备后的金额列示。工厂如果还持有债券，则要看管理这笔投资的业务模式和债券约定的现金流量，才能判断该按摊余成本还是公允价值计量。

**无形资产的确认.** 工厂多年经营形成的品牌可能影响售价。按国际会计准则第 38 号（`IAS 38`），企业不能把内部形成的品牌确认为无形资产。对于自行研发的技术，研究支出在发生时计入费用，开发支出从满足全部确认条件之日起[[capitalization-expensing|资本化]]。计量基础各有不同，有些资源又没有入账，股权的市场价值因而可能与账面净资产相差很大。

## 关联

如果工厂在季末还款，下一季初又借回同一笔钱，季末余额就看不出平时用了多少贷款。要估计平时的借款规模，可以比较各月余额，结合利率和[[income-statement|利润表]]中的利息费用核对。要查这一年实际借了多少、还了多少，则应看[[cash-flow-statement|现金流量表]]和借款附注。

## 补充

### 中国内地的借款分类与准则施行日期

判断展期权是否存在，要看企业应当在哪一天满足合同条件。例如，银行次年二月才检查企业在年末的负债率，这项条件已经影响年末分类。如果银行要求的是次年六月末才要达到的负债率，就不影响上年末的分类。依据见《企业会计准则解释第 17 号》第一项和修订后《企业会计准则第 30 号——财务报表列报》第 22 条。

财政部于 2026 年修订第 30 号准则，允许提前执行。境内外同时上市的企业，以及在境外上市并采用国际财务报告会计准则或企业会计准则编报的企业，自 2027 年 1 月 1 日起执行。其他境内上市企业自 2029 年 1 月 1 日起执行。采用企业会计准则的非上市企业自 2030 年 1 月 1 日起执行。

# balance sheet

A manufacturer repays part of a bank loan at year-end. Compare the **balance sheets** just before and just after the principal payment. Cash and borrowings have fallen by the same amount. Total assets have fallen, but the book value of shareholders' equity is unchanged.

## Definition

A **balance sheet**, also called a **statement of financial position**, reports an entity's recognized assets, liabilities and equity at a particular date.

Under China's Accounting Standards for Business Enterprises, assets are resources arising from past events that the entity owns or controls and expects to bring it economic benefits. Liabilities are present obligations arising from past events that are expected to result in outflows of economic benefits. Equity is the residual interest in the assets after deducting liabilities.

For total assets $A$, liabilities $L$ and equity $E$ at the same date, the [[double-entry-bookkeeping|accounting equation]] is

$$
A=L+E.
$$

Equity includes share capital and retained earnings. Shares repurchased and held in treasury reduce equity.

## Examples

**A manufacturer's balance sheet.** The left panel shows a simplified balance sheet before the repayment. The first column lists cash, trade accounts receivable (A/R), inventory and the carrying amount of property, plant and equipment (PP&E). The next column shows amounts owed to suppliers and the bank, followed by shareholders' equity.

**From the balance sheet to invested capital.** To measure the funding tied up in operations, distinguish supplier credit from bank financing. Assume suppliers charge no interest, all cash is available to repay debt and there are no other assets or liabilities. Buying on credit reduces the amount the manufacturer has to advance. We therefore deduct trade payables from the sum of receivables and inventory when calculating [[working-capital|operating working capital]]. The right panel reconciles the funds tied up in operations with the financing provided by lenders and shareholders to arrive at [[invested-capital|invested capital]].

![In USD millions, cash of 150, receivables of 120, inventory of 130 and net PP&E of 600 are financed by trade payables of 180, debt of 320 and equity of 500. Operating working capital of 70 plus net PP&E of 600 equals net debt of 170 plus equity of 500. Both give invested capital of 670.](#fig-1)
*Block heights are proportional to carrying amounts in USD millions. The gray blocks represent cash available for debt repayment and interest-free supplier credit.*

Suppose the company repays USD 50 million of principal. Ignore interest and fees. Total assets fall to USD 950 million, and equity remains at USD 500 million. Compare [[net-debt|net debt]] before and after the repayment, in USD millions.

$$
\begin{aligned}
\text{Before}&\quad 320-150=170,\\
\text{After}&\quad 270-100=170.
\end{aligned}
$$

The payment itself leaves net debt unchanged. The amount of cash available for repayment, however, affects both net debt and invested capital. Suppose that before the payment the business needs to keep USD 30 million of its USD 150 million in cash for operations. Only USD 120 million is available to repay debt. On that basis, net debt is USD 200 million and invested capital is USD 700 million.

## Properties

**Current and noncurrent items.** Under Chinese Accounting Standards for Business Enterprises, inventory expected to sell within the normal operating cycle is current even if the sale is more than a year away. For borrowings, examine the contract. Suppose a loan matures in three months and the company has no substantive right at year-end to defer settlement for more than twelve months after the reporting date. An extension negotiated in January does not change the loan's classification as current at year-end.

**Carrying amounts.** PP&E in the illustration is carried at cost less accumulated depreciation and impairment. For a bond investment, the choice between amortized cost and fair value generally depends on the business model for managing the asset and the characteristics of its contractual cash flows.

**Recognition of intangible assets.** A brand built up over many years may affect the prices the manufacturer can charge. Under `IAS 38` (Intangible Assets), an internally generated brand is not recognized as an intangible asset. Research expenditure is expensed as incurred. Development costs are [[capitalization-expensing|capitalized]] from the date all recognition criteria are met. These differences in recognition and measurement help explain why the market value of equity can differ from its book value.

## Connections

If the company repays a loan just before quarter-end and draws it down again early in the next quarter, the closing balance may understate typical borrowing. Compare monthly balances with interest rates and interest expense in the [[income-statement|income statement]] to assess typical borrowing. For actual proceeds and repayments during the year, consult the [[cash-flow-statement|statement of cash flows]] and the debt notes.

## Supplements

### Loan classification and effective dates in mainland China

What matters is when the borrower must comply with a covenant. A lender might test a year-end leverage ratio in February. That covenant still matters for year-end classification. A test based only on the borrower's financial position at the end of the following June does not affect the previous year-end classification. See Interpretation No. 17, Part I, and Article 22 of revised Chinese Accounting Standard for Business Enterprises No. 30.

Early adoption of the 2026 revision of Standard No. 30 is permitted. Companies listed both domestically and overseas, and those listed overseas that report under IFRS Accounting Standards or Chinese Accounting Standards for Business Enterprises, apply it from January 1, 2027. Other domestically listed companies apply it from January 1, 2029. Unlisted companies using Chinese Accounting Standards for Business Enterprises apply it from January 1, 2030.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[>=Stealth,every node/.style={font=\small,align=center,inner sep=1pt},box/.style={line width=.55pt,draw=teal!65!black}]
\definecolor{sea}{HTML}{176455}
\definecolor{rust}{HTML}{92351D}
\node[font=\small\bfseries] at (2.17,7.42) {资产负债表 $1{,}000$};
\draw[box,draw=black!55,fill=black!6] (0,5.95) rectangle (2.1,7) node[midway]{现金 $150$};
\draw[box,fill=teal!7] (0,5.11) rectangle (2.1,5.95) node[midway]{应收账款 $120$};
\draw[box,fill=teal!10] (0,4.2) rectangle (2.1,5.11) node[midway]{存货 $130$};
\draw[box,fill=teal!18] (0,0) rectangle (2.1,4.2) node[midway]{固定资产净额\\[3pt]$600$};
\draw[box,draw=black!55,fill=black!6] (2.24,5.74) rectangle (4.34,7) node[midway]{应付账款\\[2pt]$180$};
\draw[box,draw=rust,fill=orange!12] (2.24,3.5) rectangle (4.34,5.74) node[midway]{银行借款\\[3pt]$320$};
\draw[box,fill=teal!5] (2.24,0) rectangle (4.34,3.5) node[midway]{权益\\[3pt]$500$};
\draw[->,sea,line width=.95pt] (4.46,2.4)--node[above=3pt,font=\scriptsize]{重排} (5.72,2.4);
\node[font=\small\bfseries] at (8.01,5.08) {投入资本 $670$};
\node[sea] at (8.01,6.6) {经营净营运资本\\[2pt]$120+130-180=70$};
\node[rust] at (8.01,5.73) {净负债 $320-150=170$};
\draw[box,fill=teal!9] (5.84,4.2) rectangle (7.94,4.69) node[midway]{$70$};
\draw[box,fill=teal!18] (5.84,0) rectangle (7.94,4.2) node[midway]{固定资产净额\\[3pt]$600$};
\draw[box,draw=rust,fill=orange!12] (8.08,3.5) rectangle (10.18,4.69) node[midway]{净负债\\[2pt]$170$};
\draw[box,fill=teal!5] (8.08,0) rectangle (10.18,3.5) node[midway]{权益\\[3pt]$500$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[>=Stealth,every node/.style={font=\small,align=center,inner sep=1pt},box/.style={line width=.55pt,draw=teal!65!black}]
\definecolor{sea}{HTML}{176455}
\definecolor{rust}{HTML}{92351D}
\node[font=\small\bfseries] at (2.17,7.42) {Balance sheet $1{,}000$};
\draw[box,draw=black!55,fill=black!6] (0,5.95) rectangle (2.1,7) node[midway]{Cash $150$};
\draw[box,fill=teal!7] (0,5.11) rectangle (2.1,5.95) node[midway]{A/R $120$};
\draw[box,fill=teal!10] (0,4.2) rectangle (2.1,5.11) node[midway]{Inventory\\[-2pt]$130$};
\draw[box,fill=teal!18] (0,0) rectangle (2.1,4.2) node[midway]{Net PP\&E\\[3pt]$600$};
\draw[box,draw=black!55,fill=black!6] (2.24,5.74) rectangle (4.34,7) node[midway]{Payables\\[2pt]$180$};
\draw[box,draw=rust,fill=orange!12] (2.24,3.5) rectangle (4.34,5.74) node[midway]{Bank debt\\[3pt]$320$};
\draw[box,fill=teal!5] (2.24,0) rectangle (4.34,3.5) node[midway]{Equity\\[3pt]$500$};
\draw[->,sea,line width=.95pt] (4.46,2.4)--node[above=3pt,font=\scriptsize]{Regroup} (5.72,2.4);
\node[font=\small\bfseries] at (8.01,5.08) {Invested capital $670$};
\node[sea] at (8.01,6.6) {Operating working capital\\[2pt]$120+130-180=70$};
\node[rust] at (8.01,5.73) {Net debt $320-150=170$};
\draw[box,fill=teal!9] (5.84,4.2) rectangle (7.94,4.69) node[midway]{$70$};
\draw[box,fill=teal!18] (5.84,0) rectangle (7.94,4.2) node[midway]{Net PP\&E\\[3pt]$600$};
\draw[box,draw=rust,fill=orange!12] (8.08,3.5) rectangle (10.18,4.69) node[midway]{Net debt\\[2pt]$170$};
\draw[box,fill=teal!5] (8.08,0) rectangle (10.18,3.5) node[midway]{Equity\\[3pt]$500$};
\end{tikzpicture}
```
