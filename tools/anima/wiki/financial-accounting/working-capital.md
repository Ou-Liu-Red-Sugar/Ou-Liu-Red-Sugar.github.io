+++
order = 4
catalog_order = 513
related = ["accounts-receivable", "inventory", "accounts-payable", "deferred-revenue", "cost-of-goods-sold", "days-sales-outstanding", "days-inventory-outstanding", "days-payable-outstanding", "free-cash-flow", "negative-working-capital"]
aliases = ["净营运资本", "NWC", "CCC", "Cash Conversion Cycle"]
passages = [
  { url = "/zh/notebook/revenue-collections-working-capital/#nb-e02-working-capital-cycle", order = 258 },
  { url = "/fieldnotes/register/#SNA", order = 348 },
  { url = "/fieldnotes/register/#NVR", order = 359 },
]

[[sources]]
collection = "notebook"
url = "/zh/notebook/revenue-collections-working-capital/"
zh = "NB-E02 · 收入、回款与营运资本"
en = "NB-E02 · Revenue, Collections and Working Capital"

[[references]]
author = "NVIDIA Corporation"
title = "Form 10-K, fiscal 2026"
url = "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm"
lang = "en"
locators = [{ locator = "Item 8 · Consolidated statements of income, balance sheets and cash flows" }]

[[references]]
author = "Fastenal Company"
title = "Form 10-K, 2025"
url = "https://www.sec.gov/Archives/edgar/data/815556/000081555626000009/fast-20251231.htm"
lang = "en"
locators = [{ locator = "Item 8 · Consolidated balance sheets and statements of income" }]
+++

# 营运资本与现金周转周期

商店赊购一批货，20 天后付清货款。这时货还在仓库里。商店垫出去的钱，要等顾客买走这批货并付款后才能收回来。

商店往往同时经手好几批货。有的还没卖，有的卖了还没收款，也有的尚未付钱给供应商。从存货、应收账款等经营性流动资产中扣除应付账款等经营性流动负债，净占用的金额就是**经营净营运资本**。要估计从付款到收款通常要等多久，则要看**现金周转周期**。

## 定义

**净营运资本**（net working capital，`NWC`）通常指流动资产减流动负债。只看经营活动时，剔除现金、短期理财、有息债务等项目。记经营性流动资产为 $A$，经营性流动负债为 $L$，则
$$
\mathrm{NWC}_{\mathrm{op}}=A-L.
$$
常见的经营性流动资产有[[inventory|存货]]、[[accounts-receivable|应收账款]]和经营性预付款项。经营性流动负债则包括[[accounts-payable|应付账款]]、[[deferred-revenue|合同负债]]中的流动部分和应计未付的经营费用等。

**现金周转周期.** 用 $\mathrm{DIO}$、$\mathrm{DSO}$ 和 $\mathrm{DPO}$ 分别表示[[days-inventory-outstanding|存货周转天数]]、[[days-sales-outstanding|应收账款周转天数]]和[[days-payable-outstanding|应付账款周转天数]]。现金周转周期（cash conversion cycle，`CCC`）为
$$
\mathrm{CCC}=\mathrm{DIO}+\mathrm{DSO}-\mathrm{DPO}.
$$

## 例子

**一批货的周转.** 商店收到货后 20 天付款。把收货那天记为第 0 天。这批货在仓库里放了 40 天，商店卖出时又给顾客 20 天的账期。图中各段的长度都以天为单位。

![商店第 0 天入库，第 20 天付给供应商，第 40 天赊销，第 60 天收款。存货占 40 天，应收占 20 天，扣除供应商给的 20 天账期，商店垫款 40 天。](#fig-1)
*同一批货的周转过程（天）。上排从进货算到回款，下排区分供应商和商店各自垫款的时间。*

这批货从入库到收款共用了 60 天。头 20 天由供应商赊账，商店实际垫款 40 天。

**从年报估算.** 一年里各批货的收付日期不同。用平均余额除以相应的日均发生额，可以估计每个环节通常要几天。下例统一按 365 天折算，余额取期初和期末的平均数。年报未单列赊销额和赊购额时，分别用营业收入和销售成本近似。
$$
\begin{aligned}\mathrm{DIO}&\approx365\,\frac{\text{平均存货}}{\text{销售成本}},\\\mathrm{DSO}&\approx365\,\frac{\text{平均应收账款}}{\text{营业收入}},\\\mathrm{DPO}&\approx365\,\frac{\text{平均应付账款}}{\text{销售成本}}.\end{aligned}
$$

用 NVIDIA（`NVDA`）2026 财年和 Fastenal（`FAST`）2025 年 `10-K` 的合并资产负债表和利润表估算，结果如下（单位为天）。
$$
\begin{array}{lrrrr}&\mathrm{DIO}&\mathrm{DSO}&\mathrm{DPO}&\mathrm{CCC}\\\mathrm{NVDA}&92.0&52.0&47.1&96.9\\\mathrm{FAST}&137.3&52.4&24.5&165.2\end{array}
$$
两家公司的应收账款周转天数接近。`FAST` 的周期更长，主要是存货周转较慢，应付账款周转天数也较短。

要查实际影响了多少经营现金流，还得看现金流量表。`NVDA` 当年应收账款和存货两项合计调减 267.23 亿美元。计入其余调节项目后，净利润 1,200.67 亿美元对应的经营现金流量净额为 1,027.18 亿美元。

## 性质

**净占用为正、周期为负的例子.** 假设一家公司的日均赊销额为 2 万元，日均销售成本和赊购额各 1 万元。平均存货、应收账款、应付账款分别为 20、60、60 万元，其他经营性流动项目为零。
$$
\begin{aligned}\mathrm{NWC}_{\mathrm{op}}&=20+60-60=20\ \text{万元},\\\mathrm{CCC}&=20+30-60=-10\ \text{天}.\end{aligned}
$$
同样是 60 万元，按日均赊销额算只相当于 30 天的销售额，按日均赊购额算却相当于 60 天的采购额。

两种指标包括的项目也有区别。客户在签约时付清随后一年的服务费，企业确认一笔流动合同负债，经营净营运资本随之下降。其他项目不变时，常用的三项周转天数都不受影响。

**周转变化的原因.** 产成品增加可能是为旺季备货，也可能是销售不畅。要分辨两者，可以查在手订单和旺季后的库存。应收或应付天数变化时，还要看有没有转让应收款或采用供应商融资，以及付款条款和列报是否随之改变。

## 关联

预测增长需要多少资金，还得另估新增销售额会占用多少营运资本。假设每增加 1 美元销售额要多占用 0.24 美元，销售额增加 2.5 亿美元就要多投入 6,000 万美元。

从经营利润估算[[free-cash-flow|自由现金流]]时，要扣除当期经营新增的资金占用。从经营现金流量净额算起时，这部分已经扣过了。即使营运资本为正，加快回款也能释放现金。判断企业是否长期依靠[[negative-working-capital|负营运资本]]经营，要看经营性流动负债是否持续超过经营性流动资产。

# working capital

A retailer takes delivery of goods on credit. It pays the supplier 20 days later, while the goods are still in the warehouse. From that date it must fund the purchase itself.

Across all its purchases and sales, how much does the retailer have tied up in operations after allowing for supplier credit and other operating liabilities? **Operating net working capital** measures the amount. The **cash conversion cycle** estimates how long the retailer typically waits between paying and collecting.

## Definition

**Net working capital** (`NWC`) usually means current assets less current liabilities. To focus on operations, exclude cash, short-term investments, interest-bearing debt and other nonoperating items. For operating current assets $A$ and operating current liabilities $L$, operating net working capital is
$$
\mathrm{NWC}_{\mathrm{op}}=A-L.
$$
Typical assets include [[inventory|inventories]], [[accounts-receivable|trade receivables]] and operating prepayments. Liabilities include [[accounts-payable|trade payables]], current [[deferred-revenue|contract liabilities]] and accrued operating expenses.

**Cash conversion cycle.** Write $\mathrm{DIO}$ for [[days-inventory-outstanding|days inventory outstanding]], $\mathrm{DSO}$ for [[days-sales-outstanding|days sales outstanding]] and $\mathrm{DPO}$ for [[days-payable-outstanding|days payable outstanding]]. The cash conversion cycle (`CCC`) in days is
$$
\mathrm{CCC}=\mathrm{DIO}+\mathrm{DSO}-\mathrm{DPO}.
$$

## Examples

**A single purchase.** The retailer pays the supplier 20 days after delivery. Call the delivery date day 0. The retailer holds the goods for 40 days and gives its customer 20 days to pay. All intervals are in days.

![Goods arrive on day 0. The retailer pays on day 20, sells on credit on day 40 and collects on day 60. Supplier credit covers 20 days of the 60-day interval, leaving the retailer to fund 40 days.](#fig-1)
*One purchase viewed over time. The top row follows the goods and the receivable. The bottom row shows who provides the funding.*

The supplier finances the first 20 of the 60 days from delivery to collection. The retailer funds the remaining 40 days.

**Estimates from annual reports.** Different purchases have different payment and collection dates. Dividing an average balance by the corresponding daily flow estimates the time spent at each stage. The following estimates use a standard 365-day year and average opening and closing balances. We use revenue and cost of sales as proxies for credit sales and credit purchases when these are not reported separately.
$$
\begin{aligned}\mathrm{DIO}&\approx365\,\frac{\text{Average inventory}}{\text{Cost of sales}},\\\mathrm{DSO}&\approx365\,\frac{\text{Average receivables}}{\text{Revenue}},\\\mathrm{DPO}&\approx365\,\frac{\text{Average payables}}{\text{Cost of sales}}.\end{aligned}
$$

The following estimates in days use the consolidated balance sheets and income statements in NVIDIA's (`NVDA`) fiscal 2026 and Fastenal's (`FAST`) 2025 Forms `10-K`.
$$
\begin{array}{lrrrr}&\mathrm{DIO}&\mathrm{DSO}&\mathrm{DPO}&\mathrm{CCC}\\\mathrm{NVDA}&92.0&52.0&47.1&96.9\\\mathrm{FAST}&137.3&52.4&24.5&165.2\end{array}
$$
The two companies had similar collection periods. `FAST` held inventory longer and had fewer days of payables, both of which lengthened its cycle relative to `NVDA`.

For the cash impact, turn to the cash flow statement. Receivables and inventory together reduced `NVDA`'s operating cash flow by USD 26.723 billion. After all adjustments, net income of USD 120.067 billion reconciled to operating cash flow of USD 102.718 billion.

## Properties

**Opposite signs.** Suppose a company sells 20,000 yuan a day on credit. Daily cost of sales and credit purchases are both 10,000 yuan. In units of 10,000 yuan, average inventory is 20, receivables 60 and payables 60. Assume no other operating current balances.
$$
\begin{aligned}\mathrm{NWC}_{\mathrm{op}}&=20+60-60=20,\\\mathrm{CCC}&=20+30-60=-10\ \text{days}.\end{aligned}
$$
The same 600,000 yuan represents only 30 days of sales but 60 days of purchases.

The measures also cover different items. A customer paying at signing for the next twelve months of service creates a current contract liability for the seller. Operating working capital falls, but all three turnover periods stay unchanged, other things equal.

**Interpreting changes.** More finished goods may reflect seasonal stocking or weak demand. Check open orders and inventory after the peak season. Changes in receivable or payable days warrant checking for receivables transfers, supplier finance and changes in payment terms or classification.

## Connections

Forecasting funding needs requires a separate estimate of how much operating working capital each additional dollar of sales absorbs. At an assumed 24 cents per dollar, an extra USD 250 million of sales requires USD 60 million more working capital.

When estimating [[free-cash-flow|free cash flow]] from operating profit, deduct the additional investment in operating working capital. Cash from operations already reflects that change. Faster collections can release cash even with a positive balance. A [[negative-working-capital|negative operating working capital]] model relies on operating current liabilities consistently exceeding operating current assets.

# 图源 / Figure sources

```tikz fig-1 zh
\begin{tikzpicture}[>=Stealth, every node/.style={font=\small,align=center}]
  \draw[->, black!75, line width=0.7pt] (-0.2,0) -- (6.68,0);
  \foreach \x/\d/\lbl in {0/0/{入库},2.1/20/{付款},4.2/40/{赊销},6.3/60/{回款}} {
    \draw[black!70, line width=0.7pt] (\x,-0.12) -- (\x,0.12);
    \node[above,yshift=2pt] at (\x,0.12) {\lbl\\[1pt]$\d$};
  }
  \draw[draw=teal!65!black, fill=teal!10, rounded corners=2pt] (0,-1.12) rectangle (4.2,-0.28);
  \node at (2.1,-0.70) {存货 $40$};
  \draw[draw=teal!65!black, fill=teal!5, rounded corners=2pt] (4.2,-1.12) rectangle (6.3,-0.28);
  \node at (5.25,-0.70) {应收 $20$};
  \draw[draw=black!55, fill=black!6, rounded corners=2pt] (0,-2.17) rectangle (2.1,-1.33);
  \node at (1.05,-1.75) {应付 $20$};
  \draw[draw=red!62!black, fill=orange!12, rounded corners=2pt] (2.1,-2.17) rectangle (6.3,-1.33);
  \node[text=red!62!black] at (4.2,-1.75) {商店垫款 $40$};
\end{tikzpicture}
```

```tikz fig-1 en
\begin{tikzpicture}[>=Stealth, every node/.style={font=\small,align=center}]
  \draw[->, black!75, line width=0.7pt] (-0.2,0) -- (6.68,0);
  \foreach \x/\d/\lbl in {0/0/{Receive},2.1/20/{Pay},4.2/40/{Sell},6.3/60/{Collect}} {
    \draw[black!70, line width=0.7pt] (\x,-0.12) -- (\x,0.12);
    \node[above,yshift=2pt] at (\x,0.12) {\lbl\\[1pt]$\d$};
  }
  \draw[draw=teal!65!black, fill=teal!10, rounded corners=2pt] (0,-1.12) rectangle (4.2,-0.28);
  \node at (2.1,-0.70) {Inventory $40$};
  \draw[draw=teal!65!black, fill=teal!5, rounded corners=2pt] (4.2,-1.12) rectangle (6.3,-0.28);
  \node at (5.25,-0.70) {A/R $20$};
  \draw[draw=black!55, fill=black!6, rounded corners=2pt] (0,-2.17) rectangle (2.1,-1.33);
  \node at (1.05,-1.75) {A/P $20$};
  \draw[draw=red!62!black, fill=orange!12, rounded corners=2pt] (2.1,-2.17) rectangle (6.3,-1.33);
  \node[text=red!62!black] at (4.2,-1.75) {Retailer funds $40$};
\end{tikzpicture}
```
