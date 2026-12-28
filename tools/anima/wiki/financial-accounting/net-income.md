+++
order = 37
catalog_order = 596
related = ["income-statement", "net-profit-margin", "earnings-per-share", "noncontrolling-interest", "consolidated-statements", "hedging", "operating-cash-flow", "accrual-accounting", "accounts-receivable", "revenue-recognition", "cost-of-goods-sold", "intercompany-eliminations"]
aliases = ["税后利润", "Net profit", "Net earnings"]
keywords = ["归母净利润", "合并净利润", "其他综合收益", "综合收益总额", "OCI", "other comprehensive income", "retained earnings", "现金流量套期", "COKE", "少数股东损益"]
passages = [
  { url = "/zh/notebook/three-financial-statements/#nb-e01-three-statements", order = 305 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/three-financial-statements/"
zh = "NB-E01 · 三张财报与经营活动"
en = "NB-E01 · Three Statements and Operations"

[[references]]
author = "Coca-Cola Consolidated, Inc."
title = "Form 10-Q for the quarter ended October 2, 2026"
url = "https://www.sec.gov/Archives/edgar/data/317540/000162828026070175/coke-20261002.htm"
lang = "en"
locators = [{ locator = "Part I, Item 1, pp. 1–2, third-quarter columns in the statements of operations and comprehensive income" }, { locator = "Statement of equity (deficit), July 3 to October 2, 2026, retained deficit and accumulated other comprehensive loss" }, { locator = "Note 14, Commodity Derivative Instruments, recognition, settlements and pre-tax gains by expense line" }, { locator = "Note 19, Debt, interest rate swaps and designation" }, { locator = "Note 21, Accumulated Other Comprehensive Income (Loss), third-quarter activity, reclassification and tax effects" }, { locator = "Part I, Item 2, Third Quarter Results, selling, delivery and administrative expenses" }]

[[references]]
author = "FASB"
title = "ASU 2011-05 · Comprehensive Income (Topic 220)"
url = "https://storage.fasb.org/ASU2011-05.pdf"
lang = "en"
locators = [{ locator = "ASC 220-10-45-1B, two consecutive statements", page = 14 }]

[[references]]
author = "FASB"
title = "ASU 2017-12 · Targeted Improvements to Accounting for Hedging Activities"
url = "https://storage.fasb.org/ASU%202017-12.pdf"
lang = "en"
locators = [{ locator = "ASC 815-30-35-38, reclassification when the hedged transaction affects earnings", page = 249 }]

[[references]]
author = "Berkshire Hathaway Inc."
title = "Second-quarter earnings release, August 3, 2024"
url = "https://www.berkshirehathaway.com/news/aug0324.pdf"
lang = "en"
locators = [{ locator = "After-tax investment gains, operating earnings and earnings attributable to Berkshire shareholders", page = 1 }]

[[references]]
author = "FASB"
title = "ASU 2016-01 · Recognition and Measurement of Financial Assets and Financial Liabilities"
url = "https://storage.fasb.org/ASU%202016-01.pdf"
lang = "en"
locators = [{ locator = "ASC 321-10-35-1, equity securities at fair value through earnings", page = 58 }]

[[references]]
author = "财政部"
title = "企业会计准则第 33 号——合并财务报表（2014 年修订）"
url = "https://www.mof.gov.cn/gkml/caizhengwengao/wg2014/wg201405/201412/t20141217_1168564.htm"
lang = "zh"
locators = [{ locator = "第二十六条，合并范围内收入费用等项目的合并与抵销" }, { locator = "第三十四、三十五条，合并利润表与少数股东损益" }]

[[references]]
author = "财政部"
title = "企业会计准则第 34 号——每股收益"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46247.htm"
lang = "zh"
locators = [{ locator = "第四条，基本每股收益的分子与分母" }]

[[references]]
author = "HKICPA"
title = "HKAS 33 Earnings per Share"
url = "https://www.hkicpa.org.hk/hksaebk/HKSA_Members_Handbook_Master/volumeII/hkas33.pdf"
lang = "en"
locators = [{ locator = "Paragraphs 12–13, earnings attributable to ordinary equity holders of the parent and liability-classified preference shares", page = 8 }, { locator = "Paragraph 14, after-tax preference dividends deducted in calculating basic earnings per share", page = 9 }]

[[references]]
author = "财政部"
title = "企业会计准则第 14 号——收入（2017 年修订）"
url = "https://m.mof.gov.cn/zcfb/201707/P020170719328747835611.pdf"
lang = "zh"
locators = [{ locator = "第十三条，在某一时点履行的履约义务与控制权转移", page = 6 }, { locator = "第四十一条，无条件收款权与应收款项", page = 18 }]
+++

# 净利润

饮料装瓶商 Coca-Cola Consolidated（`COKE`）在 2026 年第三季度的[[income-statement|利润表]]上列出净利润 17,585.9 万美元。翻到下一页，综合收益表从同一个数算起，最后列出的综合收益总额为 17,699.6 万美元。同一个季度，两张表上的金额为什么相差 113.7 万美元？

## 定义

**税前利润和净利润.**

**净利润**是企业在一个会计期间的税前利润扣除所得税费用后的余额。余额为负时，称为**净亏损**。

在 `COKE` 的季报里，找到截至 2026 年 10 月 2 日的单季一栏，就能用税前利润和所得税费用核对当季净利润。以下金额以万美元计。

$$
23{,}863.9-6{,}278.0=17{,}585.9.
$$

## 例子

**综合收益表里的差额.**

综合收益表的第一行就是刚算出的净利润。往下还有几项收益和损失，会计准则要求或允许企业将它们列在当期损益之外。这些项目合称**其他综合收益**（other comprehensive income，OCI）。

`COKE` 当季的其他综合收益中，94.7 万美元来自利率互换，另有 19 万美元来自养老金和其他退休后福利的重分类调整。两项都是税后数，合计正好是两张表相差的 113.7 万美元。加上这笔其他综合收益，就能从净利润算到综合收益总额。

$$
17{,}585.9+113.7=17{,}699.6.
$$

除了用利率互换控制利息支出，`COKE` 还签订了商品合约来管理燃料和铝的价格风险。这些合约的公允价值变动也列在其他综合收益里吗？

## 性质

**两类套期合约的损益.**

`COKE` 有些借款按浮动利率计息。为了固定其中一部分利息支出，公司签订了三份利率互换合约，并在会计上将它们指定为现金流量套期工具。互换的公允价值变动先计入其他综合收益。等到相关借款的利息费用计入损益时，公司再把相应金额从累计其他综合收益转入损益。

`COKE` 签订商品合约也是为了[[hedging|套期保值]]，但公司没有在会计上将它们指定为套期工具。每季按公允价值重估合约时，产生的利得或损失就直接计入当期损益。燃料或铝的成本列在哪个项目，相应的合约损益也列在那个项目。附注 14 分别列出了计入[[cost-of-goods-sold|销售成本]]和计入销售、配送及管理费用的金额。

## 关联

**合并净利润的归属.**

知道了哪些项目计入净利润，读[[consolidated-statements|合并报表]]时，我们还会问，集团赚的利润中有多少归母公司股东？

假设另一家集团的母公司及其全资子公司全年合计赚了 300 万元。母公司还控制着一家子公司，全年持股 80%。这家子公司当年赚了 100 万元。两笔都是税后利润，彼此没有重复，也无须另作合并调整。

由于母公司全年都控制这家子公司，合并时要把它的收入和费用全部并入，集团的合并净利润为 400 万元。这家子公司只发行了同权普通股，外部股东持有 20% 的股份，因而子公司净利润的 20% 归他们。以万元计，

$$
\begin{aligned}
\text{少数股东损益}&=100\times20\%=20,\\
\text{归母净利润}&=400-20=380.
\end{aligned}
$$

即使子公司当年没有分红，集团也要列出这 20 万元的[[noncontrolling-interest|少数股东损益]]。余下的 380 万元是归属于母公司股东的净利润，简称**归母净利润**。

基本[[earnings-per-share|每股收益]]的分子是归属于母公司普通股股东的净利润。如果母公司发行了归类为权益的优先股，就要从归母净利润中扣除适用的税后优先股股利。若优先股归类为负债，相关费用已计入损益，不能再扣一次。

## 补充

### 赊销和收款分属两个季度

假设一家工厂按自然季度结账。9 月工厂交货，客户当月验收并取得商品的控制权。验收时工厂就取得了无条件收款权，只需等到 10 月约定的付款日。

按[[accrual-accounting|权责发生制]]，工厂在第三季度[[revenue-recognition|确认收入]]，同时结转销售成本。虽然货款还挂在[[accounts-receivable|应收账款]]里，这笔交易的毛利已经计入第三季度的利润。10 月客户如约付款，工厂收回这笔应收账款，第四季度的[[operating-cash-flow|经营活动现金流入]]相应增加。收款时无须再确认一次收入。

### 每箱饮料的配送成本

`COKE` 的销售、配送及管理费用在 2026 年第三季度同比减少 188.9 万美元。附注 14 显示，这一行里包括商品合约的税前收益 562.7 万美元，上年同期则有 8.4 万美元损失。

这能说明每箱饮料的配送成本降了吗？合约收益冲减了费用，损失则增加了费用。要单独剔除这项影响，2026 年第三季度的费用得加回收益，上年同期的费用得减去损失。以下金额以万美元计。

$$
\begin{aligned}
49{,}999.3+562.7&=50{,}562.0,\\
50{,}188.2-8.4&=50{,}179.8.
\end{aligned}
$$

这样算来，费用反而增加了 382.2 万美元。但这一行还包括销售和管理费用，单凭它看不出每箱饮料的配送成本。列在销售成本里的另一笔合约收益不在这次比较之内。合约重估损益也不能告诉我们当季结算时实际收付了多少现金。

### 尚未卖出的股票

按美国会计准则 `ASC 321`，有些股票投资按公允价值计量，变动计入当期损益。即使企业还没卖出这些股票，股价涨跌也会影响当期净利润。

Berkshire Hathaway（`BRK.B`）在 2024 年第二季度的业绩公告里，把 303.48 亿美元的归母净利润分成了投资净收益 187.50 亿美元和公司自行定义的经营收益 115.98 亿美元。两项均为税后数。投资净收益既包括已实现的损益，也包括未实现损益的变动。

### 从净利润查到留存收益

`COKE` 在 2026 年第三季度初的留存收益为负，股东权益变动表上列作累计亏损。当季净利润弥补了部分亏损。公司又向两类普通股股东宣告发放股利，合计 1,664.1 万美元，留存收益相应减少。以万美元计，当季留存收益的变动如下。

$$
\begin{array}{lr}
\text{期初余额}&-58{,}695.1\\
\text{当季净利润}&+17{,}585.9\\
\text{已宣告股利}&-1{,}664.1\\ \hline
\text{期末余额}&-42{,}773.3
\end{array}
$$

这笔股利在宣告时就减少了留存收益，实际付现日期要另查。那 113.7 万美元的其他综合收益记在权益变动表的另一栏，使累计其他综合亏损从 350.7 万美元减到 237 万美元。

# net income

Beverage bottler Coca-Cola Consolidated (`COKE`) reported USD 175.859 million in net income on its [[income-statement|income statement]] for the third quarter of 2026. On the next page, the statement of comprehensive income starts with that figure and ends at USD 176.996 million. What accounts for the USD 1.137 million difference?

## Definition

**From pretax income to net income.**

**Net income** is a company’s pretax income for an accounting period less its income tax expense for that period. A negative result is a **net loss**.

To check the figure for `COKE`, look at the column for the quarter ended October 2, 2026. The income statement shows income before taxes and income tax expense just above net income. Amounts are in millions of US dollars.

$$
238.639-62.780=175.859.
$$

## Examples

**The statement of comprehensive income.**

The statement of comprehensive income starts with the net income we just calculated. Below it, `COKE` lists gains and losses that accounting standards require or permit companies to recognize outside current earnings. Together, those items make up **other comprehensive income** (OCI).

For the quarter, interest rate swaps accounted for USD 0.947 million of OCI and reclassification adjustments for pensions and other postretirement benefits accounted for USD 0.190 million. These two after-tax amounts explain the USD 1.137 million difference. Adding OCI to net income gives total comprehensive income.

$$
175.859+1.137=176.996.
$$

In addition to managing interest costs with swaps, `COKE` enters into commodity contracts to manage its exposure to fuel and aluminum prices. Do changes in the fair value of those contracts go through OCI too?

## Properties

**How the bottler reports its hedges.**

`COKE` pays a floating rate on some of its debt. To fix part of that interest cost, it entered into three interest rate swaps and designated them as cash flow hedging instruments. Changes in their fair value initially go through OCI. When the corresponding interest expense affects earnings, the company reclassifies the related amount from accumulated OCI into earnings.

The commodity contracts also serve as [[hedging|hedges]], but `COKE` did not designate them for hedge accounting. Each quarter, it remeasures the contracts at fair value and records the gains and losses directly in earnings. Each gain or loss appears on the same line as the cost of the underlying commodity. Note 14 shows the amounts included in [[cost-of-goods-sold|cost of sales]] and in selling, delivery and administrative expenses.

## Connections

**Net income attributable to the parent.**

Once we know what goes into net income, we can ask a further question about the figure in the [[consolidated-statements|consolidated financial statements]]. How much of the group’s net income belongs to the parent’s shareholders?

Consider a different group. The parent and its wholly owned subsidiaries earn CNY 3 million after tax for the year. The parent also owns 80% of another subsidiary and controls it throughout the year. That subsidiary earns CNY 1 million after tax. The two figures do not overlap and no other consolidation adjustments are needed.

The parent’s control throughout the year brings all of the subsidiary’s revenues and expenses into the consolidated accounts. The group therefore reports net income of CNY 4 million. The subsidiary has only common shares, all with equal rights. Outside shareholders own 20% of those shares, so 20% of the subsidiary’s net income is attributable to them. In millions of yuan,

$$
\begin{aligned}
\text{Outside owners}&:1\times20\%=0.2,\\
\text{Parent}&:4-0.2=3.8.
\end{aligned}
$$

Even if the subsidiary pays no dividend, the group reports CNY 0.2 million of net income attributable to [[noncontrolling-interest|noncontrolling interests]]. The remaining CNY 3.8 million is attributable to the parent’s shareholders.

The numerator for basic [[earnings-per-share|earnings per share]] is net income attributable to the parent’s common shareholders. If the parent has preferred shares classified as equity, deduct the applicable after-tax preferred dividends from net income attributable to the parent. If the shares are classified as liabilities, the related expenses have already reduced earnings. Deducting them again would count them twice.

## Supplements

### A credit sale across two quarters

Suppose a factory reports on a calendar-quarter basis. It delivers goods in September, and the customer accepts them and takes control that month. The factory now has an unconditional right to payment. It need only wait until the agreed due date in October.

Under [[accrual-accounting|accrual accounting]], the factory [[revenue-recognition|recognizes revenue]] and the related cost of sales in the third quarter. Gross profit from the sale is already in that quarter’s results while the amount due is still in [[accounts-receivable|accounts receivable]]. The customer pays on time in October. The payment clears the receivable and increases fourth-quarter [[operating-cash-flow|operating cash inflows]] without generating any further revenue.

### Delivery cost per case

In the third quarter of 2026, `COKE` reported a year-over-year decline of USD 1.889 million in selling, delivery and administrative expenses. Note 14 shows that this line included a pretax gain on commodity contracts of USD 5.627 million, compared with a loss of USD 0.084 million a year earlier.

Did it cost less to deliver a case of beverages? The gain reduced reported expenses and the loss increased them. To remove just this effect, add back the gain for the third quarter of 2026 and subtract the loss for the same quarter of 2025. In millions of US dollars,

$$
\begin{aligned}
499.993+5.627&=505.620,\\
501.882-0.084&=501.798.
\end{aligned}
$$

On that basis expenses rose by USD 3.822 million. The line also includes selling and administrative expenses, so it cannot tell us the delivery cost per case. The separate gain in cost of sales does not enter this calculation. Nor do the changes in fair value tell us how much cash changed hands when contracts were settled during the quarter.

### Stocks still held at quarter-end

Under US `ASC 321`, changes in the value of equity securities measured at fair value through earnings affect net income even before the holder sells the shares.

In its second-quarter 2024 earnings release, Berkshire Hathaway (`BRK.B`) split USD 30.348 billion in net earnings attributable to its shareholders into USD 18.750 billion in investment gains and USD 11.598 billion in operating earnings as defined by the company. Both are after tax. The investment result includes realized gains and losses as well as changes in unrealized gains and losses.

### From net income to retained earnings

`COKE` began the third quarter of 2026 with negative retained earnings, shown as a retained deficit in its statement of equity. Net income for the quarter reduced the deficit. The company also declared USD 16.641 million in dividends on its two classes of common stock, reducing retained earnings. The figures below are in millions of US dollars.

$$
\begin{array}{lr}
\text{Opening balance}&-586.951\\
\text{Net income}&+175.859\\
\text{Dividends declared}&-16.641\\ \hline
\text{Closing balance}&-427.733
\end{array}
$$

The dividends reduce retained earnings when declared. To find out when shareholders received cash, check the payment date separately. The USD 1.137 million in OCI appears in a separate column, reducing the accumulated other comprehensive loss from USD 3.507 million to USD 2.370 million.
