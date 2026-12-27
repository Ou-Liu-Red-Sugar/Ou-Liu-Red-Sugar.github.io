+++
order = 10
catalog_order = 519
related = ["capitalization-expensing", "audit-opinion", "accrual-accounting", "free-cash-flow", "stock-based-compensation", "goodwill-and-impairment", "lease-accounting", "cross-company-triangulation"]
aliases = ["Non-GAAP 调节", "盈余质量"]
keywords = ["经调整净利润", "盈利现金转化率", "净现比", "调整后净利润", "adjusted net income", "cash conversion ratio"]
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

一家零售商连续五年都在关闭亏损门店。每年公布调整后净利润时，公司都会把当年的关店费加回来。对一家门店来说，关店只发生一次。对这家零售商来说，这笔费用却年年都有。要是明年还得关一批店，能直接拿调整后净利润来预测明年的盈利吗？

## 定义

**两张表上的关店费.**

判断**盈利质量**，除了看利润能否持续，还要看这些利润能带来多少现金。明年还得关多少家店，会影响我们对未来利润的估计。今年的关店费付了多少，则关系到今年的经营现金流。

假设这家零售商按美国公认会计原则（US GAAP）编报的[[net-income|净利润]]为 80，公司另行公布的调整后净利润为 260。下文金额均以 M 美元计。

要知道这两个数字为什么相差这么多，可以查公司的 **Non-GAAP 调节**表。它列明了调整后净利润这项补充指标与最直接可比的准则指标之间的差异。下图把这份表和[[cash-flow-statement|现金流量表]]并排列出。两边都从 80 算起，关店费却只在左栏加回。

![从净利润 80 出发，公司加回股份支付 100、客户关系摊销 70 和关店费 70，扣除相应所得税影响 60，得到调整后净利润 260。按间接法，只加回前两项非现金费用，再扣除存货增加 90，得到经营现金流量净额 160。](#fig-1)
*左栏按管理层选定的口径计算调整后净利润，右栏用间接法计算经营活动现金流量净额。金额单位为 M 美元。*

右栏的 0 表示无须调整。假设这 70 全是当年付清的遣散费，既减少了当年利润，也减少了当年现金。从净利润出发计算经营现金流，这笔钱已经扣过了。

## 例子

**同一家公司，两种市盈率.**

投资者用哪一个利润数，也会影响对股价高低的判断。假设公司只有普通股，没有[[noncontrolling-interest|非控股权益]]，年末总市值为 3,900。按当年准则净利润和调整后净利润计算的[[price-earnings-ratio|市盈率]]（P/E）分别为
$$
\begin{aligned}
\mathrm{P/E}_{\mathrm{GAAP}}&=3{,}900/80=48.75,\\
\mathrm{P/E}_{\text{调整后}}&=3{,}900/260=15.
\end{aligned}
$$

市盈率降到 15 倍，是因为计算时换用了更高的利润数，股价并没有变。若公司已计划关闭下一批门店，用调整后净利润预测明年盈利时，还得扣掉预计的关店费。

## 性质

**经营现金流为什么超过净利润.**

回看图的右栏。零售商用股权支付了部分薪酬，还要摊销收购时确认为无形资产的客户关系。[[stock-based-compensation|股份支付]]费用和摊销费合计 170。这两项费用都减少了利润，却无须当期付现，所以要加回来。

另一方面，零售商为增加[[inventory|存货]]多付了 90。新进的货还没有卖出，货款却已经付了。假设其他调节项目合计为零，[[operating-cash-flow|经营活动现金流量净额]]就比净利润多出 80。

## 关联

**期后的销售和回款.**

这批新增存货能卖出去吗？若销售也在增长、[[days-inventory-outstanding|存货周转天数]]稳定，零售商可能在为更多订单备货。若期后不得不大幅降价才能卖掉存货，就要重新估计这些商品能带来的毛利。

货卖出去以后，还要看货款能不能收回来。若[[accounts-receivable|应收账款]]和合同资产持续比收入增长得快，可以核对结算条款、账龄和期后收款。

## 补充

### 公司怎样从 80 调到 260

除了关店费，管理层还剔除了股份支付费用和客户关系摊销费。假设三项费用的适用税率都是 $25\%$。加回费用会提高税前利润，相应的所得税也要调增。
$$
\begin{aligned}
\text{税前调整}&=100+70+70=240,\\
\text{所得税影响}&=240\times25\%=60,\\
\text{调整后净利润}&=80+240-60=260.
\end{aligned}
$$
美国证券交易委员会（SEC）公司融资部在问答 102.11 中指出，调节盈利指标时应单列并解释所得税影响。

### 能把关店费称为一次性费用吗

按美国 Regulation G 第 100 条，适用该规定的公司公开披露重大信息时，若使用反映历史业绩的 Non-GAAP 指标，就要同时列出最直接可比的准则指标，并定量说明差异。

能不能把一笔费用称为“一次性费用”，和能不能在调节表里把它加回来，是两个问题。按 SEC 公司融资部问答 102.03，即使前一种说法不成立，公司仍可能在符合规定的情况下作调整。问答 100.01 还指出，剔除日常经营所必需、反复发生的付现费用，可能误导读者。

### 两项非现金费用对预测的影响

公司明年还打算向员工授予多少股权？为了留住收购带来的客户，每年又要花多少钱？如果这笔客户维护支出已计入销售费用，估算未来利润时就无须再扣一次。

### 净利率相差几个百分点

假设本例营业收入 $R$ 为 2,000。把同一期间、相同归属范围的准则净利润 $N$ 和调整后净利润 $A$ 分别与收入相比，两种[[net-profit-margin|净利率]]之差为
$$
\frac{A-N}{R}=\frac{260-80}{2{,}000}=9\%.
$$
调整前的净利率为 4%，调整后为 13%，相差 9 个百分点。

### 净现比和调整后利润的现金转化率

每一元净利润对应多少经营现金流？取同一合并范围的经营活动现金流量净额 $C$ 和净利润 $N$。考察多年时，用同一期间的两项累计数计算净现比。
$$
\begin{aligned}
\text{单年净现比}&=\frac{C}{N}=\frac{160}{80}=2,\\
\text{多年净现比}&=\frac{\sum_t C_t}{\sum_t N_t}.
\end{aligned}
$$
本例中，每一美元准则净利润对应两美元经营现金流。若改用公司披露的调整后净利润 $A$ 作分母，经营现金流一分没变，对应的比率却只有
$$
\frac{C}{A}=\frac{160}{260}\approx61.5\%.
$$
若分母接近零或为负，直接比较金额更有用。

### 扣除股权薪酬和租赁还本后的估计

经营现金流 $C$ 为 160，调整后净利润 $A$ 为 260。两者相比为 61.5%。如果公司为了留住员工每年都要授予股权，可以用股份支付费用 $S=100$ 估计原股东承担的这项成本。公司还支付了融资租赁本金 $L=10$。这笔[[lease-accounting|租赁付款]]列入筹资活动，经营现金流里没有扣。把这两项从经营现金流中扣除，得到一项供估值参考的比率
$$
\begin{aligned}
\frac{C-S-L}{A}
&=\frac{160-100-10}{260}\\
&\approx19.2\%.
\end{aligned}
$$
在扣除的两项中，只有租赁还本是当年付出去的钱。

### 应计项目占平均总资产的比重

设同一合并范围内的净利润为 $N$，经营活动现金流量净额为 $C$，期初、期末总资产的平均数为 $\bar B$。要比较资产规模不同的公司，可以计算[[accrual-accounting|应计项目]]占平均总资产的比重
$$
\frac{N-C}{\bar B}.
$$
本例的分子为 $80-160=-80$。

### 在 NVIDIA 年报中查找非现金费用

NVIDIA（`NVDA`）2026 财年于 1 月 25 日结束。在该财年 `10-K` 的合并现金流量表中，净利润下方就是调节项目。要找股份支付费用和折旧摊销，可以分别查 Stock-based compensation expense 和 Depreciation and amortization 两行。

### 销售集中在季末时怎样核对

先核对交货条件和次季退货、折让。[[cross-company-triangulation|跨公司三表印证]]可以利用供应商出货和客户采购资料，但客户的采购总额无法证实某一笔销售。

### 现金、在建工程和审计师变更

遇到大额现金与高息短债并存，可先核实现金的币种、存放地点和使用限制。若公司长期把已投产的生产线列为在建工程，要核实它何时达到预定可使用状态，查明[[depreciation-amortization|折旧]]是否少计。

若公司临近年报披露才更换审计师，可以查更换原因、公司与前任审计师有无分歧，以及历年的[[audit-opinion|审计意见]]。

# earnings quality and Non-GAAP reconciliation

A retailer has closed loss-making stores for five years running. Each year it adds closure costs back when reporting adjusted net income. Closing a particular store is a one-time event. For the retailer as a whole, the cost recurs every year. If more closures are planned, how useful is adjusted net income as a forecast of next year’s earnings?

## Definition

**One expense, two reconciliations.**

To assess **earnings quality**, consider both the profit a business can sustain and the cash it can generate from that profit. Future closures matter for the earnings forecast. What matters for this year’s operating cash flow is how much the retailer has already paid.

Suppose the retailer reports [[net-income|net income]] of 80 under US generally accepted accounting principles (GAAP) and adjusted net income of 260. All amounts are in USD millions.

A **non-GAAP reconciliation** identifies the differences between the supplementary measure and the most directly comparable GAAP measure. Compare it with the [[cash-flow-statement|statement of cash flows]]. Both calculations start at 80, but only the one on the left adds back the cost of closing stores.

![From net income of 80, management adds 100 of equity awards, 70 of amortization and 70 of closure costs and subtracts a tax effect of 60 to reach 260. Operating cash flow adds back the first two expenses and deducts 90 for inventory, giving 160.](#fig-1)
*Management’s reconciliation to adjusted net income is on the left. The right side shows operating cash flow under the indirect method. Amounts in USD millions.*

The zero on the right means that no further adjustment is needed. Suppose the entire 70 went to severance payments made this year. The expense reduced earnings, and the company paid the employees in the same period. Starting from net income already captures the payment.

## Examples

**Two earnings multiples for one stock.**

The earnings figure we choose affects how expensive the shares look. Suppose the retailer has only common stock outstanding and no [[noncontrolling-interest|noncontrolling interests]]. At a year-end market capitalization of 3,900, the two [[price-earnings-ratio|price-to-earnings]] (P/E) ratios based on that year’s results are
$$
\begin{aligned}
\text{GAAP P/E}&=3{,}900/80=48.75,\\
\text{Adjusted P/E}&=3{,}900/260=15.
\end{aligned}
$$
The lower multiple comes from using a larger earnings figure at the same market price. If the retailer plans more closures, next year’s earnings forecast still needs to include their expected cost.

## Properties

**Why operating cash flow exceeds net income.**

Return to the right-hand column. The retailer paid part of its compensation in equity and recorded amortization on customer relationships it acquired in a business combination. Together, [[stock-based-compensation|stock-based compensation]] and amortization reduced profit by 170 without using cash, so the company adds both back.

The retailer also spent 90 on additional [[inventory|inventory]]. That cash went out before the goods were sold. If all other adjustments net to zero, [[operating-cash-flow|net cash provided by operating activities]] exceeds net income by 80.

## Connections

**Subsequent sales and collections.**

How readily can the retailer sell that inventory? Rising sales and stable [[days-inventory-outstanding|days in inventory]] would be consistent with stocking up for new orders. If the retailer subsequently has to offer steep discounts to sell the goods, revise the gross profit expected on those sales.

Once the retailer has sold the goods, can it collect the money? If [[accounts-receivable|receivables]] and contract assets repeatedly outgrow sales, check payment terms, aging and subsequent collections.

## Supplements

### How management gets from 80 to 260

Management excludes stock-based compensation and amortization of customer relationships as well as closure costs. Adding these expenses back increases pretax profit. Assume the same $25\%$ tax rate applies to all three adjustments.
$$
\begin{aligned}
\text{Add-backs}&=100+70+70=240,\\
\text{Tax effect}&=240\times25\%=60,\\
\text{Adjusted profit}&=80+240-60=260.
\end{aligned}
$$
In Question 102.11, the US Securities and Exchange Commission’s Division of Corporation Finance advises issuers to show and explain the tax effect separately.

### Can the retailer call a closure a one-time expense?

Under Rule 100 of Regulation G, when a covered issuer publicly discloses material information containing a historical non-GAAP measure, it must also present the most directly comparable GAAP measure and quantify the differences.

In Questions 100.01 and 102.03, the SEC’s Division of Corporation Finance distinguishes adjusting for an expense from describing it as nonrecurring. An issuer may be able to adjust for an expense even when it cannot describe it as a one-time cost. Excluding a normal, recurring cash expense necessary to run the business can, however, be misleading.

### What the noncash charges mean for forecasts

To forecast earnings, examine plans for new equity awards and the annual cost of retaining the customers acquired in the deal. Count retention costs already in selling expenses only once.

### The impact on net profit margins

Suppose the retailer has revenue $R$ of 2,000. Compare GAAP net income $N$ and adjusted net income $A$ for the same period and the same owners. The difference between the two [[net-profit-margin|net profit margins]] is
$$
\frac{A-N}{R}=\frac{260-80}{2{,}000}=9\%.
$$
The adjustments raise the margin from 4% to 13%, an increase of 9 percentage points.

### Cash conversion using GAAP and adjusted earnings

To measure cash flow per dollar of earnings, take $N$ to be consolidated net income and $C$ to be net cash provided by operating activities for the same group. Over several years, use cumulative amounts.
$$
\begin{aligned}
\text{One year}&=\frac{C}{N}=\frac{160}{80}=2,\\
\text{Several years}&=\frac{\sum_t C_t}{\sum_t N_t}.
\end{aligned}
$$
Each dollar of GAAP net income corresponds to two dollars of operating cash flow. Keep operating cash flow unchanged and switch the denominator to adjusted net income $A$. The ratio becomes
$$
\frac{C}{A}=\frac{160}{260}\approx61.5\%.
$$
If the relevant earnings are near zero or negative, compare the amounts directly.

### Allowing for equity awards and lease principal

Operating cash flow $C$ of 160 is about 61.5% of adjusted net income $A$ of 260. To retain staff the retailer may need to issue new equity awards each year. We use the expense $S=100$ to estimate that cost to existing shareholders. The retailer also paid $L=10$ in finance lease principal. It reported this [[lease-accounting|lease payment]] as a financing outflow. Deducting both amounts from operating cash flow gives an alternative ratio for valuation purposes.
$$
\begin{aligned}
\frac{C-S-L}{A}
&=\frac{160-100-10}{260}\\
&\approx19.2\%.
\end{aligned}
$$
Of the two deductions, only the lease principal required a cash payment this year.

### Accruals relative to average assets

Let $N$ denote consolidated net income and $C$ operating cash flow for the same group. One way to compare [[accrual-accounting|accruals]] across companies is to scale the difference by average total assets $\bar B$, using opening and closing balances.
$$
\frac{N-C}{\bar B}.
$$
In this example, $N-C=80-160=-80$.

### Finding noncash charges in NVIDIA’s annual report

In the `10-K` for the year ended January 25, 2026, NVIDIA (`NVDA`) lists the adjustments just below net income in its consolidated statements of cash flows. Look for the lines headed Stock-based compensation expense and Depreciation and amortization.

### Sales concentrated at quarter-end

For sales concentrated at quarter-end, examine delivery terms, returns and credits in the next quarter. [[cross-company-triangulation|Comparing companies’ statements]] may turn up shipment and purchase data, though a customer’s total purchases cannot verify an individual sale.

### Cash, construction in progress and changes of auditor

If cash balances are high alongside expensive short-term debt, check currencies, location and restrictions on use. If a production line is already operating but remains in construction in progress, check when it was ready for use and whether [[depreciation-amortization|depreciation]] started late.

If auditors change shortly before filing, examine the reasons, any disagreements with the outgoing firm and prior [[audit-opinion|audit opinions]].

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
