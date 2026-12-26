+++
order = 10
catalog_order = 519
related = ["capitalization-expensing", "audit-opinion", "accrual-accounting", "free-cash-flow", "stock-based-compensation", "goodwill-and-impairment", "lease-accounting", "cross-company-triangulation"]
aliases = ["Non-GAAP 调节", "盈余质量"]
keywords = ["经调整净利润", "盈利现金转化率"]
passages = [
  { url = "/zh/notebook/earnings-quality-comparability/#nb-e06-gaap-nongaap", order = 205 },
  { url = "/zh/notebook/forward-review-accounting-traps/#nb-j03-filing-dedup", order = 212 },
  { url = "/fieldnotes/register/#GOOGL", order = 354 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/earnings-quality-comparability/"
zh = "NB-E06 · 盈利质量与可比口径"
en = "NB-E06 · Earnings Quality and Comparability"

[[sources]]
collection = "notebook"
url = "/zh/notebook/forward-review-accounting-traps/"
zh = "NB-J03 · 事前记录与基本面复盘"
en = "NB-J03 · Revisiting Fundamental Evidence"

[[references]]
author = "CFA Institute"
title = "Evaluating Quality of Financial Reports"
url = "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/evaluating-quality-financial-reports"
lang = "en"
locators = [{ locator = "Earnings quality and reporting quality" }]

[[references]]
author = "US Securities and Exchange Commission"
title = "Regulation G, Rule 100"
url = "https://www.law.cornell.edu/cfr/text/17/244.100"
lang = "en"
locators = [{ locator = "17 CFR 244.100(a) and (b)" }]

[[references]]
author = "SEC Division of Corporation Finance"
title = "Non-GAAP Financial Measures"
url = "https://www.sec.gov/rules-regulations/staff-guidance/corporation-finance-interpretations/non-gaap-financial-measures"
lang = "en"
locators = [{ locator = "Questions 100.01, 102.03, 102.10 and 102.11" }]

[[references]]
author = "NVIDIA Corporation"
title = "Form 10-K, January 25, 2026"
url = "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm"
lang = "en"
locators = [{ locator = "Consolidated Statements of Cash Flows · Adjustments to reconcile net income" }]
+++

# 盈利质量与 Non-GAAP 调节

一家零售商连续五年关闭亏损门店。每年公布调整后净利润时，公司都会加回当年的关店费用。要是明年还要关一批店，这个利润数字能用来预测明年的盈利吗？

即便只看今年的收支，也得知道关店费付了多少。假设公司已经付清了这笔钱，加回关店费会提高调整后净利润，经营现金流里却仍有这笔支出。

## 定义

判断**盈利质量**（earnings quality），要看报告的利润在多大程度上反映了企业能持续取得的经营成果，以及这些利润能带来多少现金。

有些公司按美国公认会计原则（US GAAP）编报净利润后，还会剔除特定费用或收益，另报一项调整后净利润。**Non-GAAP 调节**（non-GAAP reconciliation）列明这项补充指标与最直接可比的准则指标之间的差异。

例如，适用美国 Regulation G 的发行人公开披露重大信息，其中如有反映历史业绩的 Non-GAAP 指标，就要按第 100 条同时列出最直接可比的准则指标，并定量说明差异。

## 例子

**同一笔关店费.** 以下金额以 M 美元为单位。假设这家零售商年收入 2,000，按美国准则编报的净利润为 80。公司只有普通股，没有非控股权益。

计算调整后净利润时，公司加回了三项费用，分别是以权益结算的[[stock-based-compensation|股份支付]]费用、收购中确认的客户关系摊销费和当年付清的关店费。假设三项费用适用的税率均为 $25\%$。同年，公司还为增加存货多付了 90，其他经营现金流调节项目合计为零。

![从净利润 80 出发，公司加回股份支付 100、客户关系摊销 70 和关店费 70，扣除相应所得税影响 60，得到调整后净利润 260。按间接法，只加回前两项非现金费用，再扣除存货增加 90，得到经营现金流量净额 160。](#fig-1)
*从美国准则净利润出发，左边调节到公司披露的调整后净利润，右边调节到经营活动现金流量净额。右边关店费一栏的零表示无须调整，金额单位为 M 美元。*

公司已经将关店费计入当期损益，也付清了款项，用间接法计算经营现金流时就无须再作调整。

股份支付和摊销在图的两边都加回了，原因却不同。左边按管理层选定的口径剔除这两项费用。右边加回它们，是因为它们减少了利润，当期却无须付现。

**对估值的影响.** 假设年末普通股市值为 3,900。按两种利润算出的市盈率（P/E）分别为
$$
\begin{aligned}
\mathrm{P/E}_{\mathrm{GAAP}}&=3{,}900/80=48.75,\\
\mathrm{P/E}_{\text{调整后}}&=3{,}900/260=15.
\end{aligned}
$$
如果下一批门店已经列入关闭计划，预测利润时就要估计相关费用。判断另两项成本是否持续，可以查公司还打算向员工授予多少股权，以及每年要花多少钱留住客户。已经计入销售费用的客户维护支出，估算时要避免重复扣除。

## 性质

**调整的幅度.** 设同一期间、相同归属范围的准则净利润和调整后净利润分别为 $N$ 和 $A$，营业收入为 $R$。本文用两种净利率之差衡量调整幅度。
$$
\delta=\frac{A-N}{R}
=\frac{260-80}{2{,}000}=9\%.
$$
在本例中，调整使净利率提高了 9 个百分点。美国证券交易委员会（SEC）公司融资部在问答 102.11 中指出，调节盈利指标时应单列并解释所得税影响。

**反复发生的费用.** 同一份问答的 100.01 和 102.03 讨论了哪些调整会误导读者。有的费用即使不能称作一次性费用，公司也可以在符合规定的前提下作调整。不过，若把日常经营所必需、反复发生的付现费用剔除，调整后的盈利就可能误导读者。

**净现比.** 令 $C$ 为同一合并范围的[[operating-cash-flow|经营活动现金流量净额]]，$N$ 取合并净利润。本文将经营现金流相对于净利润的比率称为净现比。观察多年时，用同期累计数。
$$
\begin{aligned}
\text{单年净现比}&=\frac{C}{N}=\frac{160}{80}=2,\\
\text{多年净现比}&=\frac{\sum_t C_t}{\sum_t N_t}.
\end{aligned}
$$
本例的净现比很高。图中加回了 100 的股份支付费用，因为当期不用付现。可是，要留住员工，公司可能每年都得授予股权。

**扣除股权薪酬和租金后的估算.** 可以用股份支付费用 $S$ 估计持续授予股权的成本，再从经营现金流中扣掉这项成本和列入筹资活动的[[lease-accounting|租赁付款]] $L$。假设本例中 $L$ 只有一笔融资租赁本金 10。本文另取以下比率与净现比对照。
$$
\begin{aligned}
\eta&=\frac{C-S-L}{A}\\
&=\frac{160-100-10}{260}\approx19.2\%.
\end{aligned}
$$
分母也换成了公司调整后的利润，所以两项比率相差多少，不能全归因于股权薪酬和租金。若相应的利润接近零或为负，直接比较金额更有用。

**利润与现金流的差额.** 为便于跨公司比较，可以用期初、期末总资产的平均数 $\bar B$ 作分母，衡量[[accrual-accounting|应计项目]]的相对大小。
$$
\frac{N-C}{\bar B}.
$$
上例中，存货增加占用了现金。若销售也在增长、存货周转天数稳定，零售商可能在为更多订单备货。若期后不得不大幅降价才能卖掉存货，就要重新估计这些商品能带来的毛利。

## 关联

**其他核查线索.** [[accounts-receivable|应收账款]]和合同资产的增速持续高于收入增速，可以查结算条款、账龄和期后收款。若销售集中在季末，还应核对交货条件和次季退货、折让。[[cross-company-triangulation|跨公司三表印证]]可以利用供应商出货和客户采购资料，但客户的采购总额无法证实某一笔销售。

遇到大额现金与高息短债并存，可先核实现金的币种、存放地点和使用限制。若公司长期把已投产的生产线列为在建工程，要核实它何时达到预定可使用状态，查明折旧是否少计。临近年报披露时更换审计师，可以查更换原因、与前任审计师的分歧和历年[[audit-opinion|审计意见]]。

# earnings quality and Non-GAAP reconciliation

A retailer has closed loss-making stores for five years running. Each year it adds closure costs back when reporting adjusted net income. If more closures are planned, how useful is that profit figure in forecasting next year’s earnings?

Even for the current year, it matters how much the company actually paid. Suppose it paid the closure costs in full. Adding them back increases adjusted profit, but the payment still reduces operating cash flow.

## Definition

Here **earnings quality** concerns how well reported earnings reflect sustainable earning power and how much cash the business can realize from those earnings.

A company reporting under US generally accepted accounting principles (GAAP) may also present adjusted net income that excludes selected expenses or gains. A **non-GAAP reconciliation** identifies the differences between the supplementary measure and the most directly comparable GAAP measure.

Under Rule 100 of Regulation G, when a covered issuer publicly discloses material information containing a historical non-GAAP measure, it must also present the most directly comparable GAAP measure and quantify the differences.

## Examples

**Store closures.** Suppose the retailer has revenue of 2,000 and US GAAP net income of 80 for the year. All amounts are in USD millions. It has only common stock outstanding and no noncontrolling interests.

Management excludes equity-settled [[stock-based-compensation|stock-based compensation]], amortization of acquired customer relationships and store closure costs paid in full this year. Assume a tax rate of $25\%$ on all three adjustments. The retailer also paid 90 to build up inventory. All other adjustments from net income to operating cash flow net to zero.

![From net income of 80, management adds 100 of equity awards, 70 of amortization and 70 of closure costs and subtracts a tax effect of 60 to reach 260. Operating cash flow adds back the first two expenses and deducts 90 for inventory, giving 160.](#fig-1)
*The two reconciliations start from US GAAP net income. The zero for closures on the right means no adjustment is needed. Amounts in USD millions.*

Closure costs reduced both net income and cash, so they require no adjustment under the indirect method.

Both calculations add back stock-based compensation and amortization, but for different reasons. Management chose to exclude them from adjusted earnings. In the cash flow statement the add-back reverses expenses that reduced earnings without a current cash outflow.

**Valuation.** At a year-end market capitalization of 3,900, the two price-to-earnings (P/E) ratios are
$$
\begin{aligned}
\text{GAAP P/E}&=3{,}900/80=48.75,\\
\text{Adjusted P/E}&=3{,}900/260=15.
\end{aligned}
$$
If more closures are planned, the forecast needs an estimate of their cost. To assess the other two adjustments, examine plans for new equity awards and the annual cost of retaining customers. Count retention costs already in selling expenses only once.

## Properties

**Size of the adjustment.** Let $N$ and $A$ denote GAAP and adjusted net income for the same period attributable to the same owners. Let $R$ denote revenue. Here we measure the adjustment by the difference between the two net margins.
$$
\delta=\frac{A-N}{R}
=\frac{260-80}{2{,}000}=9\%.
$$
The adjustments raise the margin by 9 percentage points. In Question 102.11, the US Securities and Exchange Commission’s Division of Corporation Finance advises issuers to show and explain the tax effect separately.

**Recurring expenses.** Questions 100.01 and 102.03 distinguish adjusting for an expense from describing it as nonrecurring. An issuer may be able to adjust for an expense even when it cannot describe it as a one-time cost. Excluding a normal, recurring cash expense necessary to run the business can, however, be misleading.

**Cash conversion.** For this ratio, take $N$ to be consolidated net income and $C$ to be [[operating-cash-flow|net cash provided by operating activities]] for the same group. Over several years, use cumulative amounts.
$$
\begin{aligned}
\text{One year}&=\frac{C}{N}=\frac{160}{80}=2,\\
\text{Several years}&=\frac{\sum_t C_t}{\sum_t N_t}.
\end{aligned}
$$
The high cash conversion ratio reflects an add-back of 100 in noncash compensation. Retaining employees may still require new awards every year.

**Allowing for equity awards and rent.** To compare with adjusted earnings, suppose we use that expense $S$ as a proxy for the cost of recurring grants and deduct [[lease-accounting|lease payments]] $L$ classified as financing. Assume the retailer paid 10 in finance lease principal. We define
$$
\begin{aligned}
\eta&=\frac{C-S-L}{A}\\
&=\frac{160-100-10}{260}\approx19.2\%.
\end{aligned}
$$
The denominator has also changed to adjusted earnings. The difference between the ratios therefore reflects more than the cost of equity awards and lease payments. If the relevant earnings are near zero or negative, compare the amounts directly.

**Earnings and operating cash flow.** One way to compare [[accrual-accounting|accruals]] across companies is to scale the difference by average total assets $\bar B$, using opening and closing balances.
$$
\frac{N-C}{\bar B}.
$$
The retailer’s inventory buildup tied up cash. Rising sales and stable days in inventory would be consistent with stocking up for new orders. If the retailer subsequently has to offer steep discounts to sell the goods, revise the gross profit expected on those sales.

## Connections

**Other evidence.** If [[accounts-receivable|receivables]] and contract assets repeatedly outgrow sales, check payment terms, aging and subsequent collections. For sales concentrated at quarter-end, examine delivery terms, returns and credits in the next quarter. [[cross-company-triangulation|Comparing companies’ statements]] may turn up shipment and purchase data, though a customer’s total purchases cannot verify an individual sale.

If cash balances are high alongside expensive short-term debt, check currencies, location and restrictions on use. If a production line is already operating but remains in construction in progress, check when it was ready for use and whether depreciation started late. If auditors change shortly before filing, examine the reasons, any disagreements with the outgoing firm and prior [[audit-opinion|audit opinions]].

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[every node/.style={font=\small},x=1cm,y=1cm]
\definecolor{sea}{HTML}{176455}
\definecolor{rust}{HTML}{92351D}
\draw[rounded corners=3pt,fill=black!4,draw=black!50] (0,0) rectangle (7.8,.68);
\node at (3.9,.34) {\textbf{按美国准则编报的净利润}\quad $80$};
\draw[->,>=Stealth,rust,thick] (2,0)--(2,-.47);
\draw[->,>=Stealth,sea,thick] (5.8,0)--(5.8,-.47);
\draw[rounded corners=3pt,fill=orange!7,draw=rust] (0,-.5) rectangle (3.77,-4.13);
\draw[rounded corners=3pt,fill=teal!6,draw=sea] (4.03,-.5) rectangle (7.8,-4.13);
\node[text=rust] at (1.885,-.86) {\textbf{公司调节}};
\node[text=sea] at (5.915,-.86) {\textbf{现金流量表}};
\node[anchor=west] at (0.03,-1.46) {股份支付};
\node[anchor=east] at (3.74,-1.46) {$+100$};
\node[anchor=west] at (4.06,-1.46) {股份支付};
\node[anchor=east] at (7.77,-1.46) {$+100$};
\node[anchor=west] at (0.03,-1.95) {客户关系摊销};
\node[anchor=east] at (3.74,-1.95) {$+70$};
\node[anchor=west] at (4.06,-1.95) {客户关系摊销};
\node[anchor=east] at (7.77,-1.95) {$+70$};
\node[anchor=west] at (0.03,-2.44) {关店费};
\node[anchor=east] at (3.74,-2.44) {$+70$};
\node[anchor=west] at (4.06,-2.44) {关店费};
\node[anchor=east] at (7.77,-2.44) {$0$};
\node[anchor=west] at (0.03,-2.93) {所得税影响};
\node[anchor=east] at (3.74,-2.93) {$-60$};
\node[anchor=west] at (4.06,-2.93) {存货增加};
\node[anchor=east] at (7.77,-2.93) {$-90$};
\draw[rust] (.12,-3.22)--(3.65,-3.22);
\draw[sea] (4.15,-3.22)--(7.68,-3.22);
\node[anchor=west] at (.03,-3.67) {\textbf{调整后净利润}};
\node[anchor=east] at (3.74,-3.67) {$260$};
\node[anchor=west] at (4.06,-3.67) {\textbf{经营现金流}};
\node[anchor=east] at (7.77,-3.67) {$160$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[every node/.style={font=\small},x=1cm,y=1cm]
\definecolor{sea}{HTML}{176455}
\definecolor{rust}{HTML}{92351D}
\draw[rounded corners=3pt,fill=black!4,draw=black!50] (0,0) rectangle (7.8,.68);
\node at (3.9,.34) {\textbf{US GAAP net income}\quad $80$};
\draw[->,>=Stealth,rust,thick] (2,0)--(2,-.47);
\draw[->,>=Stealth,sea,thick] (5.8,0)--(5.8,-.47);
\draw[rounded corners=3pt,fill=orange!7,draw=rust] (0,-.5) rectangle (3.77,-4.13);
\draw[rounded corners=3pt,fill=teal!6,draw=sea] (4.03,-.5) rectangle (7.8,-4.13);
\node[text=rust] at (1.885,-.86) {\textbf{Company adjustments}};
\node[text=sea] at (5.915,-.86) {\textbf{Cash flow statement}};
\node[anchor=west] at (0.03,-1.46) {Equity awards};
\node[anchor=east] at (3.74,-1.46) {$+100$};
\node[anchor=west] at (4.06,-1.46) {Equity awards};
\node[anchor=east] at (7.77,-1.46) {$+100$};
\node[anchor=west] at (0.03,-1.95) {Amortization};
\node[anchor=east] at (3.74,-1.95) {$+70$};
\node[anchor=west] at (4.06,-1.95) {Amortization};
\node[anchor=east] at (7.77,-1.95) {$+70$};
\node[anchor=west] at (0.03,-2.44) {Closures};
\node[anchor=east] at (3.74,-2.44) {$+70$};
\node[anchor=west] at (4.06,-2.44) {Closures};
\node[anchor=east] at (7.77,-2.44) {$0$};
\node[anchor=west] at (0.03,-2.93) {Tax effect};
\node[anchor=east] at (3.74,-2.93) {$-60$};
\node[anchor=west] at (4.06,-2.93) {Inventory rise};
\node[anchor=east] at (7.77,-2.93) {$-90$};
\draw[rust] (.12,-3.22)--(3.65,-3.22);
\draw[sea] (4.15,-3.22)--(7.68,-3.22);
\node[anchor=west] at (.03,-3.67) {\textbf{Adjusted profit}};
\node[anchor=east] at (3.74,-3.67) {$260$};
\node[anchor=west] at (4.06,-3.67) {\textbf{Cash from ops.}};
\node[anchor=east] at (7.77,-3.67) {$160$};
\end{tikzpicture}
```
