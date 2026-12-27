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
[[references]]
author = "财政部"
title = "企业会计准则——基本准则（2014 年修订）"
url = "https://gs.mof.gov.cn/zhengcefagui/201407/t20140730_1119940.htm"
lang = "zh"
locators = [
  { locator = "第九条，权责发生制" },
]

[[references]]
author = "财政部"
title = "企业会计准则第 14 号——收入（2017 年修订）"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/201709/t20170907_2694006.htm"
lang = "zh"
locators = [
  { locator = "第十一至十三条、第四十一条，履约进度与收款权" },
]

[[references]]
author = "IFRS Foundation"
title = "IFRS 15 Revenue from Contracts with Customers"
url = "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/"
lang = "en"
locators = [
  { locator = "About · transfer of control and progress over time" },
]

[[references]]
author = "FASB"
title = "ASU 2014-09 · Revenue from Contracts with Customers"
url = "https://storage.fasb.org/ASU%202014-09_Section%20A.pdf"
lang = "en"
locators = [
  { locator = "606-10-25-27 to 25-31", page = 34 },
]

[[references]]
author = "The Boeing Company"
title = "2024 Form 10-K"
url = "https://www.sec.gov/Archives/edgar/data/12927/000001292725000015/ba-20241231.htm"
lang = "en"
locators = [
  { locator = "Long-term contracts, p. 61 · cumulative catch-up adjustments" },
]

[[references]]
author = "Richard G. Sloan"
title = "Do Stock Prices Fully Reflect Information in Accruals and Cash Flows About Future Earnings? (1996)"
url = "https://www.cuhk.edu.hk/acy2/workshop/June2009Wasley/1996TAR%29.pdf"
lang = "en"
locators = [
  { locator = "Abstract", page = 2 },
  { locator = "Definition of earnings and computation of accruals", page = 6 },
]
+++

# 权责发生制

工厂在第一季度付款买了零部件，第二季度把装好的设备交给客户，第三季度才收到货款。这笔销售的利润该算在哪一季？

假设客户在交货时取得设备的控制权。工厂就在第二季度确认销售收入，同时把这台设备的成本计入当季损益。恰好在这一季，工厂既没有付材料款，也没有收货款。

## 定义

**收入与费用的归属期.**

采用**权责发生制**时，交易或其他事项在哪一期影响企业的财务状况或经营成果，企业就在哪一期确认相应的资产、负债、收入和费用。至于相应的款项，可以在当期收付，也可以提前或推后。中国《企业会计准则——基本准则》第九条规定，企业应以权责发生制为基础进行会计确认、计量和报告。

## 例子

**一笔订单的三个季度.**

假设这台设备的售价为 100，零部件成本为 60。金额以 M 美元计，不考虑其他成本、费用和税款。

第一季度，工厂用现金买入零部件。即使已经把零部件装进设备，这 60 仍计入[[inventory|存货]]。

第二季度交货时，工厂[[revenue-recognition|确认收入]]，并把设备的账面价值转入[[cost-of-goods-sold|销售成本]]。虽然客户可以下季度再付款，工厂已经有了无条件收款权，因此同时确认[[accounts-receivable|应收账款]]。

第三季度，客户如约付款，应收账款转为现金。收款不再增加利润。把这笔订单各季的[[net-income|净利润]]（`NI`）与[[operating-cash-flow|经营活动现金流量净额]]（`OCF`）放在一起看，两者的差额在什么时候抵消？

![第一季度备料付现 60，第二季度交货获利 40，第三季度收到 100。净利润减经营现金流依次为 60、40 和负 100。](#fig-1)
*工厂的一笔销售（单位为 M 美元）。付款、交货和收款分属三个季度，收入和销售成本都在交货时确认。*

到第三季度末，两笔款项已全部结清。材料款和销售回款都属于经营活动，所以这笔订单累计带来的经营现金净流入和利润相等。

## 性质

**工厂购置自用设备.**

如果工厂买一台设备自己用，情况又会怎样？假设工厂另付 60 购入办公设备。购置款列入[[investing-cash-flow|投资活动现金流量]]，不影响当期经营现金流。

设备在使用期间的[[depreciation-amortization|折旧]]全部计入管理费用，报废时残值为零。只看购置和折旧，不计税费，即使算到设备报废，累计净利润仍因折旧减少了 60，累计经营现金流却没有变化。

## 关联

**差额的来源.**

判断[[earnings-quality|盈利质量]]时，可以从[[cash-flow-statement|现金流量表]]或附注中找到将净利润调节为经营现金流的明细。若差额主要来自应收账款增加，就接着看账龄和期后回款。若主要来自折旧，就要对照设备的预计使用年限和更新支出。

## 补充

### 按履约进度确认收入

假设合同另有约定，客户从开工起就控制着这台在建设备。这样，工厂在制造期间就要按履约进度确认收入。若成本投入能够如实反映履约进度，可以用累计投入占预计总投入的比例来衡量进度。

设分摊给这项履约义务的交易价格为 $P$，截至本期末可计入履约进度的累计成本为 $C_t$，按相同口径预计的总成本为 $C^*$，以最新估计为准。若以前各期已确认收入 $R_{<t}$，本期确认的收入为

$$
R_t=P\,\frac{C_t}{C^*}-R_{<t}.
$$

以下金额仍以 M 美元计。假设合同价为 100，工厂截至本期末的累计投入为 30，以前各期已确认收入 20。若工厂本期将预计总成本从 60 调高到 75，同样的投入所代表的完工比例就从 50% 降到了 40%。

$$
\begin{aligned}
\text{按原估计}&:\quad 100\times 50\%-20=30,\\
\text{按新估计}&:\quad 100\times 40\%-20=20.
\end{aligned}
$$

工厂本期确认收入 20，比沿用原估计少 10。Boeing（`BA`）在 2024 年报中也说明，对于按履约进度确认收入的长期合同，修订收入和成本估计的累计影响计入修订当期。

区分在某一时点和在一段时间内履约的条件，见《企业会计准则第 14 号——收入》第十一至十三条、[[accounting-standards|`IFRS 15`]] 第 35、38 段和美国 `ASC 606-10-25-27`、`606-10-25-30`。

### 应计项目的估算

分析财报时，估算第 $t$ 期应计项目的一种常用口径是

$$
\mathrm{Accruals}_t=\mathrm{NI}_t-\mathrm{OCF}_t.
$$

这项差额既可能来自收入和回款分属两期，也可能来自折旧等非现金费用。

### Sloan 的应计异象研究

Sloan（1996）研究的样本中，利润的应计部分不如现金流部分持久，股价也没有及时充分反映这种差异。他用调整后的[[working-capital|营运资本]]变动扣除折旧和摊销，估算营业利润中的应计部分，与直接用净利润减去经营现金流的口径不同。

# accrual accounting

A manufacturer pays for parts in the first quarter, delivers a machine in the second and collects payment in the third. In which quarter does the sale contribute to profit?

Suppose the customer takes control of the machine on delivery. The manufacturer recognizes both revenue and the cost of the machine in the second quarter, the one quarter in which no cash changes hands on this order.

## Definition

**When to recognize revenue and expenses.**

Under **accrual accounting**, a business recognizes the effects of transactions and other events on its assets, liabilities, income and expenses in the periods in which those effects arise. Cash may change hands in the same period, earlier or later. Article 9 of China's Basic Standard for Business Enterprises requires accrual accounting for recognition, measurement and reporting.

## Examples

**One order over three quarters.**

Suppose the machine sells for 100 and its parts cost 60. All amounts are in millions of US dollars. Ignore other costs and taxes.

In the first quarter, the manufacturer pays for the parts. Their cost stays in [[inventory|inventory]] even after they become part of the machine.

On delivery in the second quarter, the manufacturer [[revenue-recognition|recognizes revenue]] and charges the machine's carrying amount to [[cost-of-goods-sold|cost of goods sold]]. Although the customer has until next quarter to pay, the manufacturer already has an unconditional right to payment and records a [[accounts-receivable|receivable]].

In the third quarter the customer pays. Cash replaces the receivable without adding to profit. When do the quarterly differences between [[net-income|net income]] (`NI`) and [[operating-cash-flow|operating cash flow]] (`OCF`) offset each other?

![The seller pays 60 for parts in Q1, earns 40 on delivery in Q2 and collects 100 in Q3. Net income less operating cash flow is 60, 40 and minus 100, respectively.](#fig-1)
*One sale, in millions of US dollars. The manufacturer pays its supplier before it recognizes revenue and cost of sales, and collects from its customer afterward.*

By the end of the third quarter the manufacturer has paid its supplier and collected from its customer. Both payments are operating cash flows, so the net operating cash inflow over the three quarters equals the profit on the order.

## Properties

**Equipment for the company’s own use.**

Would the differences also cancel out if the manufacturer bought a machine for its own use? Suppose it pays 60 for office equipment. The purchase is an [[investing-cash-flow|investing cash outflow]] and leaves operating cash flow unchanged.

The manufacturer charges all [[depreciation-amortization|depreciation]] to administrative expenses and scraps the equipment for no proceeds at the end of its useful life. Consider just the purchase and depreciation, ignoring taxes. By the time the company retires the equipment, depreciation has reduced cumulative net income by 60. Neither transaction has affected operating cash flow.

## Connections

**Tracing the difference.**

The reconciliation of net income to operating cash flow in the [[cash-flow-statement|statement of cash flows]] or the notes helps explain the gap. To evaluate [[earnings-quality|earnings quality]] when receivables rise, review the aging schedule and subsequent collections. If depreciation accounts for much of the gap, examine expected useful lives and replacement spending.

## Supplements

### Recognizing revenue over time

Consider a different contract. The customer controls the machine as the manufacturer builds it, so the manufacturer recognizes revenue over time. When costs incurred faithfully represent progress, the manufacturer can measure progress by comparing costs to date with the latest estimate of total costs.

Let $P$ be the transaction price allocated to this performance obligation, $C_t$ the eligible costs incurred through period $t$ and $C^*$ the latest estimate of total eligible costs. If revenue recognized in prior periods totals $R_{<t}$, revenue for the current period is

$$
R_t=P\,\frac{C_t}{C^*}-R_{<t}.
$$

Suppose the contract price is 100, costs to date are 30 and revenue recognized in prior periods is 20, all in millions of US dollars. Raising the estimate of total costs from 60 to 75 reduces the estimated percentage complete from 50% to 40%.

$$
\begin{aligned}
\text{Original}&:\quad 100\times 50\%-20=30,\\
\text{Revised}&:\quad 100\times 40\%-20=20.
\end{aligned}
$$

The manufacturer recognizes 20 of revenue this period, 10 less than under the original estimate. Boeing (`BA`) describes this treatment in its 2024 Form 10-K. When Boeing recognizes revenue over time on a long-term contract, it records the cumulative effect of revised revenue and cost estimates in the period of revision.

For the distinction between performance over time and at a point in time, see China’s Accounting Standard for Business Enterprises No. 14, articles 11–13, [[accounting-standards|`IFRS 15`]], paragraphs 35 and 38, and US `ASC 606-10-25-27` and `606-10-25-30`.

### Estimating accruals

One common estimate of accruals for period $t$ is

$$
\mathrm{Accruals}_t=\mathrm{NI}_t-\mathrm{OCF}_t.
$$

The difference may reflect the timing of customer payments or a noncash expense such as depreciation.

### Sloan’s study of the accrual anomaly

In Sloan's 1996 study, the accrual component of earnings was less persistent than the cash flow component, and prices did not fully anticipate this difference. Sloan estimated accruals in operating income from adjusted changes in [[working-capital|working capital]] less depreciation and amortization. His measure differs from net income less operating cash flow.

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
