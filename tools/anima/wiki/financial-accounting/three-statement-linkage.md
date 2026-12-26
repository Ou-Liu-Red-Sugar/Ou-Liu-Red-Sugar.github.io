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
+++

# 三张财报勾稽关系

厂商在季末赊销一批货，交货时客户取得控制权，下季度才付钱。这笔销售增加了本季的收入和应收账款。等到下季收款，钱进了银行，应收账款随之减少。

这笔应收账款把本季的销售和下季的收款联系起来。要解释各季利润与现金流的差额，可以把相邻两期[[balance-sheet|资产负债表]]上的余额变化同[[income-statement|利润表]]和[[cash-flow-statement|现金流量表]]上的发生额放在一起核对。

## 定义

**三表勾稽**是利用三张财务报表之间的数量关系，把期初余额、本期变动和期末余额核对起来。三张报表要涵盖同一会计主体，利润和现金流的计算期间要与期初、期末余额对应。

**权益变动.** 设 $E_0$、$E_1$ 分别为调整后的期初权益和期末权益。本期净利润（net income）记为 $\mathrm{NI}$，其他综合收益（other comprehensive income）记为 $\mathrm{OCI}$，所有者投入扣除股份回购等资本返还后的净额为 $I$，本期确认的股利分配为 $D$。没有其他权益变动时，
$$
E_1-E_0=\mathrm{NI}+\mathrm{OCI}+I-D.
$$

**现金变动.** 用 $C_0$、$C_1$ 表示同一口径下期初、期末的现金及现金等价物。记经营、投资、筹资活动产生的现金流量净额分别为 $\mathrm{OCF}$、$\mathrm{ICF}$、$\mathrm{CFF}$，汇率变动对现金及现金等价物的影响额为 $X$，则
$$
C_1-C_0=\mathrm{OCF}+\mathrm{ICF}+\mathrm{CFF}+X.
$$

## 例子

**季末赊销.** 金额以 M 美元计。假设货物售价为 50，账面成本为 20，厂商上季已向供应商付清货款。不计税费。除了交货和收款，两季没有其他交易。

交货时，利润表上有了销售收入和销售成本。要把净利润调节为经营现金流，还得看这笔销售使[[working-capital|经营净营运资本]]增加了多少。

![利润表中收入 50 减成本 20 得净利润 30。资产负债表中应收增加 50、存货减少 20，经营净营运资本增加 30。净利润 30 扣除增加的营运资本 30，经营现金流为零。](#fig-1)
*赊销当季的三张报表（单位为 M 美元）。应收账款与存货的净变动解释了利润和经营现金流的差额。*

本季的利润增加了权益，资产负债表上与之对应的是应收账款增加和存货减少后的净额。到下季度收回货款，经营净营运资本减少 50。这个季度没有新增利润，经营现金流却有 50。

**折旧与现金税款.** 另看一家企业。假设本期新增的 100 M 美元折旧全部计入当期费用，税前扣除额也增加相同金额。企业有足够的应纳税所得额，按 $25\%$ 的税率在当期缴税。与折旧不变的情形相比，各项变动如下（单位为 M 美元）。
$$
\begin{aligned}\Delta\text{净利润}&=-100+25=-75,\\\Delta\text{经营现金流}&=-75+100=25,\\\Delta\text{资产总额}&=25-100=-75.\end{aligned}
$$
折旧本身无需付现，多出的现金来自少缴的所得税。多出的现金抵消了固定资产净额的部分降幅，资产总额与留存收益因而减少了相同的金额。假如只改变会计折旧，税前扣除额不变，当期就没有这笔现金节省。

## 性质

**权益合计与留存收益.** 发行普通股可以增加股本和资本公积，不增加留存收益。核对合并报表的权益合计，要把归属于母公司股东和少数股东的损益、其他综合收益以及企业同两类股东的资本交易都计入。各项增减可在所有者权益变动表中查到。

**从余额变动核对现金流.** 债转股减少了债务，增加了权益，企业却没有用现金还本。收购子公司取得的应收账款增加了合并报表的应收余额，也不能由此推断当期销售有一部分货款未收。用间接法调节经营现金流时，要剔除合并范围变化、汇率变动等引起的应收余额变动。相关披露见《企业会计准则第 31 号——现金流量表》第七、十六、十八条。

## 关联

估算[[free-cash-flow|自由现金流]]时，除了客户何时付款，还要看公司需要备多少货，现有产能是否够用。同样增加一笔订单，利用闲置设备和新建厂房所需的资本开支可能相差很大。

如果买方是经销商，厂商收到货款也不足以说明终端客户已经买走了货。做[[cross-company-triangulation|跨公司三表印证]]时，先对齐双方的报告期、合并范围和交易条款，再查经销商的库存、终端销售和退货情况。

# three-statement linkage

A manufacturer sells goods on credit at quarter-end. The customer takes control on delivery but pays next quarter. The sale adds to revenue and receivables this quarter. Collection increases cash and reduces receivables next quarter.

The receivable links a sale in one quarter to a cash receipt in another. To reconcile profit and cash flow for each quarter, compare changes between successive [[balance-sheet|balance sheets]] with the amounts reported in the [[income-statement|income statement]] and [[cash-flow-statement|statement of cash flows]].

## Definition

**Three-statement linkage** reconciles opening and closing balances with the changes reported for the intervening period. The statements must cover the same reporting entity.

**Changes in equity.** Let $E_0$ be adjusted opening equity and $E_1$ closing equity. Write $\mathrm{NI}$ for net income, $\mathrm{OCI}$ for other comprehensive income, $I$ for contributions by owners net of repurchases and other capital withdrawals, and $D$ for dividends recognized as distributions. In the absence of other changes,
$$
E_1-E_0=\mathrm{NI}+\mathrm{OCI}+I-D.
$$

**Changes in cash.** Let $C_0$ and $C_1$ be opening and closing cash and cash equivalents on a consistent basis. Write $\mathrm{OCF}$, $\mathrm{ICF}$ and $\mathrm{CFF}$ for net operating, investing and financing cash flows and $X$ for the exchange rate effect on cash and cash equivalents. Then
$$
C_1-C_0=\mathrm{OCF}+\mathrm{ICF}+\mathrm{CFF}+X.
$$

## Examples

**A credit sale at quarter-end.** Suppose the goods sell for 50 and cost 20, in millions of US dollars. The manufacturer paid for them in a prior period. Ignore taxes and assume no other transactions in either quarter.

Delivery gives rise to revenue and cost of sales. To reconcile profit with operating cash flow, identify how much of that profit remains tied up in [[working-capital|operating working capital]].

![Revenue of 50 less cost of 20 gives net income of 30. Receivables rise by 50 and inventory falls by 20, a net working capital increase of 30. Subtracting that increase from net income gives zero operating cash flow.](#fig-1)
*The quarter of the credit sale, in millions of US dollars. The net movement in receivables and inventory explains the gap between profit and operating cash flow.*

Profit increases equity this quarter. The corresponding net increase in assets is the rise in receivables less the fall in inventory. Collection next quarter releases 50 of operating working capital. The manufacturer records no new profit but receives 50 in operating cash.

**Depreciation and cash taxes.** In a separate case, assume a company expenses an additional USD 100 million of depreciation and can deduct the full increment for tax in the same period. It has sufficient taxable income and pays tax at $25\%$ during that period. Relative to the original figures, the changes in millions of US dollars are
$$
\begin{aligned}\Delta\mathrm{NI}&=-100+25=-75,\\\Delta\mathrm{OCF}&=-75+100=25,\\\Delta\mathrm{Assets}&=25-100=-75.\end{aligned}
$$
Depreciation requires no cash payment. Paying less tax leaves the company with more cash, which partly offsets the fall in net fixed assets. Total assets and retained earnings therefore decline by the same amount. A change in book depreciation alone leaves the current tax payment unchanged if tax deductions stay the same.

## Properties

**Total equity and retained earnings.** A share issue can increase share capital and additional paid-in capital without affecting retained earnings. A reconciliation of total consolidated equity includes profit or loss, other comprehensive income and owner transactions attributable to both the parent's shareholders and non-controlling interests. The statement of changes in equity gives the breakdown.

**Reconciling balances to cash flows.** Converting debt to equity reduces debt and increases equity without a cash repayment. Receivables acquired with a subsidiary raise consolidated receivables. In an indirect reconciliation of operating cash flow, exclude movements in receivables arising from acquisitions, exchange rates and other nonoperating changes. For related disclosures see China's Accounting Standard for Business Enterprises No. 31, articles 7, 16 and 18.

## Connections

Estimating [[free-cash-flow|free cash flow]] requires assumptions about inventory and spare capacity as well as customer payment dates. Fulfilling the same order with idle equipment or by building a new plant can entail very different capital spending.

If a distributor pays the manufacturer, the goods may still be on the distributor's shelves. For [[cross-company-triangulation|cross-company comparisons]], align reporting periods, consolidation scopes and transaction terms, then check distributor inventory, sell-through and returns.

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
