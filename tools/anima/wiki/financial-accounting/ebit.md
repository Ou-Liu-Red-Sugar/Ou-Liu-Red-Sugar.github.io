+++
order = 40
catalog_order = 599
related = ["net-income", "income-statement", "ebitda", "interest-coverage", "depreciation-amortization", "capitalization-expensing", "equity-method", "nopat"]
aliases = ["EBIT"]
keywords = ["利息费用", "净利息支出", "经营利润", "营业利润与 EBIT", "gross interest expense", "net interest expense", "operating profit", "MSFT"]
passages = [
  { url = "/zh/notebook/profit-capex-cash/#nb-e03-four-rulers", order = 246 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/profit-capex-cash/"
zh = "NB-E03 · 利润、资本开支与现金"
en = "NB-E03 · Profit, CapEx and Cash"

[[references]]
author = "Microsoft Corporation"
title = "Form 10-K for the fiscal year ended June 30, 2025"
url = "https://www.sec.gov/Archives/edgar/data/789019/000095017025100235/msft-20250630.htm"
lang = "en"
locators = [{ locator = "Item 8, Income Statements, FY2025, operating income through net income" }, { locator = "Note 3, Other Income (Expense), Net, interest expense, investment losses and Other, net" }, { locator = "Note 11, Income Taxes, Uncertain Tax Positions, interest included in the provision for income taxes" }]

[[references]]
author = "US Securities and Exchange Commission, Division of Corporation Finance"
title = "Non-GAAP Financial Measures, Compliance and Disclosure Interpretations"
url = "https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures"
lang = "en"
locators = [{ locator = "Questions 103.01–103.02, naming and reconciliation of EBIT and EBITDA" }]

[[references]]
author = "财政部"
title = "企业会计准则第 17 号——借款费用"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46231.htm"
lang = "zh"
locators = [{ locator = "第四至六条、第十二条，借款费用的资本化、费用化及停止资本化的时点" }]

[[references]]
author = "财政部"
title = "企业会计准则第 4 号——固定资产"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46213.htm"
lang = "zh"
locators = [{ locator = "第九、十条，自行建造固定资产的成本和借款费用" }, { locator = "第十四至十八条，计提折旧和按用途归集" }]

[[references]]
author = "财政部"
title = "企业会计准则第 1 号——存货"
url = "https://www.mof.gov.cn/zhengwuxinxi/zhengcefabu/2006zcfb/200805/t20080519_23107.htm"
lang = "zh"
locators = [{ locator = "第七条，存货加工成本和制造费用" }, { locator = "第十四条，已售存货成本的结转" }]
+++

# 息税前利润

甲、乙两家工厂各买了一台同样的机器。甲用股东投入的钱，乙向银行借款。两家工厂的销量、售价和经营成本都相同，乙却多了一笔利息费用。要撇开融资方式的差别来比较两家的盈利，只把利息费用加回乙的净利润就够了吗？

## 定义

**从净利润算起.**

**息税前利润**（earnings before interest and taxes，EBIT）是扣除利息费用和所得税费用之前的利润。设当期[[net-income|净利润]]为 $N$，利息费用为 $I$，所得税费用为 $T$，则

$$
\mathrm{EBIT}=N+I+T.
$$

这里的 $I$ 是计算税前利润时已扣除的利息费用总额，不抵销利息收入。两项费用都按当期确认的金额计算，实际付款可能在另一个期间。计算集团的 EBIT 时，要从合并[[income-statement|利润表]]及其附注中查找这三项数字。

## 例子

**两家工厂的融资方式.**

两台机器买来就能投入生产。甲没有借款，乙年初为买机器借了 500 万元，借期一年，年利率为 6%。乙当年确认利息费用 30 万元。

假设两家工厂当年的销售收入各为 400 万元。扣除[[cost-of-goods-sold|销售成本]]和经营费用后，两家的经营利润都是 80 万元。上述成本费用已包括机器折旧。两家都没有其他收支。

乙的利息费用还会影响所得税。假设利息可全额税前扣除，两家工厂的应纳税所得额都等于税前利润，所得税费用都是税前利润的 25%。乙的税前利润比甲少了 30 万元，所得税费用也就少了 7.5 万元。以万元计，两家的净利润分别为

$$
\begin{aligned}
\text{甲}&:80-20=60,\\
\text{乙}&:80-30-12.5=37.5.
\end{aligned}
$$

若只把利息加回乙的净利润，就得到 67.5 万元。乙看起来比甲多赚了 7.5 万元，恰好是两家的所得税费用之差。再把各自的所得税费用加回来，就能看出两家的 EBIT 相同。

$$
\begin{aligned}
\text{甲}&:60+0+20=80,\\
\text{乙}&:37.5+30+12.5=80.
\end{aligned}
$$

## 性质

**EBIT 与经营利润的差额.**

两家工厂从经营利润算到净利润，中间只扣了利息费用和所得税费用。把这两项加回来，EBIT 就等于经营利润。如果公司在经营利润之外还有别的收益呢？

假设一家科技公司的经营利润为 90 万元，另有国债利息收入 25 万元和出售股权投资的收益 15 万元。公司自己发行的债券也要付息，当期利息费用为 5 万元。扣除这笔费用和 30 万元所得税费用后，净利润为 95 万元。我们可以分别从净利润和经营利润算出 EBIT。金额以万元计。

$$
\begin{aligned}
\mathrm{EBIT}&=95+5+30\\
&=90+25+15=130.
\end{aligned}
$$

按本文的算法，两笔收益都留在 EBIT 里。若改用净利息支出，就要从利息费用中扣除利息收入。这里利息收入更多，净利息支出为 $5-25=-20$ 万元。这样算出的利润为 $95+30-20=105$ 万元，仍包括出售投资的收益。

## 关联

**年报中的利息费用.**

有些公司把利息费用和其他收支合在一行列报。这时怎样查到利息费用总额？

以 Microsoft（`MSFT`）截至 2025 年 6 月 30 日的财年为例，以下金额以 M 美元计。合并利润表上，经营利润 128,528 和税前利润 123,627 之间只有一行“其他收支净额”，金额为 −4,901。附注 3 列出了明细，其中的利息费用为 2,385。

附注 11 还提到一笔与不确定税务事项有关的利息。这笔利息已计入所得税费用 21,795，不能再单独加回。从净利润 101,832 算起，得到

$$
\begin{aligned}
\mathrm{EBIT}&=101{,}832+21{,}795\\
&\quad+2{,}385=126{,}012.
\end{aligned}
$$

这次算出的 EBIT 比经营利润低了 2,516。附注 3 所列的其他收支中，除去利息费用，余下的损失仍超过收益。单是“其他净额”（Other, net）一项就有 4,725 的净损失，主要来自按[[equity-method|权益法]]核算的投资。

## 补充

### 计入资产成本的利息

假设工厂借款自建厂房，将符合[[capitalization-expensing|资本化]]条件的利息计入厂房成本。这部分利息没有作为利息费用扣减当期税前利润，计算 EBIT 时无须加回。

生产厂房的[[depreciation-amortization|折旧]]通过制造费用计入产品成本。产品售出时，分摊到这些产品的折旧随之转入销售成本，因而会减少当期 EBIT。计算[[ebitda|息税折旧摊销前利润]]（EBITDA）时，才加回已计入当期损益的折旧和摊销。

### 出售投资当年的利息保障倍数

科技公司当年的 EBIT 为 130 万元，其中 15 万元来自出售投资。按利息费用 5 万元计算，[[interest-coverage|利息保障倍数]]为 $130/5=26$ 倍。如果下一年经营利润、国债利息收入和利息费用都不变，只少了这笔出售收益，利息保障倍数就会降到 $(130-15)/5=23$ 倍。

### 美国公司的非 GAAP 业绩指标

公司用 EBIT 衡量业绩时，应列出该指标与按美国公认会计原则（US GAAP）列报的净利润之间的调节项目。若在 EBIT 的基础上再作调整，应为新指标另取名称，例如“调整后 EBIT”。这两项要求见美国证券交易委员会（SEC）公司融资部非 GAAP 指标问答 103.01 和 103.02。

# earnings before interest and taxes

Two factories buy identical machines. Factory A uses capital contributed by its owners. Factory B borrows from a bank. Both factories sell the same number of units at the same price and have the same operating costs, but B also incurs interest expense. To compare their earnings before financing costs, is it enough to add interest expense back to B’s net income?

## Definition

**Starting with net income.**

**Earnings before interest and taxes** (EBIT) measures profit before deducting interest expense and income tax expense. Let $N$ denote [[net-income|net income]], $I$ interest expense and $T$ income tax expense for the same period. Then

$$
\mathrm{EBIT}=N+I+T.
$$

Here $I$ includes only the interest expense deducted in arriving at pretax profit. We use the gross amount, without offsetting interest income. Both expenses count when recognized, even if paid in another period. For a group, take all three figures from the consolidated [[income-statement|income statement]] and its notes.

## Examples

**Financing the machines.**

Both machines are ready for use on delivery. Factory A has no borrowings. At the start of the year, B takes out a one-year loan of CNY 5 million at 6% to pay for its machine. It recognizes CNY 300,000 in interest expense for the year.

Suppose each factory has annual sales of CNY 4 million. After [[cost-of-goods-sold|cost of sales]] and operating expenses, including depreciation on the machines, each reports operating profit of CNY 800,000. Neither factory has other income or expenses.

Interest also affects B’s income tax expense. Assume the interest is fully deductible. For both factories, taxable income equals pretax profit and income tax expense is 25% of that amount. B’s pretax profit is CNY 300,000 lower than A’s, so its income tax expense is CNY 75,000 lower. In thousands of yuan, net income is

$$
\begin{aligned}
\text{A}&:800-200=600,\\
\text{B}&:800-300-125=375.
\end{aligned}
$$

Adding back interest alone gives B earnings of CNY 675,000. B appears to earn CNY 75,000 more than A, exactly the difference in income tax expense. Once we add back each factory’s income tax expense, both have the same EBIT.

$$
\begin{aligned}
\text{A}&:600+0+200=800,\\
\text{B}&:375+300+125=800.
\end{aligned}
$$

## Properties

**Why EBIT can differ from operating profit.**

For both factories, EBIT equals operating profit. Interest expense and income tax expense are the only deductions between operating profit and net income. What if a company also earns income outside its operations?

Suppose a technology company reports CNY 900,000 in operating profit. It also earns CNY 250,000 in interest on government bonds and realizes a CNY 150,000 gain on the sale of an equity investment. Interest expense on its own bonds is CNY 50,000 and income tax expense is CNY 300,000, leaving net income of CNY 950,000. We can calculate EBIT from either net income or operating profit. Amounts are in thousands of yuan.

$$
\begin{aligned}
\mathrm{EBIT}&=950+50+300\\
&=900+250+150=1{,}300.
\end{aligned}
$$

Both the interest income and the gain on the sale remain in EBIT as defined here. If we use net interest expense instead, we subtract interest income from interest expense. The company earns more interest than it incurs, so net interest expense is $50-250=-200$. The resulting profit of $950+300-200=1{,}050$ still includes the gain on the sale.

## Connections

**Finding interest expense in an annual report.**

How can we find gross interest expense when the income statement combines it with other items?

Consider Microsoft (`MSFT`) for the year ended June 30, 2025. Amounts are in millions of US dollars. Between operating income of 128,528 and pretax income of 123,627, the consolidated income statement shows just one line, “Other income (expense), net,” at −4,901. Note 3 breaks down that figure and shows interest expense of 2,385.

Note 11 also mentions interest on uncertain tax positions. That interest is already part of the income tax expense of 21,795, so adding it back separately would count it twice. Starting from net income of 101,832, we get

$$
\begin{aligned}
\mathrm{EBIT}&=101{,}832+21{,}795\\
&\quad+2{,}385=126{,}012.
\end{aligned}
$$

Here EBIT falls short of operating income by 2,516. Once we exclude interest expense from Note 3, the remaining losses still outweigh the gains and income. The line “Other, net” alone shows a loss of 4,725, primarily from [[equity-method|equity method]] investments.

## Supplements

### Interest included in the cost of an asset

Suppose a factory borrows to build a production facility and [[capitalization-expensing|capitalizes]] the qualifying interest as part of the building’s cost. That amount did not reduce pretax profit as interest expense, so we do not add it back in computing EBIT.

The factory allocates [[depreciation-amortization|depreciation]] on the building to products as part of manufacturing overhead. When it sells the products, the depreciation allocated to them enters cost of sales and reduces EBIT. [[ebitda|Earnings before interest, taxes, depreciation and amortization]] (EBITDA) adds back the depreciation and amortization charged to earnings for the period.

### Interest coverage in the year of a sale

The technology company’s EBIT of CNY 1.3 million includes a gain of CNY 150,000 on the sale of an investment. Interest expense is CNY 50,000. Using thousands of yuan, we get [[interest-coverage|interest coverage]] of $1{,}300/50=26$ times. If the gain does not recur next year and operating profit, interest income and interest expense are unchanged, coverage falls to $(1{,}300-150)/50=23$ times.

### US non-GAAP performance measures

A company presenting EBIT as a performance measure should reconcile it to net income under US generally accepted accounting principles (US GAAP). If it makes further adjustments, it should give the resulting measure a distinct name, such as “Adjusted EBIT.” See Questions 103.01 and 103.02 in the non-GAAP guidance issued by the US Securities and Exchange Commission’s Division of Corporation Finance.
