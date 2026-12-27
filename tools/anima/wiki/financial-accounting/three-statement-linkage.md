+++
order = 3
catalog_order = 512
related = ["balance-sheet", "income-statement", "cash-flow-statement", "double-entry-bookkeeping", "accrual-accounting", "working-capital", "free-cash-flow", "cross-company-triangulation"]
aliases = ["三表勾稽"]
keywords = ["资产负债表损益表现金流量表勾稽", "Clean Surplus"]
passages = [
  { url = "/zh/notebook/cross-company-three-statements/#nb-i02-four-statements", order = 187 },
  { url = "/zh/notebook/investment-returns/#nb-a01-money", order = 227 },
  { url = "/zh/notebook/three-financial-statements/#nb-e01-three-statements", order = 301 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/three-financial-statements/"
zh = "NB-E01 · 三张财报与经营活动"
en = "NB-E01 · Three Statements and Operations"

[[sources]]
collection = "notebook"
url = "/zh/notebook/cross-company-three-statements/"
zh = "NB-I02 · 跨公司三表印证与产业链对账"
en = "NB-I02 · Cross-Company Three-Statement Triangulation"
[[references]]
author = "财政部"
title = "企业会计准则第 31 号——现金流量表"
url = "https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/200806/t20080618_46250.htm"
lang = "zh"
locators = [
  { locator = "第七条、第十六至十九条，汇率影响与附注披露" },
]
+++

# 三张财报勾稽关系

厂商在季末赊销一批货，客户在交货时取得控制权，约定下季度付款。厂商的[[income-statement|利润表]]本季就列出这笔销售收入，[[cash-flow-statement|现金流量表]]却要到下季才列出收到的货款。

把两张表联系起来的是[[balance-sheet|资产负债表]]上的[[accounts-receivable|应收账款]]。交货时，厂商取得无条件收款权，应收账款增加。到下季收回货款，应收账款减少，银行存款增加。

## 定义

**期初、期末与本期发生额.**

**三表勾稽**是把资产负债表上各项目从期初到期末的变动，与利润表和现金流量表中有关的发生额相互核对。三张报表应当涵盖同一[[accounting-entity|会计主体]]，利润和现金流所属的[[accounting-period|会计期间]]应当与期初、期末余额相对应。

## 例子

**交货当季的利润.**

假设这批货售价为 50，账面成本为 20，厂商在赊销前一个季度已经付清采购款。以下金额以 M 美元计。只看交货和收款这两个季度，不计税费，也没有其他交易。

交货时，厂商确认收入，并把售出[[inventory|存货]]的账面成本结转为[[cost-of-goods-sold|销售成本]]。这笔销售增加了[[net-income|净利润]]，但货款还没收到，采购款也早已付清。把净利润调节为[[operating-cash-flow|经营现金流]]时，要扣掉未收的货款，加回这笔成本。两项合起来，恰好扣除了[[working-capital|经营净营运资本]]的增加额。

![利润表中收入 50 减成本 20 得净利润 30。资产负债表中应收增加 50、存货减少 20，经营净营运资本增加 30。净利润 30 扣除增加的营运资本 30，经营现金流为零。](#fig-1)
*赊销当季的三张报表（单位为 M 美元）。应收账款与存货的净变动解释了利润和经营现金流的差额。*

图上方两栏算出的 30 为什么相等？这笔销售使应收账款增加、存货减少，负债却没有变化。资产净增加的 30 正好等于利润带来的权益增加额。

## 性质

**下季收回的货款.**

下季收款时，现金增加 50，应收账款减少 50，资产总额不变。经营净营运资本不包括现金，因而减少了 50。即使当季净利润为零，经营现金流仍为 $0-(-50)=50$。

只看这笔订单，交货和收款两季的经营现金净流入合计为 50，利润为 30。把交货前一季付给供应商的 20 也算进来，两者就相等了。

## 关联

**收购带入的应收账款.**

再看另一家公司。它的应收账款也增加了 50，能照前例从净利润中扣掉 50 吗？

假设公司本季收购了一家子公司，新增的 50 全是子公司在收购日已有的应收账款。集团本季的销售收入里没有这笔款，调节经营现金流时再扣 50，就会少算 50。

因此采用间接法时，要先从应收账款的变动中剔除合并范围变化、汇率变动等影响。汇率变动对现金本身的影响则在现金流量表中单列。相关披露见《企业会计准则第 31 号——现金流量表》第七条、第十六至十九条。

## 补充

### 权益变动的核对

净利润只是权益变动的一项来源。核账时，还要看其他综合收益、股东投入和向股东分配的股利等。例如，发行普通股可以增加股本和资本公积，却不增加留存收益。

用 $E_0$ 和 $E_1$ 表示调整后的期初权益和期末权益，$\mathrm{NI}$ 和 $\mathrm{OCI}$ 分别表示本期净利润和其他综合收益。股东投入扣除股份回购等资本返还后的净额记为 $I$，本期确认的股利分配记为 $D$。没有其他权益变动时，

$$
E_1-E_0=\mathrm{NI}+\mathrm{OCI}+I-D.
$$

[[consolidated-statements|合并财务报表]]中的权益合计包括归属于母公司股东的权益和[[noncontrolling-interest|少数股东权益]]。因此，核对上式时，净利润、其他综合收益以及股东投入和分配都要涵盖这两类股东。各项变动可在所有者权益变动表中查到。

债转股也会增加权益，同时减少负债，但企业没有用现金还本。

### 现金变动的核对

假设股东会本季通过分红决议，公司自此负有支付现金股利的义务，实际付款要等到下季。权益在本季已经减少，现金要到下季才减少。因此，核对现金余额时要看实际收付。

设 $C_0$、$C_1$ 为同一口径下期初、期末的现金及现金等价物。经营活动现金流、[[investing-cash-flow|投资活动现金流]]和[[financing-cash-flow|筹资活动现金流]]的净额分别记为 $\mathrm{OCF}$、$\mathrm{ICF}$、$\mathrm{CFF}$，汇率变动对现金及现金等价物的影响额记为 $X$，则

$$
C_1-C_0=\mathrm{OCF}+\mathrm{ICF}+\mathrm{CFF}+X.
$$

### 折旧与实际缴税额

计提[[depreciation-amortization|折旧]]不用付现，为什么有时也会影响经营现金流？

假设一家企业本期多提折旧 100（金额以 M 美元计），全部计入当期费用，所得税前也能多扣除 100。企业有足够的应纳税所得额，按 25% 的税率在当期缴税。与原来相比，本期少缴的所得税为 $100\times25\%=25$。因此
$$
\begin{aligned}\Delta\text{净利润}&=-100+25=-75,\\\Delta\text{经营现金流}&=-75+100=25,\\\Delta\text{资产总额}&=25-100=-75.\end{aligned}
$$
少缴的 25 留在企业账上，抵消了固定资产净额降幅的一部分。资产总额和留存收益因而都比原来少 75。如果只改变会计折旧，税前扣除额不变，当期就不会因此少缴税。

### 订单与自由现金流

估算[[free-cash-flow|自由现金流]]时，除了客户何时付款，还要看公司需要备多少货，现有产能是否够用。同样增加一笔订单，利用闲置设备和新建厂房所需的[[capex-maintenance-vs-growth|资本开支]]可能相差很大。

### 经销商的库存

如果买方是经销商，厂商收到货款也不足以说明终端客户已经买走了货。做[[cross-company-triangulation|跨公司三表印证]]时，先核对交易条款、双方的报告期和各自的合并范围，再查经销商的库存、终端销售和退货情况。

# three-statement linkage

A manufacturer sells goods on credit at quarter-end. The customer takes control on delivery and pays the following quarter. The manufacturer reports the sale on this quarter’s [[income-statement|income statement]], but the cash receipt appears on next quarter’s [[cash-flow-statement|statement of cash flows]].

The link is [[accounts-receivable|accounts receivable]] on the [[balance-sheet|balance sheet]]. The manufacturer records a receivable on delivery, when it has an unconditional right to payment. Collection in the next quarter reduces the receivable and increases cash.

## Definition

**Balances and flows.**

**Three-statement linkage** is the relationship between changes in balance sheet accounts and the amounts reported in the income statement and statement of cash flows. To reconcile the three statements, use the same [[accounting-entity|reporting entity]] and match the [[accounting-period|reporting period]] for profit and cash flows to the interval between the opening and closing balances.

## Examples

**Profit in the quarter of sale.**

The goods sell for 50 and have a carrying amount of 20. The manufacturer paid the supplier in the quarter before the sale. Amounts are in millions of US dollars. Ignore taxes and assume there are no other transactions in the quarters of sale and collection.

On delivery, the manufacturer recognizes revenue and transfers the carrying amount of the [[inventory|inventory]] sold to [[cost-of-goods-sold|cost of sales]]. The sale produces a profit, but the customer has yet to pay and the manufacturer paid its supplier last quarter. To reconcile [[net-income|net income]] to [[operating-cash-flow|operating cash flow]], subtract the unpaid sale price and add back the cost of the goods sold. This is equivalent to subtracting the increase in [[working-capital|operating working capital]].

![Revenue of 50 less cost of 20 gives net income of 30. Receivables rise by 50 and inventory falls by 20, a net working capital increase of 30. Subtracting that increase from net income gives zero operating cash flow.](#fig-1)
*The quarter of the credit sale, in millions of US dollars. The net movement in receivables and inventory explains the gap between profit and operating cash flow.*

Why do both calculations at the top of the diagram give 30? The sale increases receivables and reduces inventory without changing liabilities. The net increase of 30 in assets therefore matches the increase in equity from the profit on the sale.

## Properties

**Collection in the following quarter.**

Collection next quarter increases cash by 50 and reduces receivables by 50. Total assets stay the same, but operating working capital falls by 50 because it excludes cash. With no new profit, operating cash flow is $0-(-50)=50$.

Over the two quarters, the order generates a net operating cash inflow of 50 and a profit of 30. The two figures agree once we include the quarter in which the manufacturer paid its supplier.

## Connections

**Receivables acquired with a subsidiary.**

Suppose a different company also reports an increase of 50 in receivables. Should we again subtract 50 from net income?

This time, all 50 came from a subsidiary the group acquired during the quarter. The subsidiary made the sales before the acquisition, so the group’s revenue for the quarter excludes them. Subtracting the increase would understate operating cash flow by 50.

An indirect reconciliation excludes changes in receivables caused by acquisitions and exchange rate movements. The effect of exchange rates on cash itself appears separately on the statement of cash flows. For related disclosures, see China’s Accounting Standard for Business Enterprises No. 31, articles 7 and 16–19.

## Supplements

### Changes in equity

Net income is one source of changes in equity. A full reconciliation also accounts for other comprehensive income and transactions with owners. Issuing shares, for instance, can increase share capital and additional paid-in capital without affecting retained earnings.

Let $E_0$ be adjusted opening equity and $E_1$ closing equity. Write $\mathrm{NI}$ for net income, $\mathrm{OCI}$ for other comprehensive income, $I$ for contributions by owners net of repurchases and other capital withdrawals, and $D$ for dividends recognized as distributions. In the absence of other changes,

$$
E_1-E_0=\mathrm{NI}+\mathrm{OCI}+I-D.
$$

To reconcile total equity in the [[consolidated-statements|consolidated financial statements]], include earnings and other comprehensive income attributable to both the parent’s shareholders and [[noncontrolling-interest|noncontrolling interests]]. Include transactions with both groups of owners as well. The statement of changes in equity gives the breakdown.

Converting debt to equity reduces liabilities and increases equity without a cash repayment.

### Changes in cash

Suppose shareholders approve a cash dividend this quarter. The company now has an obligation to pay, so equity falls this quarter. Cash falls when the company pays the dividend next quarter.

Let $C_0$ and $C_1$ be opening and closing cash and cash equivalents measured on the same basis. Write $\mathrm{OCF}$, $\mathrm{ICF}$ and $\mathrm{CFF}$ for net operating cash flow, net [[investing-cash-flow|investing cash flow]] and net [[financing-cash-flow|financing cash flow]], respectively, and $X$ for the effect of exchange rate changes on cash and cash equivalents. Then

$$
C_1-C_0=\mathrm{OCF}+\mathrm{ICF}+\mathrm{CFF}+X.
$$

### Depreciation and cash taxes

How can [[depreciation-amortization|depreciation]] affect operating cash flow when the charge itself requires no cash payment?

Suppose a company records an additional USD 100 million of depreciation expense and deducts the same amount for tax purposes. It has sufficient taxable income and pays tax at 25% in the current period. In millions of US dollars, cash taxes fall by $100\times25\%=25$. The resulting changes are
$$
\begin{aligned}\Delta\mathrm{NI}&=-100+25=-75,\\\Delta\mathrm{OCF}&=-75+100=25,\\\Delta\mathrm{Assets}&=25-100=-75.\end{aligned}
$$
Paying less tax leaves the company with more cash, which partly offsets the fall in net fixed assets. Total assets and retained earnings therefore decline by the same amount. A change in book depreciation alone leaves the current tax payment unchanged if tax deductions stay the same.

### Orders and free cash flow

In the credit sale example, estimating [[free-cash-flow|free cash flow]] requires more than a collection date. The manufacturer may need to build inventory or expand capacity. Fulfilling the same order with idle equipment or by building a new plant can entail very different [[capex-maintenance-vs-growth|capital expenditures]].

### Distributor inventory

If a distributor pays the manufacturer, the goods may still be on the distributor's shelves. For [[cross-company-triangulation|cross-company comparisons]], check the terms of sale, the reporting periods and which entities each group consolidates, then check distributor inventory, sell-through and returns.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[>=Stealth,every node/.style={font=\small,align=center},box/.style={draw=black!60,fill=black!2,rounded corners=3pt,minimum height=2.1cm,minimum width=3.42cm}]
  \node[box] (pl) at (0,0) {\textbf{利润表}\\[4pt]销售收入 $50$\\销售成本 $20$\\[2pt]$50-20=30$};
  \node[box] (bs) at (3.74,0) {\textbf{资产负债表}\\[4pt]应收账款 $+50$\\存货 $-20$\\[2pt]$50-20=30$};
  \node[box,draw=teal!60!black,fill=teal!7,minimum width=5.9cm,minimum height=1.7cm] (cf) at (1.87,-3.6) {\textbf{现金流量表}\\[4pt]经营活动现金流量净额\\[2pt]$30-30=0$};
  \draw[->,teal!60!black,thick] (pl.south) --
    node[fill=white]{净利润\\[1pt]$+30$}
    (pl.south |- cf.north);
  \draw[->,orange!70!black,thick] (bs.south) --
    node[fill=white]{减营运资本增量\\[1pt]$30$}
    (bs.south |- cf.north);
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[>=Stealth,every node/.style={font=\small,align=center},box/.style={draw=black!60,fill=black!2,rounded corners=3pt,minimum height=2.1cm,minimum width=3.42cm}]
  \node[box] (pl) at (0,0) {\textbf{Income statement}\\[4pt]Revenue $50$\\Cost of sales $20$\\[2pt]$50-20=30$};
  \node[box] (bs) at (3.74,0) {\textbf{Balance sheet}\\[4pt]Receivables $+50$\\Inventory $-20$\\[2pt]$50-20=30$};
  \node[box,draw=teal!60!black,fill=teal!7,minimum width=5.9cm,minimum height=1.7cm] (cf) at (1.87,-3.6) {\textbf{Statement of cash flows}\\[4pt]Net operating cash flow\\[2pt]$30-30=0$};
  \draw[->,teal!60!black,thick] (pl.south) --
    node[fill=white]{Net income\\[1pt]$+30$}
    (pl.south |- cf.north);
  \draw[->,orange!70!black,thick] (bs.south) --
    node[fill=white]{Less increase in\\[1pt]working capital}
    (bs.south |- cf.north);
\end{tikzpicture}
```
