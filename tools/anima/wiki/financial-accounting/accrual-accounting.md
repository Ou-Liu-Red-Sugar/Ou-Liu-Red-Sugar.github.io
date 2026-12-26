+++
order = 2
catalog_order = 511
related = ["cash-basis", "revenue-recognition", "double-entry-bookkeeping", "three-statement-linkage", "deferred-revenue", "working-capital", "earnings-quality"]
aliases = ["应计制"]
keywords = ["收入确认与配比原则", "应计项目"]
passages = [
  { url = "/zh/notebook/revenue-collections-working-capital/#nb-e02-working-capital-cycle", order = 259 },
  { url = "/zh/notebook/three-financial-statements/#nb-e01-walkthrough", order = 307 },
  { url = "/zh/accounting/accounting-boundaries-three-jurisdictions/#ac-01-assumptions", order = 322 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/three-financial-statements/"
zh = "NB-E01 · 三张财报与经营活动"
en = "NB-E01 · Three Statements and Operations"

[[sources]]
collection = "notebook"
url = "/zh/notebook/revenue-collections-working-capital/"
zh = "NB-E02 · 收入、回款与营运资本"
en = "NB-E02 · Revenue, Collections and Working Capital"
+++

# 权责发生制

工厂接到一台设备的订单，第一季度付钱备料，第二季度交货，第三季度才收到货款。假如客户在交货时取得设备的控制权，工厂就把这笔销售的收入和成本都记在第二季度。恰好在这个季度，工厂既没付材料款，也没收货款。

要判断一笔销售给哪一期带来了利润，先得看工厂何时履行了交货义务。这是**权责发生制**在销售业务中的应用。

## 定义

**权责发生制**是按交易和事项对各期财务状况和经营成果的影响，确定资产、负债、收入和费用等应在哪一期确认的会计基础。相关的现金收付可以发生在同一期，也可以提前或推后。中国《企业会计准则——基本准则》第九条规定，企业应以权责发生制为基础进行会计确认、计量和报告。

## 例子

假设设备售价为 100，材料成本为 60，金额以 M 美元计。整笔订单只涉及这一台设备，不计其他成本、费用和税款。

工厂付钱买来零部件，手里的现金换成了[[inventory|存货]]。这些零部件装进设备后，成本仍留在存货里。等到交货、控制权转给客户时，工厂才[[revenue-recognition|确认收入]]，并把设备的账面价值转为[[cost-of-goods-sold|销售成本]]。

此时工厂已取得无条件收款权，账上多了一笔[[accounts-receivable|应收账款]]。第三季度客户如约付款，这笔应收账款转为现金，工厂无须再次确认收入。下图对照这笔订单各季的[[net-income|净利润]]（net income，`NI`）与[[operating-cash-flow|经营活动现金流量净额]]（operating cash flow，`OCF`）。

![第一季度备料付现 60，第二季度交货获利 40，第三季度收到 100。净利润减经营现金流依次为 60、40 和负 100。](#fig-1)
*工厂的一笔销售（单位为 M 美元）。付款、交货和收款分属三个季度，收入和销售成本都在交货时确认。*

第三季度末，存货已经售出，货款也已收齐。材料款和货款都列入经营活动，所以三季累计利润恰好等于经营现金净流入。

## 性质

**利润与经营现金流的差额.** 分析财报时，可以用同一期间的两项数据估算应计项目。本文采用
$$
\mathrm{Accruals}_t=\mathrm{NI}_t-\mathrm{OCF}_t.
$$
这笔订单各季的差额能相互抵消。若工厂另付 60 买入自用办公设备，购置款就列入投资活动。设设备报废时无残值，使用期间的[[depreciation-amortization|折旧]]全计入管理费用。不计税费，单看这项购置和折旧，累计净利润比累计经营现金流少 60。

**按履约进度确认收入.** 工厂出售的设备如果在制造过程中就由客户控制，工厂便在制造期间逐步确认收入。按时点和按时段确认收入的条件见《企业会计准则第 14 号——收入》第十一至十三条。国际财务报告准则和美国会计准则中的相应规定见 [[accounting-standards|`IFRS 15`]] 第 35、38 段和 `ASC 606-10-25-27`、`606-10-25-30`。

假设成本投入能如实反映履约进度。设该项履约义务分得的交易价格为 $P$，截至本期末可计入进度的成本为 $C_t$，相同口径的最新预计总成本为 $C^*$，以前各期累计确认的收入为 $R_{<t}$。本期收入为
$$
R_t=P\,\frac{C_t}{C^*}-R_{<t}.
$$
仍按售价 100 计算。已投入 30 时，如果预计总成本由 60 上调为 75，按新进度计算的累计收入就从 50 降至 40。Boeing（`BA`）在 2024 年报的长期合同会计政策中说明，收入和成本估计变动的累计影响计入修订估计的当期。

## 关联

用间接法把利润调节为经营现金流时，可以沿[[cash-flow-statement|现金流量表]]的调节项目查找差额。若应收账款增加，判断[[earnings-quality|盈利质量]]要看账龄和期后回款。若差额主要来自折旧，就要看设备的预计使用年限和更新支出。

**应计异象.** Sloan（1996）研究的样本中，利润的应计部分不如现金流部分持久，股价也没有及时充分反映这种差异。他用调整后的营运资本变动扣除折旧和摊销，估算营业利润中的应计部分，与本文直接取两项报表数字之差的口径不同。

# accrual accounting

A manufacturer pays for parts in the first quarter, delivers a machine in the second and collects payment in the third. If control passes on delivery, the sale and its cost both enter second-quarter earnings. That is the one quarter in which the manufacturer neither pays for parts nor collects from the customer.

To decide when the sale contributes to profit, the manufacturer first asks when it fulfilled its obligation to deliver. This is **accrual accounting** applied to a sale.

## Definition

Under **accrual accounting**, a business recognizes the effects of transactions and other events on its assets, liabilities, income and expenses in the periods in which those effects arise. Cash may change hands in the same period, earlier or later. Article 9 of China's Basic Standard for Business Enterprises requires accrual accounting for recognition, measurement and reporting.

## Examples

Suppose the machine sells for 100 and its parts cost 60, in millions of US dollars. The contract covers only this machine. Ignore all other costs and taxes.

Buying the parts converts cash into [[inventory|inventory]]. Their cost stays in inventory as the manufacturer assembles the machine. On delivery, control passes to the customer. The manufacturer then [[revenue-recognition|recognizes revenue]] and charges the machine's carrying amount to [[cost-of-goods-sold|cost of goods sold]].

The manufacturer now has an unconditional right to payment and records a [[accounts-receivable|receivable]]. When the customer pays as agreed in the third quarter, cash replaces the receivable. The seller has no further revenue to recognize. The timeline compares quarterly [[net-income|net income]] (`NI`) and [[operating-cash-flow|operating cash flow]] (`OCF`) for this order.

![The seller pays 60 for parts in Q1, earns 40 on delivery in Q2 and collects 100 in Q3. Net income less operating cash flow is 60, 40 and minus 100, respectively.](#fig-1)
*One sale, in millions of US dollars. The cash payments fall on either side of the quarter in which the seller recognizes revenue and cost of sales.*

By the end of the third quarter, the inventory has been sold and the bill paid in full. Both the purchase and the collection count as operating cash flows, so cumulative profit equals the net operating cash inflow.

## Properties

**The gap between earnings and operating cash flow.** Here we estimate accruals for period $t$ as follows.
$$
\mathrm{Accruals}_t=\mathrm{NI}_t-\mathrm{OCF}_t.
$$
The quarterly differences offset for this order. In a separate transaction, suppose the manufacturer pays 60 for office equipment for its own use. The purchase is an investing outflow. Assume zero residual value and charge all depreciation to administrative expenses. Ignoring taxes, the purchase and [[depreciation-amortization|depreciation]] alone leave cumulative net income 60 below cumulative operating cash flow.

**Revenue over time.** Suppose the customer controls the machine as the manufacturer builds it. Revenue now accrues during production. For the timing criteria, see China's Accounting Standard for Business Enterprises No. 14, articles 11–13, [[accounting-standards|`IFRS 15`]], paragraphs 35 and 38, and `ASC 606-10-25-27` and `606-10-25-30`.

Suppose costs incurred faithfully measure progress. Let $P$ be the price allocated to this obligation, $C_t$ eligible costs to date, $C^*$ the latest estimate of total eligible costs and $R_{<t}$ revenue recognized in prior periods. Revenue for the period is
$$
R_t=P\,\frac{C_t}{C^*}-R_{<t}.
$$
At the same price of 100 and costs to date of 30, revising total estimated costs from 60 to 75 reduces cumulative revenue from 50 to 40. In its 2024 Form 10-K, Boeing (`BA`) explains that it records the cumulative effect of changes in revenue and cost estimates for long-term contracts in the period of revision.

## Connections

The indirect reconciliation in the [[cash-flow-statement|statement of cash flows]] helps locate the gap. To evaluate [[earnings-quality|earnings quality]] when receivables rise, inspect their age and subsequent collections. If depreciation accounts for much of the gap, examine expected useful lives and replacement spending.

**Accrual anomaly.** In Sloan's 1996 study, the accrual component of earnings was less persistent than the cash flow component, and prices did not fully anticipate this difference. Sloan estimated accruals in operating income from adjusted changes in working capital less depreciation and amortization. His measure differs from the simple difference used here.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[>=Stealth, every node/.style={font=\small}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \draw[->,black!70,line width=0.7pt] (0.24,0) -- (7.39,0);
  \foreach \x/\q/\ev in {1.3/Q1/{付款备料},3.8/Q2/{交付设备},6.3/Q3/{收回货款}} {
    \draw[black!65] (\x,-0.1) -- (\x,0.1);
    \node[above=1pt,align=center] at (\x,0.1) {\textbf{\q}\\[1pt]\ev};
  }
  \node[draw=sea,fill=teal!8,rounded corners=3pt,minimum width=2.34cm,minimum height=1.04cm,align=center] at (1.3,-0.78) {$\mathrm{NI}=0$\\[1pt]$\mathrm{OCF}=-60$};
  \node[draw=rust,fill=orange!9,rounded corners=3pt,minimum width=2.34cm,minimum height=1.04cm,align=center] at (3.8,-0.78) {$\mathrm{NI}=40$\\[1pt]$\mathrm{OCF}=0$};
  \node[draw=sea,fill=teal!8,rounded corners=3pt,minimum width=2.34cm,minimum height=1.04cm,align=center] at (6.3,-0.78) {$\mathrm{NI}=0$\\[1pt]$\mathrm{OCF}=100$};
  \node[text=black!80] at (3.8,-1.79) {$\sum(\mathrm{NI}-\mathrm{OCF})=60+40-100=0$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[>=Stealth, every node/.style={font=\small}]
  \definecolor{sea}{HTML}{176455}
  \definecolor{rust}{HTML}{92351D}
  \draw[->,black!70,line width=0.7pt] (0.24,0) -- (7.39,0);
  \foreach \x/\q/\ev in {1.3/Q1/{Pay for parts},3.8/Q2/{Deliver},6.3/Q3/{Collect}} {
    \draw[black!65] (\x,-0.1) -- (\x,0.1);
    \node[above=1pt,align=center] at (\x,0.1) {\textbf{\q}\\[1pt]\ev};
  }
  \node[draw=sea,fill=teal!8,rounded corners=3pt,minimum width=2.34cm,minimum height=1.04cm,align=center] at (1.3,-0.78) {$\mathrm{NI}=0$\\[1pt]$\mathrm{OCF}=-60$};
  \node[draw=rust,fill=orange!9,rounded corners=3pt,minimum width=2.34cm,minimum height=1.04cm,align=center] at (3.8,-0.78) {$\mathrm{NI}=40$\\[1pt]$\mathrm{OCF}=0$};
  \node[draw=sea,fill=teal!8,rounded corners=3pt,minimum width=2.34cm,minimum height=1.04cm,align=center] at (6.3,-0.78) {$\mathrm{NI}=0$\\[1pt]$\mathrm{OCF}=100$};
  \node[text=black!80] at (3.8,-1.79) {$\sum(\mathrm{NI}-\mathrm{OCF})=60+40-100=0$};
\end{tikzpicture}
```
