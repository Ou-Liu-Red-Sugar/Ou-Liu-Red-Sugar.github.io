+++
order = 38
catalog_order = 597
related = ["gross-margin", "net-income", "dupont-analysis", "ebit", "return-on-equity", "income-statement", "revenue-recognition", "noncontrolling-interest", "consolidated-statements"]
aliases = ["净利润率", "Net margin"]
keywords = ["归母净利率", "合并净利率", "净销售额", "总资产周转率", "net income margin", "asset turnover", "WMT", "VRSN"]
passages = [
  { url = "/zh/notebook/capital-allocation-incentives-per-share/#nb-e07-roe-dupont", order = 158 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/capital-allocation-incentives-per-share/"
zh = "NB-E07 · 资本配置、激励与每股结果"
en = "NB-E07 · Capital Allocation and Per-Share Outcomes"

[[references]]
author = "Walmart Inc."
title = "Form 10-K for the fiscal year ended January 31, 2026"
url = "https://www.sec.gov/Archives/edgar/data/104169/000010416926000055/wmt-20260131.htm"
lang = "en"
locators = [{ locator = "Item 8, p. 52, consolidated statements of income, revenues and attribution of net income" }, { locator = "Item 8, p. 54, consolidated balance sheets, total assets" }, { locator = "Item 7, calculation of return on assets and note (1) on average balances" }]

[[references]]
author = "VeriSign, Inc."
title = "Form 10-K for the year ended December 31, 2025"
url = "https://www.sec.gov/Archives/edgar/data/1014473/000101447326000006/vrsn-20251231.htm"
lang = "en"
locators = [{ locator = "Item 8, p. 37, consolidated balance sheets, total assets" }, { locator = "Item 8, p. 38, consolidated statements of comprehensive income, revenues and net income" }]

[[references]]
author = "Corporate Finance Institute"
title = "Financial Ratios eBook"
url = "https://cdn.corporatefinanceinstitute.com/assets/CFI-Financial-Ratios-Cheat-Sheet-eBook.pdf"
lang = "en"
locators = [{ locator = "Net Profit Margin, total revenue as the denominator", page = 10 }]

[[references]]
author = "Harold Averkamp, AccountingCoach"
title = "What is the profit margin (after tax) ratio?"
url = "https://www.accountingcoach.com/blog/profit-margin-ratio"
lang = "en"
locators = [{ locator = "After-tax income relative to net sales" }]
+++

# 净利率

Walmart（`WMT`）在 2026 财年每取得 100 美元收入，赚了多少净利润？翻开公司的合并[[income-statement|利润表]]，我们会看到两行净利润。合并净利润是 222.70 亿美元，归属于 Walmart 股东的净利润是 218.93 亿美元。算净利率时，该用哪一个？

## 定义

**每百元收入对应的净利润.**

**净利率**是[[net-income|净利润]]占同期[[revenue-recognition|收入]]的比例。这里考察整个集团，用同一合并范围内的净利润和总收入。总收入为正时，

$$
\text{净利率}=\frac{\text{合并净利润}}{\text{合并总收入}}.
$$

净利率为 3%，表示每 100 元收入对应 3 元净利润。若为 −3%，则每 100 元收入对应 3 元净亏损。

## 例子

**Walmart 的两行净利润.**

`WMT` 的 2026 财年截至 2026 年 1 月 31 日。当年净销售额为 7,064.13 亿美元，加上会员费及其他收入 67.50 亿美元，总收入为 7,131.63 亿美元。用合并净利润算出的净利率为

$$
\frac{222.70}{7{,}131.63}\approx3.12\%.
$$

每 100 美元收入赚到的这 3.12 美元里，又有多少归母公司股东？`WMT` 的一些子公司还有其他股东。合并净利润中有 3.77 亿美元归这些[[noncontrolling-interest|少数股东]]，扣除后剩下的 218.93 亿美元就是归母净利润。

子公司在纳入合并范围期间取得的对外收入，仍要全数计入集团总收入。因此，算**归母净利率**时只换分子。

$$
\frac{218.93}{7{,}131.63}\approx3.07\%.
$$

## 性质

**利息与税负.**

即使两家公司每 100 元收入赚到的[[ebit|息税前利润]]一样多，利息和所得税的差别也可能使它们的净利率不同。

假设甲、乙两家公司的年收入都是 1,000 万元，息税前利润都是 160 万元。例中只需从息税前利润里扣除利息费用和所得税费用，就能算出净利润。利息可以全额税前扣除，应纳税所得额等于账面税前利润，所得税费用按税前利润的 15% 计算。

甲没有利息费用。乙按 7.5% 的年利率借了 800 万元，借期一整年，利息为 60 万元。按 15% 的税率计算，净利润占税前利润的 85%。以万元计，两家的净利润分别为

$$
\begin{aligned}
\text{甲}&:160\times85\%=136,\\
\text{乙}&:(160-60)\times85\%=85.
\end{aligned}
$$

乙的利息费用比甲多 60 万元，为什么净利润只少了 51 万元？因为扣除利息后，乙的所得税费用只有 15 万元，比甲的 24 万元少了 9 万元。甲的净利率为 13.6%，乙为 8.5%。

现在只把乙的税率调到 25%。同样的 100 万元税前利润，扣税后只剩 75 万元，乙的净利率就从 8.5% 降到 7.5%。售价和生产成本都没有变。

## 关联

**从收入到资产.**

要做到同样的销售额，一家公司可能比另一家占用更多资产。想知道每 100 元资产一年能赚多少净利润，还得看这些资产一年能带来多少收入。

设集团全年的合并净利润为 $N$，总收入为 $R$，年初、年末总资产的平均数为 $\bar A$。这一年每元资产带来的收入 $R/\bar A$ 就是**总资产周转率**。用它乘以净利率，便得到这里采用的**总资产收益率**。

$$
\frac{N}{R}\times\frac{R}{\bar A}=\frac{N}{\bar A}.
$$

`WMT` 在截至 2026 年 1 月 31 日的财年里，总资产周转率约为 2.61 次，净利率约为 3.12%。Verisign（`VRSN`）在截至 2025 年 12 月 31 日的一年里，总资产周转率约为 1.21 次，净利率约为 49.84%。

`WMT` 的资产周转率是 `VRSN` 的两倍多，仍不足以弥补两家净利率的差距。按各自当年的平均总资产算，每 100 美元资产带来的净利润，`WMT` 约为 8.17 美元，`VRSN` 约为 60.44 美元。

用 [[dupont-analysis|DuPont 分析]]计算普通股股东的[[return-on-equity|净资产收益率]]时，分子改用归属于母公司普通股股东的净利润，分母也要改用这些股东的平均账面权益。

## 补充

### 净利率和利润留存率

假设一家公司只发行普通股，全年收入 100 万元，净利润 10 万元。公司通过利润分配决议，从这 10 万元中拿出 4 万元分红。净利率衡量每元收入赚了多少净利润，**利润留存率**衡量每元净利润有多少留在公司。金额以万元计。

$$
\begin{aligned}
\text{净利率}&=10/100=10\%,\\
\text{利润留存率}&=(10-4)/10=60\%.
\end{aligned}
$$

即使股利到次年才支付，计算这年的利润留存率时仍要扣掉这 4 万元。若公司决定把当年利润全部留下，利润留存率就是 100%，净利率仍是 10%。

### 改用净销售额

有些资料用净销售额作分母。仍取 `WMT` 2026 财年的合并净利润，分母改用不含会员费及其他收入的净销售额，算出的净利率为

$$
\frac{222.70}{7{,}064.13}\approx3.15\%.
$$

用总收入算出的净利率为 3.12%。改用净销售额后，分母小了，净利润没变，算出的净利率就略高一些。

### 上升一个百分点

假设一家分销商去年的净利率为 2%。今年销售收入和商品成本都没变，分销商出售了一处闲置房产，计入当期损益的税后利得相当于全年收入的 1%。其他条件不变，净利率就从 2% 升到 3%。

净利率提高了 1 个百分点。若以上年的净利率为基数，相对增幅为

$$
\frac{3\%-2\%}{2\%}=50\%.
$$

这笔利得提高了净利率，经销商品的[[gross-margin|毛利率]]却没变。

### 两家公司的资产周转率

在截至 2026 年 1 月 31 日的财年里，`WMT` 的总资产从期初的 2,608.23 亿美元增至期末的 2,846.68 亿美元。年报列出的平均总资产经四舍五入为 2,727.46 亿美元。以下分别用当年的总收入和合并净利润计算总资产周转率和总资产收益率。

$$
\begin{aligned}
7{,}131.63/2{,}727.46&\approx2.61,\\
222.70/2{,}727.46&\approx8.17\%.
\end{aligned}
$$

`VRSN` 截至 2025 年 12 月 31 日的全年收入为 16.566 亿美元，净利润为 8.257 亿美元。总资产从年初 14.065 亿美元降到年末 13.259 亿美元，平均为 13.662 亿美元。

$$
\begin{aligned}
8.257/16.566&\approx49.84\%,\\
16.566/13.662&\approx1.21,\\
8.257/13.662&\approx60.44\%.
\end{aligned}
$$

若直接把上文已四舍五入的净利率和周转率相乘，算出的总资产收益率会略有偏差。用报表金额直接相除，就能避免这一步的舍入误差。

# net profit margin

How much did Walmart (`WMT`) earn per USD 100 of revenue in fiscal 2026? Its consolidated [[income-statement|income statement]] shows USD 22.270 billion in consolidated net income and USD 21.893 billion in net income attributable to Walmart. Which figure goes into net profit margin?

## Definition

**Profit per dollar of revenue.**

**Net profit margin** measures how much [[net-income|net income]] a business earns per dollar of [[revenue-recognition|revenue]]. For the group as a whole, use consolidated net income and total revenue for the same period and the same set of companies. When revenue is positive,

$$
\text{Net margin}=\frac{\text{Net income}}{\text{Total revenue}}.
$$

A 3% margin means the group earns USD 3 per USD 100 of revenue. A margin of −3% means it loses USD 3 per USD 100.

## Examples

**Two earnings figures at Walmart.**

For the fiscal year ended January 31, 2026, `WMT` reported USD 706.413 billion in net sales. Another USD 6.750 billion in membership and other income brought total revenues to USD 713.163 billion. Using consolidated net income gives a net margin of

$$
\frac{22.270}{713.163}\approx3.12\%.
$$

Of the USD 3.12 earned per USD 100 of revenue, how much belonged to Walmart’s shareholders? Outside investors hold shares in some subsidiaries. The group attributed USD 0.377 billion of net income to those [[noncontrolling-interest|noncontrolling interests]], leaving USD 21.893 billion attributable to Walmart.

The group includes all revenue the subsidiaries earn from outside customers during the period of consolidation. Using net income attributable to the parent changes only the numerator.

$$
\frac{21.893}{713.163}\approx3.07\%.
$$

## Properties

**Interest and taxes.**

Two companies can earn the same profit per dollar of revenue before interest and taxes and still have different net margins.

Suppose A and B each report CNY 10 million in annual revenue and CNY 1.6 million in [[ebit|earnings before interest and taxes]] (EBIT). In this example we subtract only interest expense and income tax expense from EBIT to get net income. Interest is fully deductible, taxable income equals pretax book income, and income tax expense is 15% of that amount.

A incurs no interest expense. B borrows CNY 8 million at 7.5% for the full year, incurring CNY 0.6 million in interest. At a 15% tax rate, net income is 85% of pretax income. In millions of yuan, the two firms earn

$$
\begin{aligned}
A&:1.6\times85\%=1.36,\\
B&:(1.6-0.6)\times85\%=0.85.
\end{aligned}
$$

Why is B’s net income only CNY 510,000 lower when its interest expense is CNY 600,000 higher? The interest deduction saves B CNY 90,000 in taxes. B’s income tax expense is CNY 150,000, compared with CNY 240,000 for A. A’s net margin is 13.6% and B’s is 8.5%.

Now raise only B’s tax rate to 25%. On the same CNY 1 million of pretax income, B now earns CNY 750,000 after tax. Its margin falls from 8.5% to 7.5% with no change in selling prices or production costs.

## Connections

**From revenue to assets.**

One company may need more assets than another to achieve the same sales. To find out how much profit each earns per USD 100 of assets, we need to know how much annual revenue those assets generate.

Let $N$ be consolidated net income for the year, $R$ total annual revenue and $\bar A$ the average of opening and closing total assets. **Asset turnover**, $R/\bar A$, measures annual revenue per dollar of assets. Multiplying net margin by asset turnover gives **return on assets** as defined here.

$$
\frac{N}{R}\times\frac{R}{\bar A}=\frac{N}{\bar A}.
$$

For the year ended January 31, 2026, `WMT` had asset turnover of 2.61 times and a net margin of 3.12%. For the year ended December 31, 2025, Verisign (`VRSN`) had asset turnover of 1.21 times and a net margin of 49.84%.

Walmart’s turnover was more than twice that of `VRSN`, but the faster turnover did not offset the gap in net margins. Per USD 100 of average assets, `WMT` earned about USD 8.17 and `VRSN` about USD 60.44.

For a [[dupont-analysis|DuPont analysis]] of [[return-on-equity|return on common equity]], use the earnings attributable to the parent’s common shareholders and the average book value of their equity.

## Supplements

### Net margin and the retention ratio

Suppose a company with only common shares earns CNY 100,000 in net income on annual revenue of CNY 1 million. It declares dividends of CNY 40,000 out of that year’s earnings. Net margin measures earnings per yuan of revenue. The **retention ratio** measures how much of each yuan of earnings the company keeps. In units of CNY 10,000,

$$
\begin{aligned}
\text{Margin}&=10/100=10\%,\\
\text{Retention}&=(10-4)/10=60\%.
\end{aligned}
$$

The calculation deducts the CNY 40,000 even if the company pays the dividend the following year. If the company instead decides to retain all of that year’s earnings, the retention ratio is 100% and the net margin is still 10%.

### Using net sales

Some sources use net sales as the denominator. Keeping Walmart’s fiscal 2026 consolidated net income but excluding membership and other income from revenue gives

$$
\frac{22.270}{706.413}\approx3.15\%.
$$

Using total revenues gave 3.12%. The same earnings now represent a larger fraction of a smaller revenue base.

### A one-percentage-point increase

A distributor earned a net margin of 2% last year. This year its sales and cost of goods sold are unchanged, but it sells an unused building and records an after-tax gain equal to 1% of annual revenue. All else equal, the distributor’s net margin rises to 3%.

The increase is one percentage point. Relative to last year’s margin, the increase is

$$
\frac{3\%-2\%}{2\%}=50\%.
$$

The gain raises net margin without changing the [[gross-margin|gross margin]] on goods sold.

### Asset turnover at the two companies

In the fiscal year ended January 31, 2026, total assets at `WMT` rose from USD 260.823 billion to USD 284.668 billion. The annual report gives average assets of USD 272.746 billion, rounded to the nearest million. Using total revenues for turnover and consolidated net income for return on assets gives

$$
\begin{aligned}
713.163/272.746&\approx2.61,\\
22.270/272.746&\approx8.17\%.
\end{aligned}
$$

For the year ended December 31, 2025, `VRSN` reported USD 1,656.6 million in revenue and USD 825.7 million in net income. Assets fell from USD 1,406.5 million to USD 1,325.9 million, averaging USD 1,366.2 million.

$$
\begin{aligned}
825.7/1{,}656.6&\approx49.84\%,\\
1{,}656.6/1{,}366.2&\approx1.21,\\
825.7/1{,}366.2&\approx60.44\%.
\end{aligned}
$$

Calculating return on assets directly from the reported amounts avoids the rounding error that comes from multiplying the displayed margins by the displayed turnover figures.
