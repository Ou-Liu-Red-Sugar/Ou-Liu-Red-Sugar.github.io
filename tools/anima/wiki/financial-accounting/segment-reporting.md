+++
order = 51
catalog_order = 610
related = ["consolidated-statements", "operating-leverage", "intercompany-eliminations", "customer-concentration", "stock-based-compensation", "discounted-cash-flow"]
aliases = ["分部信息披露"]
keywords = ["经营分部", "报告分部", "operating segment", "reportable segment", "CODM", "主要经营决策者", "首席经营决策者", "分部损益", "Amazon Web Services", "AWS"]
passages = [
  { url = "/zh/notebook/segments-shared-costs-consolidation/#nb-e04-segment-scope", order = 279 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/segments-shared-costs-consolidation/"
zh = "NB-E04 · 分部、共同成本与合并"
en = "NB-E04 · Segments, Shared Costs and Consolidation"

[[references]]
author = "Amazon.com, Inc."
title = "Form 10-Q, quarter ended March 31, 2015"
url = "https://www.sec.gov/Archives/edgar/data/1018724/000101872415000038/amzn-20150331x10q.htm"
lang = "en"
locators = [{ locator = "Note 8, Segment Information — Q1 2015 operating income and unallocated expenses" }]

[[references]]
author = "Amazon.com, Inc."
title = "Form 10-Q, quarter ended March 31, 2016"
url = "https://www.sec.gov/Archives/edgar/data/1018724/000101872416000227/amzn-20160331x10q.htm"
lang = "en"
locators = [{ locator = "Note 7, Segment Information — Q1 2015 comparative amounts and allocation of stock-based compensation and other" }]

[[references]]
author = "KPMG LLP"
title = "Handbook: Segment reporting (post-ASU 2023-07)"
url = "https://kpmg.com/kpmg-us/content/dam/kpmg/frv/pdf/2025/us-dpp-segment-reporting-handbook-post-asu-frv.pdf"
lang = "en"
locators = [{ locator = "ASC 280-10-50-5, chief operating decision maker", page = 26 }, { locator = "ASC 280-10-50-1, operating segments", page = 36 }, { locator = "ASC 280-10-50-10 and 50-12, quantitative thresholds", page = 75 }, { locator = "Q5.2.20, amounts used for the tests", page = 77 }, { locator = "Q5.2.80, consistent profit or loss measure", page = 81 }, { locator = "5.2.40, assets reported to the CODM", page = 84 }, { locator = "ASC 280-10-50-14, external revenue", page = 88 }, { locator = "ASC 280-10-50-30, reconciliations", page = 136 }]

[[references]]
author = "FASB"
title = "ASU 2023-07, Segment Reporting (Topic 280): Improvements to Reportable Segment Disclosures"
url = "https://storage.fasb.org/ASU%202023-07.pdf"
lang = "en"
locators = [{ locator = "Significant segment expenses", page = 6 }, { locator = "Single reportable segment and scope", page = 7 }, { locator = "Effective dates", page = 8 }, { locator = "ASC 280-10-50-26A, significant expenses", page = 12 }]

[[references]]
author = "财政部"
title = "企业会计准则第 35 号——分部报告"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46246.htm"
lang = "zh"
locators = [{ locator = "第八条、第十条、第十六条、第十九条，与解释第 3 号第八项合读" }]

[[references]]
author = "财政部"
title = "企业会计准则解释第 3 号（财会〔2009〕8 号）"
url = "https://kjs.mof.gov.cn/zhengcefabu/200906/t20090625_172281.htm"
lang = "zh"
locators = [{ locator = "附件第八项，经营分部、报告分部与应披露的信息" }]

[[references]]
author = "HKICPA"
title = "HKFRS 8 Operating Segments"
url = "https://www.hkicpa.org.hk/ebook/HKSA_Members_Handbook_Master/volumeII/hkfrs8.pdf"
lang = "en"
locators = [{ locator = "2–5, scope and operating segments", page = 8 }, { locator = "7, chief operating decision maker", page = 9 }, { locator = "12–16, aggregation and reportable segments", page = 10 }, { locator = "25–26, measurement", page = 13 }, { locator = "28, reconciliations", page = 14 }, { locator = "34, major customers", page = 15 }, { locator = "35, effective date", page = 16 }]

[[references]]
author = "IFRS Foundation"
title = "IFRS 8 Operating Segments"
url = "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-8-operating-segments/"
lang = "en"
locators = [{ locator = "Scope and standard history" }]

[[references]]
author = "UK Endorsement Board"
title = "IFRS 8 Operating Segments (UK-adopted text, 2026)"
url = "https://www.endorsement-board.uk/documents/2156/IFRS_8_-_Operating_Segments.pdf"
lang = "en"
locators = [{ locator = "2–4, scope", page = 4 }, { locator = "5–7, operating segments", page = 5 }, { locator = "11–12, aggregation", page = 6 }, { locator = "13–16, quantitative thresholds and coverage", page = 7 }, { locator = "28, reconciliations", page = 12 }, { locator = "34–35, major customers and effective date", page = 14 }]
+++

# 分部报告

据 Amazon.com（`AMZN`）2015 年第一季度季报的分部附注，云业务 Amazon Web Services（简称 AWS）的营业利润为 265 M 美元。同一季，集团的合并营业利润却只有 255 M 美元。一个分部的营业利润怎么会比整个集团的还高？

## 定义

**经营分部与报告分部.**

企业在财务报表附注中按报告分部列示收入、损益等信息，并说明各分部的合计数经过哪些调整，才能与[[consolidated-statements|合并财务报表]]中的相应金额核对一致。这些披露称为**分部报告**。

哪些业务算作一个分部？这要看公司平时怎样管理业务。以美国 `ASC 280` 为例，假设某个业务单位在经营中可能取得收入、发生费用，公司能单独取得该单位的财务资料。如果主要经营决策者（chief operating decision maker，CODM）定期审阅该单位的经营成果，据此分配资源、评价业绩，这个业务单位就构成一个**经营分部**。承担决策职能的可以是个人，也可以是团队。

公司按准则单独披露的经营分部或其组合，称为**报告分部**。例如，AWS 提供计算、存储、数据库等多种服务。`AMZN` 单列了整个 AWS 的营业利润，仅凭这一行看不出数据库服务赚了多少。

## 例子

**AWS 的两种营业利润.**

会不会是另外两个分部合起来亏了钱？查 2015 年第一季度季报附注 8，北美分部盈利 517 M 美元，国际分部亏损 76 M 美元。两者合计仍有 441 M 美元的营业利润。

加上 AWS，三个分部的营业利润合计为 706 M 美元。算到这里，还有两项费用没有分摊给各分部，分别是[[stock-based-compensation|股份支付]]费用 407 M 美元和其他经营费用净额 44 M 美元。从合计数中扣除这两项费用，就得到[[income-statement|合并利润表]]上的营业利润。下式以 M 美元计。

$$
706-407-44=255.
$$

这两项费用中，有多少应由 AWS 负担？一年后，`AMZN` 改为把这两项费用分摊给各分部。2016 年第一季度季报附注 7 按新办法重列了 2015 年第一季度的比较数。

![2015 年第一季度，单位为 M 美元。分摊前营业利润、分摊费用和分摊后营业利润依次为北美 517、263、254，国际负 76、118、负 194，AWS 265、70、195，合计 706、451、255。](#fig-1)
*两份季报列的是同一季度的数据。中栏是各分部分摊的两项费用合计，AWS 分摊了 70 M 美元。分摊前后，集团营业利润都是 255 M 美元。*

原季报中，AWS 的营业利润还没扣这两项费用，集团的合并营业利润已经扣过。要比较各分部对集团营业利润的贡献，就得看右栏。按这个口径，AWS 的营业利润为 195 M 美元。

## 性质

**单列分部的三项门槛.**

换一家上市公司，怎样判断某项业务是否需要单列？以按 `ASC 280` 编报的年报为例。先根据内部报告识别经营分部。假设公司不合并经营分部，主要经营决策者用同一种损益指标考核各分部，也收到各分部的收入和资产资料。在这些条件下，经营分部只要达到以下任一项门槛，就须单独报告。

用 $R_i$、$P_i$、$A_i$ 表示内部报告中第 $i$ 个经营分部的收入、损益和资产。收入既包括对外收入，也包括分部间销售或转让收入。把盈利分部的利润合计记为 $G$，把亏损分部的亏损合计取绝对值，记为 $L$。下式的求和范围是全部经营分部。

$$
\begin{aligned}
R_i&\ge 10\%\sum_j R_j,\\
|P_i|&\ge 10\%\max(G,L),\\
A_i&\ge 10\%\sum_j A_j.
\end{aligned}
$$

假设盈利分部合计赚了 120 万元，亏损分部合计亏了 80 万元。两数取较大者，损益门槛为 $120\times10\%=12$ 万元。亏损 8 万元的分部达不到这项门槛。如果先把盈亏相抵，算出的门槛就只有 4 万元，会误以为这个分部已经达标。

不过，同一个分部还可能达到收入门槛。假设它向外部客户销售了 85 万元，另向其他分部销售了 15 万元。全部经营分部收入合计 1,000 万元，这个分部的收入恰好占 $10\%$，应单独报告。

选出报告分部后，还要看这些分部合计覆盖了多少对外收入。这时，上例中的分部只能计入对外销售的 85 万元。若报告分部的对外收入合计不足集团合并收入的 $75\%$，还须增列其他经营分部，直到覆盖比例达到 $75\%$。

## 关联

**分部估值中的共同费用.**

`AMZN` 的两份季报把同一笔费用扣在了不同位置。按分部做[[discounted-cash-flow|贴现现金流估值]]时，也要查清各分部的现金流预测已经扣过哪些费用。

以总部行政人员的工资为例。若各分部的现金流预测都没计入这笔支出，就先估计这笔工资每年会使集团的税后现金流减少多少，再从各分部价值之和中扣除这部分支出的税后现值。若各分部的预测合起来已反映全部税后影响，就不用再扣。

## 补充

### 内地、香港和国际准则下的经营分部

中国内地《企业会计准则解释第 3 号》第八项要求企业根据内部组织结构、管理要求和内部报告制度识别经营分部，再据此确定报告分部。《企业会计准则第 35 号》第八条的三项数量标准和第十条的对外收入比例仍然适用。原先区分业务分部和地区分部、再分主要和次要报告形式的规定已不再执行。

香港 `HKFRS 8` 和国际准则 `IFRS 8` 都以管理层审阅经营成果的方式来识别经营分部。两项准则均自 2009 年 1 月 1 日或以后开始的年度期间生效。若母公司的债券或股票在公开市场交易，集团合并财务报表就属于两项准则各自规定的适用范围。两项准则的第 12 段列出合并经营分部的条件，第 13、15 段分别规定三项数量标准和对外收入比例。

### AWS 的营业利润率

2015 年第一季度，AWS 的净销售额为 1,566 M 美元。用这笔净销售额作分母，分别计算分摊费用前后的营业利润率。

$$
\begin{aligned}
265/1{,}566&\approx16.9\%,\\
195/1{,}566&\approx12.5\%.
\end{aligned}
$$

这两个利润率对应同一个季度，差别来自费用分摊，不能据此判断利润率的变动趋势。与集团比较时可用分摊后的 $12.5\%$。集团当季净销售额为 22,717 M 美元，合并营业利润率为 $255/22{,}717\approx1.1\%$。

### 美国分部费用披露

按美国 `ASU 2023-07`，适用 `ASC 280` 的公众企业须披露每个报告分部的重大费用类别和金额。即使只有一个报告分部，这项要求也适用。

对每个已披露的分部损益指标，企业都要查看计入其中的费用。判断哪些费用重大时，既要看定期提供给主要经营决策者的资料中列明了哪些费用，也要看从这些资料中还能轻易算出哪些费用。

年度披露要求适用于 2023 年 12 月 15 日后开始的会计年度。中期披露要求适用于 2024 年 12 月 15 日后开始的会计年度内的各个中期。企业可以提前采用。`AMZN` 的两份季报都早于这次修订。

### 分部间销售

`AMZN` 说明，上述报告分部之间没有内部销售。另设一家集团，生产分部把零件卖给装配分部，双方都按内部售价计算分部业绩。假设销量、对外售价和其他成本不变。调高内部售价，生产分部的利润就会上升。等到装配分部卖出成品时，较高的零件成本会使它的利润减少。

从分部收入合计数调节到集团合并收入时，要扣除这笔内部销售收入。期末若还有零件或成品留在集团内，合并报表还要抵销其中的未实现利润，见[[intercompany-eliminations|内部交易抵销]]。

### 主要客户的 10%

按 `IFRS 8` 第 34 段，来自某一外部客户的收入达到企业收入的 $10\%$ 时，企业须披露这一事实、来自该客户的收入总额和涉及的分部。企业无须列出客户名称或各分部对该客户的销售额。这里衡量的是[[customer-concentration|客户集中度]]，分母不包括分部间销售。

例如，两家客户各占企业收入的 $6\%$。若企业知道它们同受一家民营公司控制，就要把两家视为一个客户。两家合计占 $12\%$，达到了披露门槛。若涉及政府及其控制的企业，还须考虑它们在经济上相互联系的紧密程度，再判断是否视为一个客户。

# segment reporting

In its first-quarter report for 2015, Amazon.com (`AMZN`) reported operating income of USD 265 million for its cloud business, Amazon Web Services (AWS). Consolidated operating income for the same quarter was only USD 255 million. How could the figure for one segment exceed the consolidated total?

## Definition

**Operating and reportable segments.**

**Segment reporting** shows revenue and profit or loss for each reportable segment in the notes to the financial statements. The notes explain how the segment totals reconcile to the corresponding amounts in the [[consolidated-statements|consolidated financial statements]].

How does a company decide which activities belong together? Under US `ASC 280`, consider a business unit whose activities may generate revenue and incur expenses. Separate financial information must be available for the unit. It qualifies as an **operating segment** if the chief operating decision maker (CODM) regularly reviews its results to allocate resources and assess performance. One person or a team can perform this role.

A **reportable segment** is an operating segment or a group of operating segments that the company discloses separately under the standard. AWS, for example, offers computing, storage and database services. `AMZN` reports operating income for AWS as a whole. That figure alone cannot tell us how much the database services earned.

## Examples

**Two measures of AWS operating income.**

Did the other two segments lose money overall? Note 8 to the Form 10-Q for the first quarter of 2015 shows operating income of USD 517 million for North America and an operating loss of USD 76 million for International. Together they earned USD 441 million.

Including AWS brings total segment operating income to USD 706 million. Two expenses remained unallocated at that point. They were USD 407 million in [[stock-based-compensation|stock-based compensation]] and USD 44 million in other operating expense, net. Deducting both brings us to operating income on the [[income-statement|consolidated income statement]], in millions of US dollars.

$$
706-407-44=255.
$$

How much of those expenses would fall to AWS? A year later, `AMZN` began allocating both expenses to the segments. Note 7 to the Form 10-Q for the first quarter of 2016 gives the comparative figures for the first quarter of 2015 on the new basis.

![Q1 2015 in USD millions. Operating income before allocation, expenses allocated and operating income after allocation were 517, 263 and 254 for North America, −76, 118 and −194 for International, and 265, 70 and 195 for AWS. The totals were 706, 451 and 255.](#fig-1)
*Both sets of figures describe the same quarter. The middle column combines the two expenses allocated to each segment. The share allocated to AWS was USD 70 million. Consolidated operating income stayed at USD 255 million.*

The original AWS figure of USD 265 million was before both expenses. The consolidated figure of USD 255 million was after both. To compare the segments’ contributions to consolidated operating income, use the last column, which shows USD 195 million for AWS.

## Properties

**Three thresholds for separate reporting.**

How can you tell whether another company must report a segment separately? Take a public company preparing annual financial statements under `ASC 280`. First identify the operating segments from the company’s internal reports. Assume the company does not combine any of them. Its CODM assesses all segments using the same measure of profit or loss and receives revenue and asset data for each. Any segment meeting at least one of the following tests must be reported separately.

Let $R_i$, $P_i$ and $A_i$ denote the revenue, profit or loss and assets reported internally for operating segment $i$. Revenue includes sales to external customers and sales or transfers between segments. Let $G$ be the total profit of the profitable segments and $L$ the absolute value of the total loss of the loss-making segments. The sums run over all operating segments.

$$
\begin{aligned}
R_i&\ge 10\%\sum_j R_j,\\
|P_i|&\ge 10\%\max(G,L),\\
A_i&\ge 10\%\sum_j A_j.
\end{aligned}
$$

Suppose profitable segments earn a total of CNY 1.2 million and the others lose a total of CNY 800,000. The larger amount sets the threshold at $1{,}200{,}000\times10\%=120{,}000$ yuan. A segment that loses CNY 80,000 falls short. Netting profits against losses first would put the threshold at just CNY 40,000 and make that segment appear to pass.

That same segment could still qualify on revenue. Suppose it records sales of CNY 850,000 to external customers and CNY 150,000 to other segments. With combined segment revenue of CNY 10 million, its share is exactly $10\%$. The company must report it separately.

Now check how much external revenue the reportable segments cover. This segment contributes only its CNY 850,000 of external sales to that total. If external revenue from all reportable segments falls short of $75\%$ of consolidated revenue, add further operating segments until coverage reaches at least $75\%$.

## Connections

**Shared expenses in a sum-of-the-parts valuation.**

The two filings from `AMZN` deduct the same expenses at different stages. In a [[discounted-cash-flow|discounted cash flow valuation]] by segment, check which costs each forecast already reflects.

Consider salaries at head office. If all segment forecasts omit them, deduct the present value of the expected after-tax cost from the sum of the segment values. If the forecasts together already reflect that full cost, there is nothing left to deduct.

## Supplements

### Operating segments in mainland China, Hong Kong and IFRS reporting

Under item 8 of mainland China’s Interpretation 3, an entity identifies operating segments from its internal organization, management needs and internal reporting system. It then identifies reportable segments on that basis. The three thresholds in Article 8 and the external revenue requirement in Article 10 of CAS 35 still apply. The former distinction between primary and secondary reporting formats by business and geographical segment no longer applies.

Both Hong Kong’s `HKFRS 8` and `IFRS 8` identify operating segments by how management reviews results. Both apply for annual periods beginning on or after January 1, 2009. Their scope includes the consolidated statements of groups whose parent has publicly traded debt or equity. Paragraph 12 sets out the criteria for aggregating operating segments. Paragraphs 13 and 15 cover the quantitative thresholds and external revenue test.

### The AWS operating margin

AWS reported net sales of USD 1,566 million for the first quarter of 2015. Using the same sales figure, we can calculate the operating margin before and after allocating expenses.

$$
\begin{aligned}
265/1{,}566&\approx16.9\%,\\
195/1{,}566&\approx12.5\%.
\end{aligned}
$$

Both margins describe the same quarter. The difference reflects the expense allocation, so we cannot infer a trend from these two figures. Use the second figure, $12.5\%$, to compare AWS with the group. Consolidated net sales were USD 22,717 million, giving the group an operating margin of $255/22{,}717\approx1.1\%$.

### Segment expense disclosures in the United States

Under `ASU 2023-07`, public entities subject to `ASC 280` disclose the categories and amounts of significant expenses for each reportable segment. The requirement applies even to an entity with just one reportable segment.

For each reported measure of segment profit or loss, the entity examines the expenses included in that measure. It assesses the significance of both the expenses regularly provided to the CODM and those easily computed from the information regularly provided.

Annual disclosures apply to fiscal years beginning after December 15, 2023. Interim disclosures apply to interim periods within fiscal years beginning after December 15, 2024. Early adoption is permitted. Both filings from `AMZN` predate these changes.

### Intersegment sales

`AMZN` reported no sales between the segments in this example. Consider another group whose manufacturing segment sells parts to its assembly segment. Both use the transfer price to measure segment results. Hold sales volumes, external selling prices and all other costs constant. Raising the transfer price increases the manufacturing segment’s profit. The higher cost of parts reduces the assembly segment’s profit when it sells the finished goods.

The group eliminates the internal sale when reconciling segment revenue to consolidated revenue. If the group still holds parts or finished goods at period-end, it also eliminates the unrealized profit in that inventory. See [[intercompany-eliminations|intercompany eliminations]].

### The 10% test for major customers

Under paragraph 34 of `IFRS 8`, if a single external customer accounts for at least $10\%$ of an entity’s revenue, the entity discloses that fact, total revenue from that customer and the segments reporting it. It need not name the customer or give the amount for each segment. The denominator for this measure of [[customer-concentration|customer concentration]] excludes intersegment sales.

Suppose two customers each account for $6\%$ of revenue. If the reporting entity knows that the same private company controls both, it treats them as one customer. Together they account for $12\%$, above the disclosure threshold. To decide whether to treat a government and entities it controls as one customer, consider how closely integrated they are economically.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[every node/.style={font=\normalsize,inner sep=0pt,anchor=east}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node[anchor=west] at (0,0) {2015 年第一季度};
  \node at (7,0) {单位：M 美元};
  \draw[black!25] (0,-0.35)--(7,-0.35);
  \node[anchor=west] at (0,-0.81) {营业利润};
  \node at (3.3,-0.81) {分摊前};
  \node[rust] at (5.15,-0.81) {分摊费用};
  \node[sea] at (7,-0.81) {扣除后};
  \draw[black!15] (0,-1.22)--(7,-1.22);
  \node[anchor=west] at (0,-1.71) {北美};
  \node at (3.3,-1.71) {$517$};
  \node[rust] at (5.15,-1.71) {$263$};
  \node[sea] at (7,-1.71) {$254$};
  \node[anchor=west] at (0,-2.48) {国际};
  \node at (3.3,-2.48) {$-76$};
  \node[rust] at (5.15,-2.48) {$118$};
  \node[sea] at (7,-2.48) {$-194$};
  \node[anchor=west] at (0,-3.25) {\textbf{AWS}};
  \node at (3.3,-3.25) {$265$};
  \node[rust] at (5.15,-3.25) {$70$};
  \node[sea] at (7,-3.25) {$195$};
  \draw[black!25] (0,-3.66)--(7,-3.66);
  \node[anchor=west] at (0,-4.17) {合计};
  \node at (3.3,-4.17) {$706$};
  \node[rust] at (5.15,-4.17) {$451$};
  \node[sea] at (7,-4.17) {$255$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[every node/.style={font=\normalsize,inner sep=0pt,anchor=east}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \node[anchor=west] at (0,0) {Q1 2015};
  \node at (7.25,0) {USD millions};
  \draw[black!25] (0,-0.35)--(7.25,-0.35);
  \node[anchor=west,align=left] at (0,-1.04) {Operating\\income};
  \node at (4,-1.04) {Before};
  \node[rust,align=right] at (5.94,-1.04) {Costs\\allocated};
  \node[sea] at (7.25,-1.04) {After};
  \draw[black!15] (0,-1.73)--(7.25,-1.73);
  \node[anchor=west] at (0,-2.20) {North America};
  \node at (4,-2.20) {$517$};
  \node[rust] at (5.94,-2.20) {$263$};
  \node[sea] at (7.25,-2.20) {$254$};
  \node[anchor=west] at (0,-2.97) {International};
  \node at (4,-2.97) {$-76$};
  \node[rust] at (5.94,-2.97) {$118$};
  \node[sea] at (7.25,-2.97) {$-194$};
  \node[anchor=west] at (0,-3.74) {\textbf{AWS}};
  \node at (4,-3.74) {$265$};
  \node[rust] at (5.94,-3.74) {$70$};
  \node[sea] at (7.25,-3.74) {$195$};
  \draw[black!25] (0,-4.16)--(7.25,-4.16);
  \node[anchor=west] at (0,-4.65) {Total};
  \node at (4,-4.65) {$706$};
  \node[rust] at (5.94,-4.65) {$451$};
  \node[sea] at (7.25,-4.65) {$255$};
\end{tikzpicture}
```
