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

商店赊购一批货，进价 6 万元，20 天后付清货款。后来商店把这批货卖了 10 万元，顾客也要赊账。

商店从付钱到收钱要等多久？等的这段时间里，账上占用的资金一直是 6 万元吗？第一个问题看**现金周转周期**，第二个要看**经营净营运资本**。

## 定义

**资金占用与周转天数.**

**净营运资本**（net working capital，`NWC`）通常指流动资产减流动负债。计算**经营净营运资本**时，这里剔除现金、短期理财、有息债务等项目。记经营性流动资产为 $A$，经营性流动负债为 $L$，则
$$
\mathrm{NWC}_{\mathrm{op}}=A-L.
$$
常见的经营性流动资产有[[inventory|存货]]、[[accounts-receivable|应收账款]]和经营性预付款项。经营性流动负债则包括[[accounts-payable|应付账款]]、[[deferred-revenue|合同负债]]中的流动部分以及已经发生、尚未支付的经营费用。

要估计商店平均垫款多少天，还得看进货、销售和结算各要多久。用 $\mathrm{DIO}$、$\mathrm{DSO}$ 和 $\mathrm{DPO}$ 分别表示[[days-inventory-outstanding|存货周转天数]]、[[days-sales-outstanding|应收账款周转天数]]和[[days-payable-outstanding|应付账款周转天数]]。现金周转周期（cash conversion cycle，`CCC`）为
$$
\mathrm{CCC}=\mathrm{DIO}+\mathrm{DSO}-\mathrm{DPO}.
$$

## 例子

**一批货的进价与售价.**

把入库那天记为第 0 天。商店在第 40 天赊销给顾客，又过了 20 天才收到货款。

![商店第 0 天入库，第 20 天付给供应商，第 40 天赊销，第 60 天收款。存货占 40 天，应收占 20 天，扣除供应商给的 20 天账期，商店垫款 40 天。](#fig-1)
*同一批货的周转过程（天）。上排从进货算到回款，下排区分供应商和商店各自垫款的时间。*

付款前的 6 万元存货和同额的应付账款正好相抵。付清采购款后，应付账款结清，存货仍有 6 万元。等商店把货卖掉，6 万元存货就变成了 10 万元应收账款。

多出的 4 万元是毛利，商店并没有再付 4 万元。直到顾客付清货款，这笔交易占用的经营净营运资本才回到零。

## 性质

**负的周转天数.**

把全店的交易合在一起看，现金周转周期也可能是负数。如果供应商给的账期足够长，商店平均可以先收到货款，再向供应商付款。

这时，经营净营运资本也一定为负吗？仅凭天数还看不出来。假如日均赊销额高于日均赊购额，同样是 60 万元的余额，应收账款折成的天数就比应付账款少。

## 关联

**预收款与经营净营运资本.**

还有些款项影响资金占用，却不进入周转天数的计算。假设商店另签一份维修合同，顾客签约时就付清了随后一年的服务费。商店此时确认一笔流动合同负债，经营净营运资本随之下降。这笔预收款既没有改变存货、应收账款或应付账款，也没有形成当期收入，所以三项周转天数都不变。

即使经营净营运资本为正，加快回款也能释放现金。若按经营口径判断一家店是否长期靠[[negative-working-capital|负营运资本]]经营，就得看经营性流动负债是否持续超过经营性流动资产。

## 补充

### 从年报估算周转天数

一年里各批货的收付日期不同。用平均余额除以相应的日均发生额，可以估计每个环节通常要几天。下例统一按 365 天折算，余额取期初和期末的平均数。这里用营业收入近似赊销额，用[[cost-of-goods-sold|销售成本]]近似赊购额。
$$
\begin{aligned}\mathrm{DIO}&\approx365\,\frac{\text{平均存货}}{\text{销售成本}},\\\mathrm{DSO}&\approx365\,\frac{\text{平均应收账款}}{\text{营业收入}},\\\mathrm{DPO}&\approx365\,\frac{\text{平均应付账款}}{\text{销售成本}}.\end{aligned}
$$

下表采用 NVIDIA（`NVDA`）2026 财年和 Fastenal（`FAST`）2025 年的 `10-K`，数据取自各自的合并[[balance-sheet|资产负债表]]和[[income-statement|利润表]]，结果以天计。
$$
\begin{array}{lrrrr}&\mathrm{DIO}&\mathrm{DSO}&\mathrm{DPO}&\mathrm{CCC}\\\mathrm{NVDA}&92.0&52.0&47.1&96.9\\\mathrm{FAST}&137.3&52.4&24.5&165.2\end{array}
$$
两家公司的应收账款周转天数接近。按上面的估算，`FAST` 的周期更长，主要是存货周转较慢，应付账款周转天数也较短。若企业集中备货，赊购额就可能远高于当年的销售成本。此时用销售成本作分母，会高估应付账款周转天数。

### NVIDIA 的经营现金流

要查应收账款和存货对经营现金流的影响，还得看 NVIDIA 2026 财年的[[cash-flow-statement|现金流量表]]。`NVDA` 从[[net-income|净利润]]调节到[[operating-cash-flow|经营活动现金流量净额]]时，应收账款一项调减 153.99 亿美元，存货一项调减 113.24 亿美元。将这两项合并，另列其余项目的净调整额，可以核对当年的经营现金流（单位为亿美元）。

$$
\begin{aligned}
&1{,}200.67-267.23+93.74\\
&\qquad=1{,}027.18.
\end{aligned}
$$

### 负 10 天与正 20 万元

假设一家公司的日均赊销额为 2 万元，日均销售成本和赊购额各 1 万元。平均存货、应收账款、应付账款分别为 20、60、60 万元，其他经营性流动项目为零。按平均余额计算，
$$
\begin{aligned}\mathrm{NWC}_{\mathrm{op}}&=20+60-60=20\ \text{万元},\\\mathrm{CCC}&=20+30-60=-10\ \text{天}.\end{aligned}
$$
平均经营净营运资本为正，为什么现金周转周期却为负？同样是 60 万元，应收账款只相当于 30 天的赊销额，应付账款却相当于 60 天的赊购额。把金额换算成天数时，两项的分母不同。

### 库存积压与季节性备货

产成品增加可能是为旺季备货，也可能是销售不畅。要分辨两者，可以查[[order-backlog|在手订单]]和旺季后的库存。应收或应付天数变化时，还要看有没有转让应收款或采用供应商融资，以及付款条款和列报是否随之改变。

### 自由现金流中的营运资本变动

假设公司每增加 1 美元销售额，就要多占用 0.24 美元经营净营运资本。销售额增加 2.5 亿美元时，新增的资金占用为

$$
2.5\times0.24=0.6\ \text{亿美元}.
$$

从经营利润估算[[free-cash-flow|自由现金流]]时，要扣除这 6,000 万美元。如果从经营活动现金流量净额算起，营运资本变动已经计入，就不用再扣。

# working capital

A retailer buys goods on credit for CNY 60,000 and pays the supplier 20 days later. It then sells the goods for CNY 100,000, also on credit.

How long does the retailer wait between paying its supplier and collecting from the customer? Does it have CNY 60,000 tied up in the business throughout that interval? The **cash conversion cycle** measures time. **Operating net working capital** measures the amount tied up in operations.

## Definition

**Working capital and turnover in days.**

**Net working capital** (`NWC`) usually means current assets less current liabilities. To focus on operations, exclude cash, short-term investments, interest-bearing debt and other nonoperating items. For operating current assets $A$ and operating current liabilities $L$, operating net working capital is
$$
\mathrm{NWC}_{\mathrm{op}}=A-L.
$$
Typical assets include [[inventory|inventories]], [[accounts-receivable|trade receivables]] and operating prepayments. Liabilities include [[accounts-payable|trade payables]], current [[deferred-revenue|contract liabilities]] and accrued operating expenses.

To estimate the time between payment and collection, write $\mathrm{DIO}$ for [[days-inventory-outstanding|days inventory outstanding]], $\mathrm{DSO}$ for [[days-sales-outstanding|days sales outstanding]] and $\mathrm{DPO}$ for [[days-payable-outstanding|days payable outstanding]]. The cash conversion cycle (`CCC`) in days is
$$
\mathrm{CCC}=\mathrm{DIO}+\mathrm{DSO}-\mathrm{DPO}.
$$

## Examples

**The cost and selling price of one shipment.**

Call the day the goods arrive day 0. The retailer sells the goods on day 40 and collects payment 20 days later.

![Goods arrive on day 0. The retailer pays on day 20, sells on credit on day 40 and collects on day 60. Supplier credit covers 20 days of the 60-day interval, leaving the retailer to fund 40 days.](#fig-1)
*Timing of a single purchase and sale, in days. The top row tracks inventory and the receivable. The bottom row shows who finances each interval.*

Before payment, inventory and the payable cancel out in the working capital calculation. Payment clears the payable but leaves CNY 60,000 in inventory. At the sale, a receivable of CNY 100,000 replaces that inventory.

The extra CNY 40,000 represents gross profit. No additional cash has gone out. Once the customer pays, operating net working capital for this transaction returns to zero.

## Properties

**A negative cash conversion cycle.**

Across all the retailer’s transactions, the average interval can be negative. If suppliers grant long enough payment terms, the retailer can collect from customers before it pays suppliers.

Must operating net working capital also be negative? The number of days alone cannot tell us. Suppose receivables and payables each average CNY 600,000. When daily credit sales exceed daily credit purchases, those receivables represent fewer days of sales than the payables do of purchases.

## Connections

**Advance payments and working capital.**

The measures also cover different items. Suppose the retailer signs a separate maintenance contract and collects the next twelve months’ fees in advance. A current contract liability reduces operating net working capital. At signing, the advance affects neither revenue nor the balances of inventory, receivables and payables, so all three turnover periods stay the same.

Faster collections can release cash even when operating net working capital is positive. Under the operating definition used here, a retailer relies on [[negative-working-capital|negative working capital]] if its operating current liabilities consistently exceed its operating current assets.

## Supplements

### Estimating turnover from annual reports

Different purchases have different payment and collection dates. Dividing an average balance by the corresponding daily flow estimates the time spent at each stage. The following estimates use a standard 365-day year and average opening and closing balances. We use revenue as a proxy for credit sales and [[cost-of-goods-sold|cost of sales]] as a proxy for credit purchases.
$$
\begin{aligned}\mathrm{DIO}&\approx365\,\frac{\text{Average inventory}}{\text{Cost of sales}},\\\mathrm{DSO}&\approx365\,\frac{\text{Average receivables}}{\text{Revenue}},\\\mathrm{DPO}&\approx365\,\frac{\text{Average payables}}{\text{Cost of sales}}.\end{aligned}
$$

The estimates below use the consolidated [[balance-sheet|balance sheets]] and [[income-statement|income statements]] in the annual reports (Form `10-K`) of NVIDIA (`NVDA`) for fiscal 2026 and Fastenal (`FAST`) for 2025. All figures are in days.
$$
\begin{array}{lrrrr}&\mathrm{DIO}&\mathrm{DSO}&\mathrm{DPO}&\mathrm{CCC}\\\mathrm{NVDA}&92.0&52.0&47.1&96.9\\\mathrm{FAST}&137.3&52.4&24.5&165.2\end{array}
$$
Estimated collection periods were similar. Slower inventory turnover accounts for most of the longer cycle at `FAST`. Its shorter payable period also contributed. The choice of denominator matters here. When a company builds up inventory, credit purchases can exceed cost of sales by a wide margin. Using cost of sales then overstates days payable outstanding.

### NVIDIA’s operating cash flow

How did receivables and inventory affect NVIDIA’s operating cash flow in fiscal 2026? In its [[cash-flow-statement|statement of cash flows]], `NVDA` deducted USD 15.399 billion for receivables and USD 11.324 billion for inventory in reconciling [[net-income|net income]] to [[operating-cash-flow|operating cash flow]]. Combining those two deductions and adding the net effect of all other adjustments gives the following reconciliation in billions of US dollars.

$$
120.067-26.723+9.374=102.718.
$$

### Positive working capital with a negative cycle

Suppose a company sells 20,000 yuan a day on credit. Daily cost of sales and credit purchases are both 10,000 yuan. In units of 10,000 yuan, average inventory is 20, receivables 60 and payables 60. Assume no other operating current balances. Using these averages gives
$$
\begin{aligned}\mathrm{NWC}_{\mathrm{op}}&=20+60-60=20,\\\mathrm{CCC}&=20+30-60=-10\ \text{days}.\end{aligned}
$$
Operating net working capital is positive on average, yet the cash conversion cycle is negative. The two balances of CNY 600,000 cancel in the first calculation. In the second, different denominators turn them into 30 days of sales and 60 days of purchases.

### Seasonal stocking and unsold goods

More finished goods may reflect seasonal stocking or weak demand. Check the [[order-backlog|order backlog]] and inventory after the peak season. If collection or payment periods change, check whether the company sold receivables, arranged supplier financing, changed payment terms or reclassified balances.

### Working capital in a free cash flow estimate

Suppose each additional dollar of sales requires another 24 cents of operating net working capital. For an increase in sales of USD 250 million, the additional funding needed, in millions of US dollars, is

$$
250\times0.24=60.
$$

An estimate of [[free-cash-flow|free cash flow]] that starts with operating profit deducts this USD 60 million investment. If you start with operating cash flow, the change in working capital is already included.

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
